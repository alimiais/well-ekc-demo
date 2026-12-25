# Data Schema & Engineering Handoff — Well EKC

Companion to `SRS_Well_EKC_Physio_v5.0.md`. All examples use fictional data.
Target: PostgreSQL-style relational schema (adaptable to any SQL engine) plus an equivalent JSON shape, and the REST API contract.

---

## 1. Enumerations

```sql
CREATE TYPE patient_gender   AS ENUM ('M', 'F');
CREATE TYPE therapist_gender AS ENUM ('m', 'f');          -- PTM = 'm', PTF = 'f'
CREATE TYPE track_code       AS ENUM ('injuries', 'recovery', 'online');
CREATE TYPE visit_mode       AS ENUM ('home', 'online');
CREATE TYPE payer_channel    AS ENUM ('cash', 'insurance');
CREATE TYPE booking_status   AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled');
CREATE TYPE insurance_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE therapist_status AS ENUM ('active', 'suspended', 'locked');
CREATE TYPE actor_role       AS ENUM ('customer', 'therapist', 'admin', 'system');
```

Gender mapping rule: patient `'M'` ↔ therapist `'m'` (PTM); patient `'F'` ↔ therapist `'f'` (PTF).

---

## 2. Tables

### 2.1 therapists
```sql
CREATE TABLE therapists (
  id                VARCHAR(20) PRIMARY KEY,          -- 'PTM', 'PTF', 'PTM-2104', 'PTF-2105'
  external_user_id  VARCHAR(64) UNIQUE,               -- Well authentication account id
  gender            therapist_gender NOT NULL,
  name_ar           VARCHAR(120) NOT NULL,
  name_en           VARCHAR(120) NOT NULL,
  email             VARCHAR(160) NOT NULL UNIQUE,
  specialty_ar      VARCHAR(200),
  specialty_en      VARCHAR(200),
  status            therapist_status NOT NULL DEFAULT 'active',
  otp_verified      BOOLEAN NOT NULL DEFAULT FALSE,   -- first-time activation completed
  failed_attempts   SMALLINT NOT NULL DEFAULT 0 CHECK (failed_attempts BETWEEN 0 AND 5),
  password_hash     TEXT,                             -- only if not delegated to Well auth
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
```
The Head of Department online calendar is modelled as a virtual resource `HEAD` (see `bookings.therapist_id`, which may be `'HEAD'` for `mode = 'online'`).

### 2.2 packages (catalogue)
```sql
CREATE TABLE packages (
  id              VARCHAR(30) PRIMARY KEY,   -- e.g. 'inj_assess', 'inj_6', 'rec_30', 'ins_6', 'online'
  track           track_code NOT NULL,
  channel         payer_channel,             -- NULL = any; 'insurance' for insurance packages
  name_ar         VARCHAR(160) NOT NULL,
  name_en         VARCHAR(160) NOT NULL,
  price_sar       NUMERIC(10,2),             -- configurable; pricing subject to revision
  list_price_sar  NUMERIC(10,2),             -- optional strike-through price for offers
  home_sessions   SMALLINT NOT NULL DEFAULT 0,
  online_followups SMALLINT NOT NULL DEFAULT 0,
  discount_pct    SMALLINT,                  -- badge value, e.g. 44 for "44% OFF" / "خصم 44%"
  is_offer        BOOLEAN NOT NULL DEFAULT FALSE,
  active          BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order      SMALLINT NOT NULL DEFAULT 0
);
```

**Approved Muscle Recovery catalogue (cash only; 550 SAR home visit + 50 SAR online follow-up):**

| id | Package | price_sar | list_price_sar | discount_pct | home_sessions | online_followups |
|---|---|---|---|---|---|---|
| `rec_30` | 30 Days / 30 يوم | 600 | NULL | NULL | 1 | 1 (after two weeks) |
| `rec_90` | 90 Days / 90 يوم | 699 | 1,250 | 44 | 2 | 3 |
| `rec_365` | 12 Months / 12 شهر | 1,899 | 3,600 | 47 | 6 | 6 (every two months) |

