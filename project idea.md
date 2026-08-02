# ReachFix — Updated Tech Stack & Architecture

Build ReachFix as a modern full-stack web application.

## Tech Stack

### Frontend

Use:

* React
* Vite
* JavaScript
* Tailwind CSS
* Lucide React for icons
* Axios for backend API requests

The frontend should handle:

* CSV file selection/upload
* Contact analysis dashboard
* AI message context input
* Tone selection
* AI-generated message editing
* Dynamic variable display
* Personalized message preview
* Campaign confirmation
* Live sending progress
* Results dashboard
* Retry Failed
* Failure CSV download

Do NOT put Groq or WhatsApp API secrets in the React frontend.

All external API calls requiring secrets must go through the Python backend.

---

## Backend

Use:

* Python 3.11+
* FastAPI
* Uvicorn
* Pandas
* phonenumbers
* Groq Python SDK
* requests
* python-dotenv
* python-multipart

The backend handles:

* CSV processing
* contact validation
* phone normalization
* duplicate detection
* message personalization
* Groq API requests
* Demo Mode sending
* WhatsApp Cloud API requests
* campaign processing
* campaign results
* retry logic
* failure CSV generation

---

# Architecture

Use:

React Frontend
↓
FastAPI
↓
┌───────────────┬────────────────┬─────────────────┐
│               │                │                 │
CSV/Contacts   Groq API      Demo Sender     WhatsApp API
│               │                │                 │
└───────────────┴────────────────┴─────────────────┘
↓
Campaign Results
↓
React Dashboard

The React frontend must NEVER directly communicate with Groq or WhatsApp using secret API credentials.

---

# Project Structure

Create:

reachfix/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   ├── ContactAnalysis.jsx
│   │   │   ├── MessageAssistant.jsx
│   │   │   ├── MessagePreview.jsx
│   │   │   ├── CampaignSender.jsx
│   │   │   ├── ProgressDisplay.jsx
│   │   │   └── ResultsDashboard.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/
│   ├── main.py
│   ├── contacts.py
│   ├── ai_message.py
│   ├── whatsapp.py
│   ├── models.py
│   ├── requirements.txt
│   └── .env.example
│
├── sample_contacts.csv
├── .gitignore
└── README.md

---

# Frontend Design

Build the React interface as a polished SaaS dashboard similar to the provided ReachFix UI reference.

Use a responsive desktop-first layout.

## Sidebar

Include:

* Dashboard
* Upload Contacts
* Compose Message
* Preview & Send
* Results
* Retry Failed
* Failure Report

Brand at the top:

ReachFix

Subtitle:

Smart WhatsApp Outreach Cleaner

Use green as the primary accent.

---

# Main Dashboard

The main page should show the complete workflow vertically.

## Step 1 — Upload Contacts

Create a drag-and-drop CSV upload area.

After upload show:

contacts.csv
50 contacts detected
Upload Successful

Also provide:

Download Sample CSV

---

## Step 2 — Contact Analysis

Display four metric cards:

Total Contacts
Valid
Invalid
Duplicates

Example:

50
44
4
2

Below the metrics show a contact table.

Columns:

Name
Phone
Event
City
Status
Reason

Use status badges:

Valid → green
Invalid → red
Duplicate → orange

---

# Step 3 — AI Message Assistant

Create a modern AI composer.

Input:

"What do you want to communicate?"

Example:

Tomorrow's Python workshop has moved from 10 AM to 2 PM.

Tone selector:

Friendly
Professional
Concise

Button:

✨ Generate with AI

When clicked:

React
↓
POST /api/generate-message
↓
FastAPI
↓
Groq API
↓
FastAPI
↓
React

Show loading state:

Generating message...

When complete, place the generated message into an editable textarea.

Display available CSV variables:

{{name}}
{{event}}
{{city}}

Allow:

Regenerate
Edit
Clear

---

# Step 4 — Personalized Preview

Allow selecting a valid contact.

Show a WhatsApp-inspired message preview card.

Example:

Rahul

Hi Rahul 👋

Quick update regarding Python Workshop.

Tomorrow's session has moved from 10 AM to 2 PM.

See you there!

