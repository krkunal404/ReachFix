# ReachFix

**Smart WhatsApp Outreach Cleaner** — upload a messy contact list, let AI draft the message, and send a clean, personalized WhatsApp campaign.

ReachFix validates and de-duplicates contacts from a CSV, helps you write a message with AI, previews it per-contact with personalization variables, then sends and tracks the campaign end to end.

> **Note:** Actually sending messages requires a WhatsApp Business Platform (Meta Cloud API) access token and phone number ID. Without them, the app runs fully (upload, AI drafting, previewing) but every send will fail with `whatsapp_not_configured`. See [Environment variables](#environment-variables).

![ReachFix landing page](docs/screenshots/landing.png)

---

## Features

| Page | What it does |
|---|---|
| **Upload Contacts** | Upload a CSV, auto-validate phone numbers (E.164), and flag invalid or duplicate entries |
| **Compose Message** | Draft a message yourself or generate one with AI, using personalization variables |
| **Preview & Send** | Preview the rendered message per contact, then launch the campaign |
| **Results** | Track messages sent, failures, and success rate in real time |
| **Retry Failed** | Resend messages that failed on the first attempt |
| **Failure Report** | Export a CSV of invalid, duplicate, and failed contacts |

### Dashboard

The dashboard gives a snapshot of the current campaign — total contacts, contacts ready to send, messages sent, and success rate — plus quick links into each step of the workflow (Upload Contacts, Compose Message, Preview & Send, Results).

![ReachFix dashboard](docs/screenshots/dashboard.png)

### Getting started, in the app

Clicking **Start** on the landing page opens a setup prompt reminding you to add your WhatsApp Business API key (and optionally a Groq key for AI drafting) to `backend/.env` before continuing to the dashboard.

![Setup prompt before continuing to the dashboard](docs/screenshots/env-setup-modal.png)

## Personalization variables

Messages support the following placeholders, filled in per contact from the uploaded CSV:

```
{{name}}   {{event}}   {{city}}   {{phone}}
```

## Tech stack

**Backend** — FastAPI, pandas, phonenumbers, Groq (AI message generation), python-dotenv, uvicorn
**Frontend** — React 19, React Router, Tailwind CSS v4, Vite, Axios, lucide-react

## Project structure

```
Reachfix/
├── backend/
│   ├── main.py         # FastAPI app & routes
│   ├── contacts.py     # CSV parsing, phone validation, dedup
│   ├── ai_message.py   # AI message generation (Groq)
│   ├── whatsapp.py     # WhatsApp Cloud API sender
│   ├── store.py        # In-memory contact/campaign store
│   └── models.py       # Pydantic request/response models
└── frontend/
    └── src/
        ├── pages/       # Dashboard, UploadContacts, ComposeMessage, PreviewSend, Results, RetryFailed, FailureReport
        └── services/    # API client
```

## Getting started

### Prerequisites

- Python 3.10+
- Node.js 18+
- A [Groq](https://console.groq.com/) API key, for AI message generation
- A WhatsApp Business Platform (Meta Cloud API) access token and phone number ID, to actually send messages

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
cp .env.example .env         # fill in your keys, see below
python main.py
```

The API starts on `http://127.0.0.1:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app starts on `http://localhost:5173`.

## Environment variables

Set these in `backend/.env` (see `backend/.env.example`):

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | For AI drafting | Groq API key used to generate message drafts |
| `GROQ_MODEL` | No | Defaults to `llama-3.3-70b-versatile` |
| `WHATSAPP_ACCESS_TOKEN` | **For sending** | Access token from the WhatsApp Business Platform (Meta Cloud API) |
| `WHATSAPP_PHONE_NUMBER_ID` | **For sending** | Phone number ID tied to that access token |
| `WHATSAPP_API_VERSION` | No | Defaults to `v20.0` |

Without `WHATSAPP_ACCESS_TOKEN` and `WHATSAPP_PHONE_NUMBER_ID`, campaign sends will fail — this is the one hard dependency for the actual "sending" part of the app.

## CSV format

The uploaded CSV must include a `phone` column; `name`, `event`, and `city` are optional but power the personalization variables above.

```csv
name,phone,event,city
Asha Rao,+919876543210,Product Launch,Bengaluru
```

## API reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/contacts/upload` | Upload and validate a contacts CSV |
| `POST` | `/api/generate-message` | Generate a message draft with AI |
| `POST` | `/api/message/preview` | Preview a rendered message for one contact |
| `POST` | `/api/campaign/start` | Start sending a campaign |
| `GET` | `/api/campaign/{id}/status` | Get campaign progress/results |
| `POST` | `/api/campaign/{id}/retry` | Retry failed sends in a campaign |
| `GET` | `/api/campaign/{id}/failures.csv` | Download a CSV of failures |
