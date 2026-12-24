# Well EKC Demo — Round 1

Bilingual (Arabic MSA / English) static demo for **Empathic Kinetic Care** by Well.
All data is 100% fictional. No secrets, no real personal data.

## Pages
- `index.html` — Customer Portal: 4-step booking (track & package, visit type, time slot, details + PDPL).
- `therapist.html` — Therapist Portal: therapist selector (PTM / PTF, plus admin-added therapists), today's visits, patient file with 3-step session flow.
- `admin.html` — Lead Doctor & Admin Portal: 5 tabs (Unified Schedule + Head online schedule, Insurance Desk, Patient Files & Progress Notes, Therapists Management, Audit Log).

## Shared
- `css/well-theme.css` — Wellcare palette, 24px white cards, pill buttons, liquid-glass header, IBM Plex Sans Arabic + Inter, mobile-first RTL/LTR.
- `js/i18n.js` — AR (RTL) / EN (LTR) toggle persisted in `localStorage` (`well_ekc_lang`); re-renders header and page content instantly and fires `well:langchange`.
- `js/store.js` — shared mock data and booking logic persisted in `localStorage` (`well_ekc_demo_v1`).
