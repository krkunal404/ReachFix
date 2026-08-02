import threading
import uuid
from datetime import datetime

from models import Contact, ContactSummary

_lock = threading.Lock()

_contacts: list[Contact] = []
_summary = ContactSummary(total=0, valid=0, invalid=0, duplicates=0)

_campaigns: dict[str, dict] = {}


def set_contacts(contacts: list[Contact], summary: ContactSummary) -> None:
    global _contacts, _summary
    with _lock:
        _contacts = contacts
        _summary = summary


def get_contacts() -> tuple[list[Contact], ContactSummary]:
    with _lock:
        return list(_contacts), _summary


def find_contact(phone: str) -> Contact | None:
    with _lock:
        for c in _contacts:
            if c.phone == phone:
                return c
    return None


def create_campaign(message: str) -> tuple[str, list[Contact]]:
    contacts, summary = get_contacts()
    valid_contacts = [c for c in contacts if c.status == "Valid"]

    campaign_id = uuid.uuid4().hex[:12]
    with _lock:
        _campaigns[campaign_id] = {
            "campaign_id": campaign_id,
            "message": message,
            "total": len(valid_contacts),
            "processed": 0,
            "sent": 0,
            "failed": 0,
            "invalid": summary.invalid,
            "duplicates": summary.duplicates,
            "done": len(valid_contacts) == 0,
            "results": [],
        }
    return campaign_id, valid_contacts


def record_result(campaign_id: str, name: str, phone: str, event: str, status: str, reason: str) -> None:
    with _lock:
        campaign = _campaigns.get(campaign_id)
        if campaign is None:
            return
        campaign["results"].append(
            {
                "name": name,
                "phone": phone,
                "event": event,
                "status": status,
                "reason": reason,
                "time": datetime.now().strftime("%I:%M %p"),
            }
        )
        campaign["processed"] += 1
        if status == "Sent":
            campaign["sent"] += 1
        else:
            campaign["failed"] += 1


def mark_done(campaign_id: str) -> None:
    with _lock:
        campaign = _campaigns.get(campaign_id)
        if campaign is not None:
            campaign["done"] = True


def get_campaign(campaign_id: str) -> dict | None:
    with _lock:
        campaign = _campaigns.get(campaign_id)
        return dict(campaign) if campaign else None


def update_result_status(campaign_id: str, phone: str, status: str, reason: str) -> None:
    with _lock:
        campaign = _campaigns.get(campaign_id)
        if campaign is None:
            return
        for row in campaign["results"]:
            if row["phone"] == phone and row["status"] == "Failed":
                was_failed = True
                row["status"] = status
                row["reason"] = reason
                row["time"] = datetime.now().strftime("%I:%M %p")
                if was_failed and status == "Sent":
                    campaign["failed"] -= 1
                    campaign["sent"] += 1
