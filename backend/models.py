from typing import Literal, Optional

from pydantic import BaseModel

ContactStatus = Literal["Valid", "Invalid", "Duplicate"]
SendStatus = Literal["Sent", "Failed"]


class Contact(BaseModel):
    name: str
    phone: str
    event: str = ""
    city: str = ""
    status: ContactStatus
    reason: str = "-"


class ContactSummary(BaseModel):
    total: int
    valid: int
    invalid: int
    duplicates: int


class UploadResponse(BaseModel):
    contacts: list[Contact]
    summary: ContactSummary


class GenerateMessageRequest(BaseModel):
    context: str
    tone: Literal["Friendly", "Professional", "Concise"] = "Friendly"


class GenerateMessageResponse(BaseModel):
    message: str


class PreviewRequest(BaseModel):
    message: str
    phone: str


class PreviewResponse(BaseModel):
    rendered: str
    contact: Optional[Contact] = None
    ready_to_send: int
    excluded: int


class CampaignStartRequest(BaseModel):
    message: str


class CampaignStartResponse(BaseModel):
    campaign_id: str


class ResultRow(BaseModel):
    name: str
    phone: str
    event: str = ""
    status: str
    reason: str = "-"
    time: str = "-"


class CampaignStatus(BaseModel):
    campaign_id: str
    total: int
    processed: int
    sent: int
    failed: int
    invalid: int
    duplicates: int
    done: bool
    results: list[ResultRow]