```sql
INSERT INTO packages (id, track, channel, name_ar, name_en, price_sar, list_price_sar, discount_pct, home_sessions, online_followups, is_offer, sort_order) VALUES
  ('rec_30',  'recovery', 'cash', 'باقة 30 يوماً', '30-Day Subscription',   600,  NULL, NULL, 1, 1, FALSE, 1),
  ('rec_90',  'recovery', 'cash', 'باقة 90 يوماً', '90-Day Subscription',   699,  1250, 44,   2, 3, TRUE,  2),
  ('rec_365', 'recovery', 'cash', 'باقة 12 شهراً', '12-Month Subscription', 1899, 3600, 47,   6, 6, TRUE,  3);
```
`patients.total_sessions` for a Muscle Recovery package equals `packages.home_sessions`.

### 2.3 patients
```sql
CREATE TABLE patients (
  id                VARCHAR(20) PRIMARY KEY,      -- 'P-1001'
  external_user_id  VARCHAR(64) UNIQUE,           -- Well customer account id
  name_ar           VARCHAR(160) NOT NULL,
  name_en           VARCHAR(160) NOT NULL,
  mobile            VARCHAR(10) NOT NULL UNIQUE CHECK (mobile ~ '^05[0-9]{8}$'),
  patient_gender    patient_gender,               -- required for home visits
  track             track_code NOT NULL,
  package_id        VARCHAR(30) REFERENCES packages(id),
  channel           payer_channel NOT NULL DEFAULT 'cash',
  district          VARCHAR(40),                  -- Riyadh district code
  total_sessions    SMALLINT NOT NULL DEFAULT 1 CHECK (total_sessions >= 0),
  used_sessions     SMALLINT NOT NULL DEFAULT 0 CHECK (used_sessions >= 0),
  insurer           VARCHAR(80),
  policy_number     VARCHAR(60),
  pdpl_consent_at   TIMESTAMPTZ,
  screening_result_id VARCHAR(64),                -- link to Well's existing screening flow
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (used_sessions <= total_sessions)
);
CREATE INDEX idx_patients_mobile ON patients(mobile);
```

Mobile normalisation before lookup: strip spaces/dashes, convert Arabic-Indic digits, map `9665XXXXXXXX`, `+9665XXXXXXXX`, `5XXXXXXXX` → `05XXXXXXXX`.

### 2.4 bookings
```sql
CREATE TABLE bookings (
  id                VARCHAR(20) PRIMARY KEY,      -- 'B-2001'
  patient_id        VARCHAR(20) NOT NULL REFERENCES patients(id),
  patient_gender    patient_gender,
  therapist_id      VARCHAR(20) NOT NULL,         -- therapists.id or 'HEAD'
  date              DATE NOT NULL,
  time              TIME NOT NULL,                -- 'HH:MM'
  mode              visit_mode NOT NULL,
  channel           payer_channel NOT NULL,
  insurance_status  insurance_status,             -- NULL for cash
  insurance_id      VARCHAR(20),                  -- FK added after insurance_requests is created
  status            booking_status NOT NULL DEFAULT 'scheduled',
  session_no        SMALLINT,                     -- 1 for the first session
  from_balance      BOOLEAN NOT NULL DEFAULT FALSE,
  booked_by         VARCHAR(20) NOT NULL DEFAULT 'customer',  -- 'customer' | 'admin' | therapist id
  customer_note     TEXT,
  started_at        TIMESTAMPTZ,
  completed_at      TIMESTAMPTZ,
  cancelled_at      TIMESTAMPTZ,                  -- soft cancel only; row is retained
  cancelled_by      VARCHAR(20),                  -- 'customer' | 'admin' | therapist id
  cancel_reason     TEXT,
  deleted_at        TIMESTAMPTZ,                  -- reserved for soft-delete marker; application never issues DELETE
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- slot grid validation
  CHECK (
    (mode = 'home'   AND time IN ('09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'))
 OR (mode = 'online' AND therapist_id = 'HEAD'
        AND time IN ('14:00','14:20','14:40','15:00','15:20','15:40','20:00','20:20','20:40','21:00','21:20','21:40')
        AND EXTRACT(ISODOW FROM date) IN (1, 3))
  )
);
```

