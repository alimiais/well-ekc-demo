# SRS — Well EKC Physiotherapy & Muscle Recovery Booking Platform

**Document:** SRS_Well_EKC_Physio_v5.0
**Product:** Empathic Kinetic Care (EKC) — Well (By Well Doctors), Physiotherapy Department
**Status:** Demo handoff specification (static bilingual prototype, 100% fictional data)
**Languages:** Arabic (MSA, RTL) and English (LTR)

---

## 1. Executive Overview & Scope

Empathic Kinetic Care (EKC) delivers physiotherapy and muscle recovery through **home visits** and a **standalone online consultation** with the Head of Department.

This specification describes the functional behaviour demonstrated by the EKC prototype across three portals:

| Portal | Page | Primary users |
|---|---|---|
| Customer | `index.html` | New and returning clients |
| Therapist | `therapist.html` | Male therapists (PTM) and female therapists (PTF) |
| Lead Doctor & Admin | `admin.html` | Head of Department and operations staff |

In scope:
- Home-visit package selection and booking of the **first session only**.
- Package balance management under **«المواعيد» / Appointments**.
- Standalone online consultation with the Head of Department.
- Unified Master Schedule with slot locking across cash and approved insurance.
- Minimalist therapist workspace with a 3-step session flow.
- Lead Doctor & Admin portal: schedule, distribution, insurance desk, therapist lifecycle, patient files, audit log.
- Integration points with Well's existing authentication and screening flow.

Out of scope for the prototype: real payments, real OTP/SMS delivery, real insurance-provider integration, notifications. All data in the demo is fictional.

---

## 2. Strict Separation of Journeys

The customer portal presents **one screen per step**. Steps are never stacked on a single long page.

### 2.1 Home Visits (independent journey)

**Step 0 — Client gender (first input).**
The client selects gender **Male (M)** or **Female (F)** before choosing anything else.
Gender matching is strict and automatic:
- Male client → only male therapists (**PTM**) are shown/assigned.
- Female client → only female therapists (**PTF**) are shown/assigned.
The client is never asked to choose a therapist.

**Step 1 — Choose track (Home Visits only).** Two cards:
1. **Injuries, Surgeries & Medical Conditions** (إصابات وعمليات وحالات مرضية)
2. **Muscle Recovery** (الاستشفاء العضلي)

Each card opens **only that track's packages**.

**Step 2 — Choose package.** Only the packages of the selected track are listed. A "How it works" note explains that only the first home visit is booked now.
**Approved Muscle Recovery packages (الاستشفاء العضلي) — Cash only.**
Unit pricing basis: 550 SAR per home visit + 50 SAR per online follow-up.

| Package | Price | Original price (strikethrough) | Badge | Deliverables |
|---|---|---|---|---|
| 30 Days / 30 يوم | 600 SAR | — (no discount) | — | 1 Home Visit + 1 Online Follow-up (after two weeks) / 1 زيارة منزلية + 1 متابعة أونلاين (بعد أسبوعين) |
| 90 Days / 90 يوم | 699 SAR | 1,250 SAR | 44% OFF / خصم 44% | 2 Home Visits + 3 Online Follow-ups / 2 زيارة منزلية + 3 متابعات أونلاين |
| 12 Months / 12 شهر | 1,899 SAR | 3,600 SAR | 47% OFF / خصم 47% | 6 Home Visits + 6 Online Follow-ups (every two months) / 6 زيارات منزلية + 6 متابعات أونلاين (كل شهرين) |

The package contents (home visits + online follow-ups) are shown on the package cards, in the booking summary and confirmation, in the customer's Appointments balance, and in the therapist and admin patient files. The bookable balance counts **home visits**; online follow-ups are part of the package contents.

> The Injuries, Surgeries & Medical Conditions packages are unchanged. Package catalogue data is stored in the `packages` table, not hard-coded in client logic.

**Step 3 — Book the 1st session.**
- Date picker (today or later).
- The customer portal does not show an assigned therapist name or ID. It shows the general availability for the selected gender.
- Home-visit location is chosen on an interactive Riyadh map (Leaflet + OpenStreetMap), centered at 24.7136, 46.6753, zoom 11. The customer taps the map or drags the pin. An optional address/landmark note can be added. The default pin is central Riyadh.
- Hourly slots from the Unified Master Schedule; booked slots are shown as booked with their channel (cash / insurance).

**Step 4 — Details & confirmation.**
- Full name, mobile number, optional note.
- **PDPL consent checkbox is mandatory**; the consent timestamp is stored on the patient file.
- On confirmation the slot is **locked immediately** in the Unified Master Schedule, the patient file is created (or matched by mobile number), and the remaining package sessions are credited to the client's balance.

