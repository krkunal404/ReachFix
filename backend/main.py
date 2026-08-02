import csv
import io
import threading
import time

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

import store
from ai_message import AIMessageError, generate_message
from contacts import process_csv, render_template
from models import (
    CampaignStartRequest,
    CampaignStartResponse,
    CampaignStatus,
    GenerateMessageRequest,
    GenerateMessageResponse,
    PreviewRequest,
    PreviewResponse,
    UploadResponse,
)
from whatsapp import send_message

load_dotenv()

app = FastAPI(title="ReachFix API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/contacts/upload", response_model=UploadResponse)
async def upload_contacts(file: UploadFile):
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Please upload a .csv file")

    raw = await file.read()
    try:
        contacts, summary = process_csv(raw)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not parse CSV: {exc}") from exc

    store.set_contacts(contacts, summary)
    return UploadResponse(contacts=contacts, summary=summary)


@app.post("/api/generate-message", response_model=GenerateMessageResponse)
def generate(req: GenerateMessageRequest):
    try:
        message = generate_message(req.context, req.tone)
    except AIMessageError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
    return GenerateMessageResponse(message=message)


@app.post("/api/message/preview", response_model=PreviewResponse)
def preview_message(req: PreviewRequest):
    contact = store.find_contact(req.phone)
    if contact is None:
        raise HTTPException(status_code=404, detail="Contact not found. Upload contacts first.")

    _, summary = store.get_contacts()
    rendered = render_template(req.message, contact)
    excluded = summary.invalid + summary.duplicates

    return PreviewResponse(
        rendered=rendered,
        contact=contact,
        ready_to_send=summary.valid,
        excluded=excluded,
    )


def _run_campaign(campaign_id: str, message: str, valid_contacts):
    for contact in valid_contacts:
        text = render_template(message, contact)
        success, reason = send_message(contact.phone, text)
        store.record_result(
            campaign_id,
            name=contact.name,
            phone=contact.phone,
            event=contact.event,
            status="Sent" if success else "Failed",
            reason=reason,
        )
        time.sleep(0.4)
    store.mark_done(campaign_id)


@app.post("/api/campaign/start", response_model=CampaignStartResponse)
def start_campaign(req: CampaignStartRequest):
    contacts, summary = store.get_contacts()
    if not contacts:
        raise HTTPException(status_code=400, detail="Upload contacts before starting a campaign")

    campaign_id, valid_contacts = store.create_campaign(req.message)

    thread = threading.Thread(
        target=_run_campaign, args=(campaign_id, req.message, valid_contacts), daemon=True
    )
    thread.start()

    return CampaignStartResponse(campaign_id=campaign_id)


@app.get("/api/campaign/{campaign_id}/status", response_model=CampaignStatus)
def campaign_status(campaign_id: str):
    campaign = store.get_campaign(campaign_id)
    if campaign is None:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return CampaignStatus(**campaign)


@app.post("/api/campaign/{campaign_id}/retry", response_model=CampaignStatus)
def retry_campaign(campaign_id: str):
    campaign = store.get_campaign(campaign_id)
    if campaign is None:
        raise HTTPException(status_code=404, detail="Campaign not found")

    failed_rows = [r for r in campaign["results"] if r["status"] == "Failed"]
    for row in failed_rows:
        contact = store.find_contact(row["phone"])
        text = render_template(campaign["message"], contact) if contact else row["name"]
        success, reason = send_message(row["phone"], text)
        store.update_result_status(
            campaign_id, row["phone"], "Sent" if success else "Failed", reason
        )

    campaign = store.get_campaign(campaign_id)
    return CampaignStatus(**campaign)


@app.get("/api/campaign/{campaign_id}/failures.csv")
def download_failures(campaign_id: str):
    campaign = store.get_campaign(campaign_id)
    if campaign is None:
        raise HTTPException(status_code=404, detail="Campaign not found")

    contacts, _ = store.get_contacts()
    excluded_contacts = [c for c in contacts if c.status != "Valid"]
    failed_results = [r for r in campaign["results"] if r["status"] == "Failed"]

    buffer = io.StringIO()
    writer = csv.writer(buffer)
    writer.writerow(["name", "phone", "event", "city", "status", "reason"])
    for c in excluded_contacts:
        writer.writerow([c.name, c.phone, c.event, c.city, c.status, c.reason])
    for r in failed_results:
        writer.writerow([r["name"], r["phone"], r["event"], "", "Failed", r["reason"]])
    buffer.seek(0)

    return StreamingResponse(
        buffer,
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=failure_report_{campaign_id}.csv"},
    )


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