### 2.5 insurance_requests
```sql
CREATE TABLE insurance_requests (
  id              VARCHAR(20) PRIMARY KEY,        -- 'INS-3001'
  name_ar         VARCHAR(160) NOT NULL,
  name_en         VARCHAR(160) NOT NULL,
  mobile          VARCHAR(10) NOT NULL,
  patient_gender  patient_gender NOT NULL,
  district        VARCHAR(40),
  track           track_code NOT NULL DEFAULT 'injuries' CHECK (track = 'injuries'),
  insurer         VARCHAR(80) NOT NULL,
  policy_number   VARCHAR(60),
  package_id      VARCHAR(30) NOT NULL REFERENCES packages(id),
  status          insurance_status NOT NULL DEFAULT 'pending',
  patient_id      VARCHAR(20) REFERENCES patients(id),
  booking_id      VARCHAR(20) REFERENCES bookings(id),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  decided_at      TIMESTAMPTZ
);
```
A pending request has no `booking_id` and therefore locks no slot.

Circular references are resolved after both tables exist:
```sql
ALTER TABLE bookings
  ADD CONSTRAINT fk_bookings_insurance FOREIGN KEY (insurance_id) REFERENCES insurance_requests(id);
```

### 2.6 progress_notes
```sql
CREATE TABLE progress_notes (
  id               BIGSERIAL PRIMARY KEY,
  booking_id       VARCHAR(20) NOT NULL UNIQUE REFERENCES bookings(id),
  patient_id       VARCHAR(20) NOT NULL REFERENCES patients(id),
  therapist_id     VARCHAR(20) NOT NULL REFERENCES therapists(id),
  pain_score       SMALLINT CHECK (pain_score BETWEEN 0 AND 10),
  intervention     TEXT NOT NULL,
  recommendation   TEXT,
  is_draft         BOOLEAN NOT NULL DEFAULT FALSE,
  record_version   INTEGER NOT NULL DEFAULT 1,    -- incremented on every saved edit
  edited_by        VARCHAR(20),                   -- assigned therapist id or 'admin'
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE progress_note_versions (             -- immutable previous versions; never updated or deleted
  id               BIGSERIAL PRIMARY KEY,
  booking_id       VARCHAR(20) NOT NULL REFERENCES bookings(id),
  record_version   INTEGER NOT NULL,
  pain_score       SMALLINT,
  intervention     TEXT,
  recommendation   TEXT,
  superseded_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  superseded_by    VARCHAR(20) NOT NULL,
  UNIQUE (booking_id, record_version)
);
```