**Home visits — Injuries: cash or insurance.** On Home Visits → Injuries the customer chooses Cash or Insurance. Cash follows the slot flow above. Insurance asks for the insurer (Bupa / Tawuniya / Medgulf), policy number, insurance package (Evaluation / 6 / 12), customer details, and PDPL consent. It creates a pending request, locks no slot, and shows «بانتظار موافقة التأمين» / awaiting insurance approval. The request appears on the Admin Insurance Desk for Approve & Schedule or Reject. **Muscle Recovery home visits stay cash only.** The Insurance Desk can also create insurance requests.

### 2.2 Appointments & Package Balance («المواعيد»)

- The client opens **Appointments**, enters the mobile number (demo returning clients are offered as quick chips) and sees:
  - package name, total / used / remaining sessions, booked upcoming sessions,
  - saved visit location, PDPL consent date, without showing the assigned therapist,
  - upcoming appointments and past visits with progress notes.
- Remaining sessions can be booked later by **the Customer, the Therapist, or the Admin**.
- Only date and time are needed; saved details are reused.
- A session is deducted from the balance **when the session is completed**, not when it is booked. Upcoming booked sessions are *reserved*, so `bookable = total − used − reserved`.

### 2.3 Standalone Online Consultation with the Head of Department

- Shown on the first screen in a **separate "Standalone service" section**, visually separated from the Home Visits cards.
- Never offered inside a home-visit package, and home-visit packages never offer an online option.
- Provider: Head of Department.
- Days: **Monday and Wednesday** only.
- Windows: **14:00–16:00** and **20:00–22:00**.
- Slot length: **20 minutes** (14:00, 14:20, 14:40, 15:00, 15:20, 15:40 and 20:00, 20:20, 20:40, 21:00, 21:20, 21:40).
- Payment: **Cash or Insurance**, chosen by the client; the online consultation is confirmed directly.
- No district is required.

---

## 3. Unified Master Schedule

- Home-visit hours: **09:00–21:00**, hourly, **excluding 12:00** → 09, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20.
- One schedule per therapist per date.
- A slot is **locked** for a therapist when it holds:
  - a confirmed **Cash** booking, or
  - an **Approved & Scheduled Insurance** booking,
  in any state other than cancelled/rejected.
- A **Pending** insurance request is **not** a booking and **locks nothing**.
- For a customer, a slot appears free if **any active therapist of the client's gender** is free at that time.
- The schedule updates live across all portals when any booking is made.
- The Head of Department online calendar is separate and uses the 20-minute grid above.

Concurrency requirement for production: slot creation must be enforced by a database uniqueness constraint (see DATA_SCHEMA_AND_HANDOFF.md) so two simultaneous requests cannot lock the same therapist/date/time.

---

## 4. Therapist Minimalist Workspace

**Sign-in lifecycle**
1. Therapist selects their profile card.
2. **First-time activation:** one-time code (OTP) issued by Admin. After activation the account uses email + password.
3. **Later sign-ins:** email + password.
4. **5 consecutive failed attempts → account auto-locked**; only Admin can unlock.
5. Suspended or locked therapists cannot sign in.

**Workspace**
- Shows **only the visits assigned to the signed-in therapist** (filters: Today / Upcoming / All) and only that therapist's assigned patients.
- Opening a visit shows the patient file: contact, gender, channel, package, district, PDPL date, package balance, previous progress notes.

**3-step session flow**
1. **Start Session** → status `scheduled` → `in_progress`, start time recorded.
2. **Progress Note** (structured): pain scale 0–10, intervention/treatment given, recommendation for next session. Draft can be saved.
3. **End Session** → status `completed`, note stored with therapist and timestamp, **1 session deducted automatically** from the package balance (never below 0).

The therapist can also book the patient's next session from the remaining balance into their own schedule (same-gender rule enforced).

---

## 5. Lead Doctor & Admin Portal