Show:

Ready to Send: 44
Excluded: 6

---

# Step 5 — Send Campaign

Provide two sending cards:

Demo Mode

"Simulate sending messages"

WhatsApp API

"Send using WhatsApp Cloud API"

Demo Mode selected by default.

Display:

Campaign Summary

Total Contacts
Ready to Send
Invalid
Duplicates

Main CTA:

▶ Start Campaign

---

# Step 6 — Progress

While sending display:

Sending Campaign

████████████████░░░░

34 / 44 processed

Sent: 31
Failed: 3

The frontend should receive progress updates from the backend.

For the hackathon MVP, use one of:

* polling
* Server-Sent Events

Prefer polling if it significantly reduces implementation complexity.

Do NOT add WebSockets unless necessary.

---

# Step 7 — Results

Display cards:

Sent
Failed
Invalid
Duplicates
Success Rate

Below show results table:

Name
Phone
Event
Status
Reason

Provide:

Retry Failed

Download Failure Report

Retry Failed should only retry contacts whose sending status is `failed`.

---

# FastAPI Endpoints

Implement clear REST endpoints.

At minimum:

GET
`/api/health`

POST
`/api/contacts/upload`

POST
`/api/generate-message`

POST
`/api/message/preview`

POST
`/api/campaign/start`

GET
`/api/campaign/{campaign_id}/status`

POST
`/api/campaign/{campaign_id}/retry`

GET
`/api/campaign/{campaign_id}/failures.csv`

Design request/response schemas using Pydantic.

Return JSON errors consistently.

---

# Groq Security

The React frontend must NEVER contain:

GROQ_API_KEY

Store it only inside:

backend/.env

Example:

GROQ_API_KEY=your_key

React calls FastAPI.

FastAPI calls Groq.

---

# WhatsApp Security

The React frontend must NEVER contain:

WHATSAPP_ACCESS_TOKEN

Store WhatsApp credentials only in:

backend/.env

Example:

WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_API_VERSION=

Backend calls the official WhatsApp Cloud API.

---

# CORS

Configure FastAPI CORS for local development.

Frontend:

http://localhost:5173

Backend:

http://localhost:8000

Do not use unrestricted production CORS configuration.

---

# Running Locally

Backend:

cd backend

python -m venv venv

Activate the virtual environment.

pip install -r requirements.txt

uvicorn main:app --reload

Backend:

http://localhost:8000

Frontend:

cd frontend

npm install

npm run dev

Frontend:

http://localhost:5173

---

# Updated Git Commit Plan

Use meaningful incremental commits such as:

1. `chore: initialize ReachFix full-stack project`

2. `feat: create React dashboard layout`

3. `feat: add CSV upload interface`

4. `feat: implement FastAPI contact processing`

5. `feat: add contact validation and duplicate detection`

6. `feat: connect contact analytics to React dashboard`

7. `feat: integrate Groq AI message generation`

8. `feat: add AI message composer and tone controls`

9. `feat: add personalized message preview`

10. `feat: implement demo campaign sender`

11. `feat: add live campaign progress`

12. `feat: add campaign results dashboard`

13. `feat: implement failed message retry`

14. `feat: add failure CSV export`

15. `feat: add optional WhatsApp Cloud API integration`

16. `fix: improve API and frontend error handling`

17. `style: polish responsive ReachFix dashboard`

18. `docs: add ReachFix setup documentation`

Every commit must correspond to an actual meaningful change.

Do not create fake or empty commits.

Never commit `.env`, Groq keys, WhatsApp tokens, or other credentials.

---

# Priority

The development priority is:

React UI
↓
FastAPI
↓
CSV Upload
↓
Contact Validation
↓
Groq AI
↓
Personalization
↓
Preview
↓
Demo Sender
↓
Progress
↓
Results
↓
Retry
↓
Failure CSV
↓
WhatsApp API

The following complete workflow MUST work before implementing the real WhatsApp API:

CSV
→ Clean
→ AI Generate
→ Personalize
→ Preview
→ Demo Send
→ Progress
→ Results
→ Retry
→ Failure CSV

The final application should feel like a real SaaS product rather than a Python script.
