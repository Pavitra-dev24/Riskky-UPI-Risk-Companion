# Riskky - UPI Risk Companion

Explains UPI transaction risk in the user's own Indian language, before a payment is confirmed. Government-level fraud signals flag risky phone numbers, but say nothing about what a specific transaction looks like in context. This project checks the shape of a transaction instead: a collect request framed as a refund, a QR code with a mismatched amount, a request to install a screen-share app. No real payments are processed anywhere in this project.

## Architecture

```
Frontend (Vercel)
React, Vite, Tailwind
  |
  |  POST /api/analyze
  v
Backend (Render)
FastAPI, rules engine, logistic regression classifier
  |
  |  risk score, localized explanation, matched patterns
  v
Frontend renders the result
```

## Repository layout

```
backend/
  app/
    main.py            API routes, CORS, risk score blending
    rules_engine.py    10 explainable rules from documented scam patterns
    model.py           loads the trained classifier
    translations.py    localized explanations, 7 languages
    schemas.py         request and response models
  train_model.py       generates synthetic data and trains the classifier
  requirements.txt
  render.yaml
  Procfile

frontend/
  src/
    App.jsx
    components/        PhoneMock, RiskSheet, CoolingOffRing, and others
    data/              presets.js (scenarios), uiStrings.js (translations)
    lib/api.js
  vercel.json
```

## What is real and what is synthetic

Rules are written from documented, current UPI scam patterns: collect requests framed as refunds, prefilled QR amount mismatches, fake verification flows, remote access requests, QR swap while selling. The classifier is a logistic regression model trained on synthetic data, since no public transaction level UPI fraud dataset exists for an individual to train on. Translations were written for this project and have not been reviewed by native speakers of each language.

## Local development

### Backend
```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python train_model.py
uvicorn app.main:app --reload --port 8000
```
Check `http://localhost:8000/api/health`, or `http://localhost:8000/docs` for the interactive API docs.

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open the local URL Vite prints, usually `http://localhost:5173`.

## Deployment

Live: https://upi-risk-companion.vercel.app

Backend runs on Render as a Python web service. Root directory `backend`, build command `pip install -r requirements.txt && python train_model.py`, start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set the `ALLOWED_ORIGINS` environment variable to the frontend's URL.

Frontend runs on Vercel. Root directory `frontend`. Set the `VITE_API_BASE_URL` environment variable to the backend's URL.

## Sources
Scam patterns are based on public 2025-2026 reporting on UPI fraud trends and the Fraud Risk Indicator gap.