### 5.1 Overview
Dashboard counters (patients, today's appointments, pending insurance, active therapists) and five tabs: Unified Master Schedule, Insurance Desk, Patient Files, Therapists Management, Audit Log. A reset button restores demo data.

### 5.2 Unified Master Schedule & Session Distribution
- Day view of every therapist's slots with booking, channel and status.
- Head of Department online schedule for Monday/Wednesday.
- Booking details modal with **reassignment** to another therapist: target must be active, **same gender as the patient**, and free at that date/time. Reassignment is logged in the patient history and the audit log.
- **Book from balance** on behalf of a patient.

### 5.3 Insurance Desk (Injuries, Surgeries & Medical Conditions track only)
1. Admin creates an insurance request: name, client gender, mobile, district, insurer, policy number, insurance package.
2. Request status = **Pending** → no slot is locked.
3. **Approve & Schedule:** Admin selects a same-gender active therapist, date and free slot → patient file created/updated, first session booked, slot locked, request = **Approved**.
4. **Reject:** request = **Rejected**, nothing scheduled.

### 5.4 Therapists Management (lifecycle)
- Add therapist (Arabic/English name, email, gender PTM/PTF, specialty) → appears immediately in the schedule and therapist portal; starts as *OTP not activated*.
- Suspend / reactivate, lock / unlock, reset OTP activation.
- Status badges show active / suspended / locked and OTP state.

### 5.5 Patient Files
- Clinical file per patient: demographics, package and balance, bookings, progress notes.
- **Timestamped Edit History**: every change (file created, PDPL consent, package, booking by customer/therapist/admin, session start/completion, deduction, reassignment, insurance approval, supervisor note) recorded with time and actor.
- **Lead Doctor supervisor notes**: free-text supervisory notes added by the Lead Doctor, timestamped.

### 5.6 Audit Log
Append-only log of all actions with timestamp, actor, action and reference; filterable by category (bookings, sessions, insurance, therapists, system).

---

## 6. Business Rules Summary

| # | Rule |
|---|---|
| R1 | Client gender is selected first; M → PTM only, F → PTF only. |
| R2 | Home Visits and Online Consultation are separate journeys. |
| R3 | Customer books only the first session of a package. |
| R4 | Remaining sessions live in Appointments and can be booked by Customer, Therapist or Admin. |
| R5 | PDPL consent is required before confirming a booking. |
| R6 | Cash and approved insurance bookings lock slots; pending insurance locks nothing. |
| R7 | Insurance home visits apply to the Injuries, Surgeries & Medical Conditions track only. |
| R8 | Balance is deducted on session completion. |
| R9 | Reassignment and staff booking must respect gender matching and therapist availability/status. |
| R10 | 5 failed therapist logins → auto-lock. |
| R11 | All clinically or operationally relevant changes are audited. |

---

## 7. Non-Functional Requirements

- Mobile-first responsive layout; no horizontal scrolling at 390 px width.
- Bilingual AR (RTL) / EN (LTR) with instant toggle persisted per browser; Arabic UI text in Modern Standard Arabic.
- WCAG-friendly contrast, tap targets suitable for touch.
- Privacy: PDPL consent capture; patient data visible to therapists only for assigned patients.
- Demo constraint: public demo contains fictional data only.

---

## 8. Integration Notes for Well Engineering

### 8.1 Existing authentication
- Replace the demo therapist login with **Well's existing authentication system** (SSO / identity provider). Keep the same authorization outcomes: therapist role, status (active / suspended / locked), first-time activation flag.
- Map Well accounts to `therapists.external_user_id`. Role claims decide portal access (customer / therapist / lead doctor / admin).
- Customer identification in the demo uses mobile-number lookup; in production it should use the authenticated Well customer account, with mobile as a secondary identifier.

### 8.2 Existing screening flow
- If Well already runs a screening/intake questionnaire, place it **before Step 0 or after gender selection** and pass its result (recommended track, flags) into the booking as `screening_result_id`.
- Screening must not merge the Home Visits and Online Consultation journeys.
- Screening output may pre-select the track but the client confirms the package.

### 8.3 Data & API
- The demo persists data in browser `localStorage`; production replaces `js/store.js` functions with REST calls listed in `DATA_SCHEMA_AND_HANDOFF.md`.
- Keep server-side enforcement of gender matching, slot uniqueness, balance checks and PDPL consent; client checks are UX only.

### 8.4 Suggested implementation order
1. Schema + slot-locking constraint.
2. Catalogue (tracks, packages) and customer journeys.
3. Appointments balance for all three roles.
4. Therapist workspace and session flow.
5. Admin: insurance desk, distribution, therapist lifecycle, audit.
6. Integration with Well authentication and screening; end-to-end QA in AR/EN on mobile and desktop.


## Customer availability, assignment, and location

- The customer portal (`index.html`) never displays «المعالج المخصص لك», a therapist name, or a therapist ID, including booking steps, confirmation, and Appointments.
- Home slots are the hourly grid 09:00–21:00 excluding 12:00.
- **Aggregated gender-pool availability:** a slot is available to a customer of gender G while at least one active, non-suspended therapist of gender G is free at that date and time. The slot locks for gender G only when every active therapist of gender G is booked.
- **Automatic background assignment:** on the first session and on a follow-up booked from Appointments, the system assigns an available active therapist of the customer's gender. If the patient already has an assigned active therapist of that gender who is free at the slot, that therapist is kept for continuity. Otherwise the least-loaded free active therapist of that gender is assigned.
- Therapist and Admin portals continue to show the exact assigned therapist, per-therapist schedule columns, and Admin reassignment.
- Location is stored as `location: { lat, lng, note }` on the patient, booking, and insurance request. Seeded demo patients without coordinates fall back to their saved district label. Therapist and Admin clinical files and booking details show the location and a Google Maps link `https://maps.google.com/?q=lat,lng`.
