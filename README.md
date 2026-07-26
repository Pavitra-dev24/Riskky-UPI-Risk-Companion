# Vernacular UPI Risk Companion

A portfolio prototype built for the **Google Software Application Development
Apprenticeship (India, March 2027 start)** application. It targets a specific,
sourced gap: Google Pay carries roughly a third of India's UPI volume but, as
of late 2025, hadn't adopted the government's phone-number-level Fraud Risk
Indicator — and even that signal says nothing about what a *specific
transaction* looks like in context. This tool explains transaction risk in
the user's own Indian language, in the ten seconds before a PIN is entered.

**This is a demo. No real payments are processed anywhere in this project.**

```
┌─────────────────────┐        HTTPS/JSON        ┌──────────────────────────┐
│   Frontend (Vercel)  │ ───────────────────────▶ │   Backend (Render)       │
│   React + Vite +     │  POST /api/analyze       │   FastAPI                │
│   Tailwind           │ ◀─────────────────────── │   rules_engine.py        │
│   Phone-mock UI,     │   risk score + localized │   + logistic-regression  │
│   7 languages, TTS   │   explanation + patterns │   classifier (model.py)  │
└─────────────────────┘                           └──────────────────────────┘
```

## Repository layout

```
upi-risk-companion/
├── backend/                 FastAPI service
│   ├── app/
│   │   ├── main.py          API routes + CORS + risk-score blending
│   │   ├── rules_engine.py  10 explainable rules, sourced from 2025-26 scam reports
│   │   ├── model.py         Loads the trained classifier
│   │   ├── translations.py  Localized explanations (7 languages)
│   │   └── schemas.py       Pydantic request/response models
│   ├── train_model.py       Generates synthetic data + trains the classifier
│   ├── requirements.txt
│   ├── render.yaml          Render Blueprint (see Deployment below)
│   └── Procfile
└── frontend/                 React + Vite + Tailwind app
    ├── src/
    │   ├── App.jsx
    │   ├── components/       PhoneMock, RiskSheet, CoolingOffRing, etc.
    │   ├── data/              presets.js (scam scenarios), uiStrings.js (i18n)
    │   └── lib/api.js
    └── vercel.json
```

## What's real and what's a prototype (read this before an interview)

- **Rules engine**: written directly against documented, current (2025–2026)
  UPI scam patterns — collect-requests framed as refunds, pre-filled QR
  amount mismatches, fake "verify ₹1" flows, remote-access/screen-share
  requests, QR-swap-while-selling. See source list at the bottom.
- **Classifier**: a logistic-regression model trained on **synthetic** data
  (`train_model.py` generates it from the same rule shapes + noise) because
  no public, transaction-level UPI fraud dataset exists for an individual to
  train on. This is disclosed in code comments and is worth being upfront
  about if asked in an interview — it demonstrates the modelling workflow,
  not a claim of production-grade fraud detection.
- **Translations**: written for this prototype, not reviewed by native
  speakers of each language. Good enough to demonstrate the "explain risk in
  plain, local language" architecture; not good enough to ship as-is.

## Local development

### Backend
```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python train_model.py          # generates app/model.joblib
uvicorn app.main:app --reload --port 8000
```
Visit `http://localhost:8000/api/health` to confirm it's running, or
`http://localhost:8000/docs` for interactive API docs (FastAPI's auto-generated
Swagger UI).

### Frontend
```bash
cd frontend
npm install
cp .env.example .env     # VITE_API_BASE_URL=http://localhost:8000
npm run dev
```
Visit the printed local URL (usually `http://localhost:5173`).

## Deployment

### 1. Push this repo to GitHub
Both `render.yaml` and Vercel's dashboard import expect a GitHub repo, so
create one (e.g. `upi-risk-companion`) and push this whole folder
(`backend/` and `frontend/` as siblings) to it.

### 2. Backend → Render
1. In the [Render dashboard](https://dashboard.render.com), click **New +** → **Blueprint**.
2. Connect the GitHub repo. Render will detect `backend/render.yaml` automatically.
3. Confirm the service — it installs `requirements.txt`, runs `train_model.py`
   to produce the model file, then starts `uvicorn`.
4. Once deployed, copy the service URL, e.g. `https://upi-risk-companion-api.onrender.com`.
5. Leave `ALLOWED_ORIGINS` as-is for now — you'll update it in step 4 below,
   after you know your Vercel URL. (Render → your service → **Environment** tab.)

   *Free-tier note: Render's free web services spin down after inactivity and
   take ~30–60s to wake on the next request — normal for a demo, worth
   mentioning if a reviewer hits a slow first load.*

### 3. Frontend → Vercel
1. In the [Vercel dashboard](https://vercel.com/new), import the same GitHub repo.
2. Set **Root Directory** to `frontend`.
3. Vercel auto-detects Vite via `vercel.json`; no build-command changes needed.
4. Add an environment variable: `VITE_API_BASE_URL` = your Render URL from
   step 2 (no trailing slash), e.g. `https://upi-risk-companion-api.onrender.com`.
5. Deploy. Copy the resulting URL, e.g. `https://upi-risk-companion.vercel.app`.

### 4. Connect them (CORS)
Go back to Render → your backend service → **Environment**, and set:
```
ALLOWED_ORIGINS=https://upi-risk-companion.vercel.app,http://localhost:5173
```
Save — Render redeploys automatically. Reload the Vercel URL and the phone
mock should now successfully call `/api/analyze`.

If you see a CORS error in the browser console, double-check there's no
trailing slash mismatch and that the Vercel URL is the exact production
domain (custom domains and preview-deployment URLs are different origins).

## Framing this for your resume / interview

Resume line (from the project-ideas research):
> Designed and prototyped an on-device fraud-risk explainer for UPI
> payments, combining a rules-based scam-pattern detector with
> native-language voice explanations, after researching 2026 UPI fraud
> trends and Google Pay's public fraud-protection gap.

What to lead with in an interview: the **design decision to blend rules with
a model** (explainability vs. generalisation trade-off), the **honest
synthetic-data disclosure**, and the **choice of intervention point**
(before PIN entry, not after-the-fact fact-checking) — that's the part that
demonstrates the self-directed, ambiguity-tolerant judgement the role's
listing repeatedly asks for, more than the code itself.

## Sources for the scam patterns modelled here
Rules and framing are based on public 2025–2026 reporting on Google Pay's
share of UPI volume and the Fraud Risk Indicator gap, and independent
tracking of current UPI scam patterns (collect-request refund scams, QR
amount mismatches, fake KYC/remote-access fraud). See the original portfolio
research document for the full source list.
