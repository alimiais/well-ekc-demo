# Well EKC Demo — Empathic Kinetic Care

Bilingual (Arabic MSA / English) static demo for **Empathic Kinetic Care** by Well (By Well Doctors) — Physiotherapy & Muscle Recovery.
All data is 100% fictional. No secrets, no real personal data.

## Live demo portals
- Customer Portal: https://alimiais.github.io/well-ekc-demo/
- Therapist Portal: https://alimiais.github.io/well-ekc-demo/therapist.html
- Admin Portal (Lead Doctor & Admin): https://alimiais.github.io/well-ekc-demo/admin.html

## Engineering handoff docs
- [`docs/SRS_Well_EKC_Physio_v5.0.md`](docs/SRS_Well_EKC_Physio_v5.0.md) — Software requirements: journeys, schedule rules, therapist workspace, admin portal, integration notes.
- [`docs/DATA_SCHEMA_AND_HANDOFF.md`](docs/DATA_SCHEMA_AND_HANDOFF.md) — Relational/JSON schema, slot-locking constraints, REST API contract, handoff checklist.

## Pages
- `index.html` — Customer Portal: gender first (M → male therapist only, F → female therapist only), Home Visits drill-down (Injuries, Surgeries & Medical Conditions / Muscle Recovery), first-session booking with PDPL consent, standalone Online Consultation with the Head of Department, and **Appointments** for the remaining package balance.
- `therapist.html` — Therapist Portal: first-time OTP activation then email + password (auto-lock after 5 failed attempts), assigned visits only, 3-step session flow with Progress Note and automatic balance deduction, booking the next session from balance.
- `admin.html` — Lead Doctor & Admin Portal: Unified Master Schedule + Head online schedule, session distribution/reassignment, Insurance Desk (approve & schedule / reject), Patient Files with timestamped edit history and supervisor notes, Therapists Management, filterable Audit Log, demo reset.

## Shared
- `css/well-theme.css` — Well/EKC palette, cards, pill buttons, liquid-glass header, IBM Plex Sans Arabic + Inter, mobile-first RTL/LTR.
- `js/i18n.js` — AR (RTL) / EN (LTR) toggle persisted in `localStorage` (`well_ekc_lang`).
- `js/store.js` — shared mock data and booking logic persisted in `localStorage` (`well_ekc_demo_v2`).

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000/
```
