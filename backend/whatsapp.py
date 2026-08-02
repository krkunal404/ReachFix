import os

import requests

DEFAULT_API_VERSION = "v20.0"


def send_message(phone: str, text: str) -> tuple[bool, str]:
    """Sends a WhatsApp text message via the Meta Cloud API.

    Returns (success, reason). reason is "-" on success, otherwise a short
    machine-readable/error string describing the failure.
    """
    token = os.getenv("WHATSAPP_ACCESS_TOKEN")
    phone_number_id = os.getenv("WHATSAPP_PHONE_NUMBER_ID")
    api_version = os.getenv("WHATSAPP_API_VERSION", DEFAULT_API_VERSION)

    if not token or not phone_number_id:
        return False, "whatsapp_not_configured"

    url = f"https://graph.facebook.com/{api_version}/{phone_number_id}/messages"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }
    payload = {
        "messaging_product": "whatsapp",
        "to": phone.lstrip("+"),
        "type": "text",
        "text": {"body": text},
    }

    try:
        response = requests.post(url, headers=headers, json=payload, timeout=15)
    except requests.RequestException as exc:
        return False, f"network_error"

    if response.ok:
        return True, "-"

    try:
        detail = response.json().get("error", {}).get("message", response.text)
    except ValueError:
        detail = response.text

    return False, f"whatsapp_api_error: {detail[:120]}"