### 2.7 supervisor_notes (Lead Doctor)
```sql
CREATE TABLE supervisor_notes (
  id          BIGSERIAL PRIMARY KEY,
  patient_id  VARCHAR(20) NOT NULL REFERENCES patients(id),
  author_id   VARCHAR(64) NOT NULL,               -- Lead Doctor account
  text        TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 2.8 patient_edit_history
```sql
CREATE TABLE patient_edit_history (
  id          BIGSERIAL PRIMARY KEY,
  patient_id  VARCHAR(20) NOT NULL REFERENCES patients(id),
  actor       VARCHAR(20) NOT NULL,               -- 'customer' | 'admin' | 'system' | therapist id
  record_id   VARCHAR(20) NOT NULL,               -- booking, note, request, or patient id that changed
  event_key   VARCHAR(40) NOT NULL,               -- h_created, h_pdpl, h_package, h_booked, h_booked_by,
                                                  -- h_started, h_completed, h_deducted, h_reassigned,
                                                  -- h_ins_approved, h_supervisor
  vars        JSONB NOT NULL DEFAULT '{}',        -- e.g. {"id":"B-2102","date":"2026-12-25","time":"10:00"}
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_peh_patient_time ON patient_edit_history(patient_id, created_at);
```

### 2.9 audit_log
```sql
CREATE TABLE audit_log (
  id          BIGSERIAL PRIMARY KEY,
  ts          TIMESTAMPTZ NOT NULL DEFAULT now(),
  actor       VARCHAR(20) NOT NULL,
  action      VARCHAR(60) NOT NULL,               -- a_booking_created, a_next_session_booked, a_session_started, ...
  category    VARCHAR(20) NOT NULL,               -- bookings | sessions | insurance | therapists | system
  ref         VARCHAR(80),                        -- record id
  detail      TEXT                                -- what changed, including previous -> new values
);
CREATE INDEX idx_audit_cat_ts ON audit_log(category, ts DESC);
```
Audit rows are append-only (revoke UPDATE/DELETE from application roles).

### 2.10 booking_reassignments (optional history)
```sql
CREATE TABLE booking_reassignments (
  id           BIGSERIAL PRIMARY KEY,
  booking_id   VARCHAR(20) NOT NULL REFERENCES bookings(id),
  from_therapist VARCHAR(20) NOT NULL,
  to_therapist   VARCHAR(20) NOT NULL,
  by_actor     VARCHAR(20) NOT NULL DEFAULT 'admin',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

---

## 3. Slot-Locking Constraints

A booking **locks** its therapist/date/time when:
- `status NOT IN ('cancelled')`, and
- it is cash, **or** insurance with `insurance_status = 'approved'`.

Enforce with a partial unique index:

```sql
CREATE UNIQUE INDEX uq_slot_lock
  ON bookings (therapist_id, date, time)
  WHERE status <> 'cancelled'
    AND (channel = 'cash' OR insurance_status = 'approved');
```

Rules:
- Pending insurance requests are stored only in `insurance_requests` and never create a locking booking.
- Booking creation/approval/reassignment runs in a transaction; a unique violation maps to HTTP `409 slot_taken`.
- Gender match must be validated server-side before insert:
```sql
-- home visits only
SELECT 1 FROM therapists t
 WHERE t.id = :therapist_id AND t.status = 'active'
   AND ((t.gender = 'm' AND :patient_gender = 'M') OR (t.gender = 'f' AND :patient_gender = 'F'));
```

### Balance calculation
```sql
remaining = total_sessions - used_sessions
reserved  = COUNT(bookings WHERE patient_id = ? AND mode = 'home'
                  AND status IN ('scheduled','in_progress'))
bookable  = GREATEST(0, remaining - reserved)
```
`used_sessions` increments by 1 only when a home session is completed (never above `total_sessions`).

---

## 4. JSON Shape (demo store equivalent)

```json
{
  "therapists": [
    { "id": "PTM", "gender": "m", "name": { "ar": "…", "en": "…" }, "email": "ptm@example.test",
      "specialty": { "ar": "…", "en": "…" }, "status": "active", "otpVerified": true, "failedAttempts": 0 }
  ],
  "patients": [
    { "id": "P-1001", "name": { "ar": "…", "en": "…" }, "mobile": "0500000001", "patientGender": "M",
      "track": "injuries", "pkg": "inj_6", "channel": "cash", "district": "olaya",
      "total": 6, "used": 1, "pdplConsentAt": 1766000000000,
      "supervisorNotes": [ { "at": 1766000000000, "by": "lead", "text": "…" } ],
      "editHistory": [ { "at": 1766000000000, "actor": "customer", "key": "h_booked", "vars": { "id": "B-2001" } } ] }
  ],
  "bookings": [
    { "id": "B-2001", "patientId": "P-1001", "patientGender": "M", "therapistId": "PTM",
      "date": "2026-12-25", "time": "09:00", "mode": "home", "channel": "cash", "status": "completed",
      "note": { "pain": 4, "intervention": { "ar": "…", "en": "…" }, "recommendation": { "ar": "", "en": "" } } }
  ],
  "insurance": [
    { "id": "INS-3001", "name": { "ar": "…", "en": "…" }, "mobile": "0500000006", "patientGender": "M",
      "district": "hittin", "track": "injuries", "insurer": { "ar": "…", "en": "…" }, "policy": "POL-000000",
      "pkg": "ins_6", "status": "pending", "createdAt": 1766000000000 }
  ],
  "audit": [
    { "ts": 1766000000000, "actor": "customer", "action": "a_booking_created", "ref": "B-2004", "category": "bookings" }
  ]
}
```

---

## 5. REST API Contract

Base path `/api/ekc/v1`. JSON request/response. Auth via Well's existing session/token; role required per endpoint.
Common errors: `400 validation`, `401 unauthenticated`, `403 forbidden`, `404 not_found`, `409 slot_taken | balance_exhausted | gender_mismatch | invalid_state`, `423 locked`.

### 5.1 Catalogue & availability
| Method | Path | Role | Purpose |
|---|---|---|---|
| GET | `/tracks` | public | Home-visit tracks and their packages |
| GET | `/packages?track=recovery` | public | Packages of one track |
| GET | `/availability/home?gender=M&date=YYYY-MM-DD` | customer | Slots with `free` and booked `channel` for same-gender active therapists |
| GET | `/availability/therapist/{therapistId}?date=YYYY-MM-DD` | therapist, admin | Per-therapist slot states |
| GET | `/availability/head?date=YYYY-MM-DD` | customer, admin | Head of Department 20-minute slots (Mon/Wed only) |

Availability item:
```json
{ "time": "10:00", "free": false, "channel": "cash" }
```

### 5.2 Customer bookings
| Method | Path | Purpose |
|---|---|---|
| POST | `/bookings/first-session` | Create patient (or match by mobile), record PDPL consent, book session 1 of a home package |
| POST | `/bookings/online-consultation` | Standalone Head of Department consultation (cash or insurance) |
| GET | `/patients/me/appointments` | Balance, upcoming and past visits |
| POST | `/patients/me/bookings` | Book next session from balance |

`POST /bookings/first-session`
```json
{
  "name": "Demo Client",
  "mobile": "0500000099",
  "patientGender": "F",
  "track": "recovery",
  "packageId": "rec_30",
  "district": "olaya",
  "date": "2026-12-27",
  "time": "10:00",
  "note": "",
  "pdplConsent": true
}
```
Response `201`:
```json
{
  "booking": { "id": "B-2102", "therapistId": "PTF", "date": "2026-12-27", "time": "10:00", "status": "scheduled" },
  "patient": { "id": "P-2101", "total": 1, "used": 0, "remaining": 1 },
  "pdplConsentAt": "2026-12-25T00:04:00+03:00"
}
```
Validation: `pdplConsent` must be true; therapist chosen automatically by gender; slot must be free.

`POST /bookings/online-consultation`
```json
{ "name": "Demo Client", "mobile": "0500000099", "patientGender": "M",
  "channel": "insurance", "date": "2026-12-28", "time": "14:20", "pdplConsent": true }
```

### 5.3 Therapist
| Method | Path | Purpose |
|---|---|---|
| POST | `/therapists/activate` | First-time OTP activation `{ therapistId, otp }` |
| POST | `/therapists/login` | Email + password (or exchange Well auth token) |
| GET | `/therapists/me/visits?filter=today\|upcoming\|all` | Assigned visits only |
| GET | `/therapists/me/patients` | Assigned patients only |
| GET | `/therapists/me/patients/{patientId}` | Patient file (403 if not assigned) |
| POST | `/bookings/{bookingId}/start` | Step 1 — Start Session |
| PUT | `/bookings/{bookingId}/progress-note/draft` | Step 2 — save draft |
| POST | `/bookings/{bookingId}/complete` | Step 3 — save note, complete, deduct 1 |
| POST | `/therapists/me/patients/{patientId}/bookings` | Book next session from balance into own schedule |

Complete payload:
```json
{ "pain": 3, "intervention": "…", "recommendation": "…" }
```
Login failure response includes remaining attempts; after 5 failures → `423 locked`.

### 5.4 Lead Doctor & Admin
| Method | Path | Purpose |
|---|---|---|
| GET | `/admin/schedule?date=YYYY-MM-DD` | Unified Master Schedule + Head online schedule |
| GET | `/admin/stats` | Dashboard counters |
| POST | `/admin/bookings/{bookingId}/reassign` | `{ therapistId }` — same gender, active, free |
| POST | `/admin/patients/{patientId}/bookings` | Book from balance `{ therapistId, date, time }` |
| GET | `/admin/insurance-requests?status=pending` | Insurance Desk list |
| POST | `/admin/insurance-requests` | Create request (pending, locks nothing) |
| POST | `/admin/insurance-requests/{id}/approve` | Approve & schedule `{ therapistId, date, time }` |
| POST | `/admin/insurance-requests/{id}/reject` | Reject |
| GET | `/admin/patients` / `/admin/patients/{id}` | Patient files, notes, edit history |
| POST | `/admin/patients/{id}/supervisor-notes` | `{ text }` |
| GET | `/admin/therapists` | Therapist list |
| POST | `/admin/therapists` | Add therapist `{ nameAr, nameEn, email, gender, specialty }` |
| PATCH | `/admin/therapists/{id}/status` | `{ status: "active" \| "suspended" \| "locked" }` |
| POST | `/admin/therapists/{id}/reset-otp` | Require first-time activation again |
| GET | `/admin/audit-log?category=bookings&from=…&to=…` | Filterable audit log |

---

## 6. State Machines

**Booking:** `scheduled → in_progress → completed`; `scheduled → cancelled`.
**Insurance request:** `pending → approved` (creates booking, locks slot) or `pending → rejected`.
**Therapist:** `active ⇄ suspended`; `active → locked` (5 failed logins or admin) `→ active` (admin unlock).

---

## 7. Handoff Checklist

- [ ] Create schema, enums and `uq_slot_lock` index.
- [ ] Seed catalogue (`packages`) with the approved Muscle Recovery prices above.
- [ ] Implement server-side gender matching on every booking path.
- [ ] Replace demo `localStorage` store with API calls.
- [ ] Connect Well authentication; map roles and therapist accounts.
- [ ] Connect Well screening flow output via `screening_result_id`.
- [ ] Verify PDPL consent capture and audit logging.
- [ ] Bilingual AR/EN QA on mobile and desktop for all three portals.


---

## 8. DAMA-DMBOK Data Lifecycle & Governance

The demo keeps one shared store (`well_ekc_demo_v3`) so the customer, the Unified Master Schedule, the therapist, and the Lead Doctor / Admin see the same record. Production replaces that store with the tables above, but the lifecycle and governance rules stay the same.

### 8.1 Lifecycle

1. **Intake & PDPL.** A customer or the Insurance Desk creates or matches a patient by mobile number and records `pdpl_consent_at`. A returning mobile keeps its stored gender. If the submitted gender differs, the request is rejected (`gender_conflict`) and nothing is overwritten. A new home package bought by a returning mobile is credited to `total` and appended to the package history.
2. **Slot locking / insurance state machine.** A confirmed cash booking, or an approved and scheduled insurance booking, locks one therapist/date/time. A pending insurance request, including a customer request from Home Visits → Injuries, locks nothing and stays `pending` until the desk approves and schedules it or rejects it. Muscle Recovery home visits remain cash only.
3. **Clinical execution & Progress Notes.** The assigned therapist starts the session, may save a draft, then completes the session. Completion writes the Progress Note and deducts one session. A saved note can later be edited by that session's therapist or by the Lead Doctor. The previous values are kept as a version.
4. **Immutable edit history & audit.** Create, package credit, booking, start, completion, deduction, note edit (previous → new), reassignment, insurance decision, supervisor note, and soft-cancel each append a history row and an audit row with actor, timestamp, record id, and what changed.
5. **Retention / export.** Clinical, booking, note-version, edit-history, and audit rows are retained and exportable. They are not removed by application actions.

### 8.2 Master & reference data

| Domain | Source of truth | Rule |
|---|---|---|
| Therapists | `therapists` | Gender, status, and identity drive assignment. Suspended or locked therapists are not assigned. |
| Packages | `packages` | Session counts and approved prices. Returning purchases add sessions; they do not replace the previous total silently. |
| Districts | district catalogue | Required for home visits. |
| Insurers | insurer catalogue | Bupa, Tawuniya, Medgulf. |
| Unified Master Schedule | `bookings` that lock a slot | One active lock per therapist + date + time. Cancelled rows do not lock. |

### 8.3 Data quality (DAMA dimensions)

| Dimension | Rule in this system |
|---|---|
| Uniqueness | One patient identity per mobile. A conflicting gender is rejected, not merged. |
| Completeness | PDPL consent, gender, and, for home visits, district are required before a booking or insurance request is stored. |
| Consistency | Remaining = total − used. Reserved = upcoming scheduled or in-progress home bookings that lock a slot. Bookable = remaining − reserved. Confirmation and Appointments show the same three figures. |
| Validity | Home therapist gender must match the patient. Pain is 0–10. A completed note needs an intervention. Insurance approval uses the same gender rule. |
| Timeliness | `created_at`, `updated_at`, `started_at`, `completed_at`, `cancelled_at`, and consent timestamps are written when the event happens. |
| Lineage | Every material change records actor, timestamp, record id, and the change, in `patient_edit_history` and `audit_log`. Note edits also store previous → new pain, intervention, and recommendation. |

### 8.4 Access and privacy

- Customer: own booking and own appointments by mobile, after PDPL consent.
- Therapist: assigned patients and sessions only. May edit a saved Progress Note only for a session assigned to that therapist.
- Lead Doctor / Admin: schedule, files, insurance desk, reassignment, cancellation, and note correction.
- Audit and edit history are readable for governance and are not editable from the portals.
- The public demo contains fictional data only.

### 8.5 Soft delete and retention

- **No hard delete.** Patients, bookings, Progress Notes, insurance requests, supervisor notes, edit history, and audit rows are never physically deleted by the application. `DELETE` is revoked from application roles on clinical and audit tables.
- **Cancellation is the booking removal path.** Cancel Appointment is available for a `scheduled` booking from Admin (booking details or the patient file) and from the customer's Appointments view. It sets `status = 'cancelled'`, `cancelled_at`, `cancelled_by`, and optional `cancel_reason`. The slot is released immediately because cancelled bookings do not lock. If the cancelled booking was a scheduled home session, it no longer counts as reserved, so the session returns to the bookable balance. The cancelled row stays visible in cancelled history.
- **`deleted_at`.** If a future administrative retirement is required, set `deleted_at` and keep the row. Do not issue `DELETE`.
- **Versions.** Editing a saved Progress Note increments `record_version` and inserts the previous values into `progress_note_versions`. Versions are append-only.
- **Immutable lineage.** `patient_edit_history`, `progress_note_versions`, and `audit_log` are append-only. Application roles have no `UPDATE` or `DELETE` on them.
- **Retention.** Clinical records, booking history, note versions, edit history, and audit logs are kept for the retention period required by Saudi Ministry of Health healthcare-record rules and the Saudi PDPL. During that period there is no application hard delete. Disposal after the retention period, if legally permitted, is a controlled archival process outside the booking, therapist, and admin screens.
- **Demo reset.** The demo's Reset control restores fictional seed data for testing. It is not a production deletion path and must not be implemented as a hard delete of real clinical records.


---

## 9. Aggregated Availability, Background Assignment, and Map Location

### 9.1 Customer visibility

The customer portal shows the general schedule for the selected gender and does not show the assigned therapist name or ID. Therapist and Admin portals keep exact therapist names, per-therapist Master Schedule columns, and reassignment.

### 9.2 Aggregated gender-pool rule

For gender G and slot `(date, time)`, the customer slot is available if at least one therapist with `gender = G` and `status = active` has no locking booking at that slot. It is locked only when every active therapist of gender G is booked.

### 9.3 Automatic assignment

Customer first-session booking and customer follow-up booking assign the therapist in the background:

1. Prefer the patient's current assigned therapist when that therapist is active, matches gender G, and is free at the slot.
2. Otherwise assign the free active therapist of gender G with the fewest non-cancelled bookings.

Staff booking that explicitly selects a therapist keeps that choice, subject to gender and availability checks.

### 9.4 Location

```sql
ALTER TABLE patients ADD COLUMN lat DOUBLE PRECISION;
ALTER TABLE patients ADD COLUMN lng DOUBLE PRECISION;
ALTER TABLE patients ADD COLUMN address_note TEXT;
ALTER TABLE bookings ADD COLUMN lat DOUBLE PRECISION;
ALTER TABLE bookings ADD COLUMN lng DOUBLE PRECISION;
ALTER TABLE bookings ADD COLUMN address_note TEXT;
ALTER TABLE insurance_requests ADD COLUMN lat DOUBLE PRECISION;
ALTER TABLE insurance_requests ADD COLUMN lng DOUBLE PRECISION;
ALTER TABLE insurance_requests ADD COLUMN address_note TEXT;
```

Demo JSON shape: `location: { lat, lng, note }`. `note` is the optional address/landmark (`address_note`). Records created before the map keep `district` as a display fallback. Staff screens link coordinates with `https://maps.google.com/?q=lat,lng`.
