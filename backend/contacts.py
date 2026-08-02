import io

import pandas as pd
import phonenumbers

from models import Contact, ContactSummary

REQUIRED_COLUMN = "phone"
MISSING_VALUES = {"", "-", "nan", "none", "null"}


def _clean(value) -> str:
    if pd.isna(value):
        return ""
    return str(value).strip()


def _normalize_phone(raw: str) -> tuple[str | None, str | None]:
    """Returns (normalized_e164, error_reason). error_reason is None on success."""
    if raw.strip().lower() in MISSING_VALUES:
        return None, "missing_phone"

    try:
        parsed = phonenumbers.parse(raw, None)
    except phonenumbers.NumberParseException:
        return None, "invalid_phone"

    if not phonenumbers.is_valid_number(parsed):
        return None, "invalid_phone"

    return phonenumbers.format_number(parsed, phonenumbers.PhoneNumberFormat.E164), None


def process_csv(file_bytes: bytes) -> tuple[list[Contact], ContactSummary]:
    df = pd.read_csv(io.BytesIO(file_bytes), dtype=str, keep_default_na=False)
    df.columns = [str(c).strip().lower() for c in df.columns]

    if REQUIRED_COLUMN not in df.columns:
        raise ValueError(f"CSV is missing required column: '{REQUIRED_COLUMN}'")

    contacts: list[Contact] = []
    seen_phones: set[str] = set()

    valid = invalid = duplicates = 0

    for _, row in df.iterrows():
        name = _clean(row.get("name", ""))
        raw_phone = _clean(row.get("phone", ""))
        event = _clean(row.get("event", ""))
        city = _clean(row.get("city", ""))

        normalized, error = _normalize_phone(raw_phone)

        if error:
            invalid += 1
            contacts.append(
                Contact(name=name, phone=raw_phone or "-", event=event, city=city,
                        status="Invalid", reason=error)
            )
            continue

        if normalized in seen_phones:
            duplicates += 1
            contacts.append(
                Contact(name=name, phone=normalized, event=event, city=city,
                        status="Duplicate", reason="duplicate_phone")
            )
            continue

        seen_phones.add(normalized)
        valid += 1
        contacts.append(
            Contact(name=name, phone=normalized, event=event, city=city,
                    status="Valid", reason="-")
        )

    summary = ContactSummary(
        total=len(contacts), valid=valid, invalid=invalid, duplicates=duplicates
    )
    return contacts, summary


def render_template(template: str, contact: Contact) -> str:
    return (
        template.replace("{{name}}", contact.name or "there")
        .replace("{{event}}", contact.event or "")
        .replace("{{city}}", contact.city or "")
        .replace("{{phone}}", contact.phone or "")
    )
