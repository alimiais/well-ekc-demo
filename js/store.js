/* Well EKC Demo — shared mock data store (100% fictional data) */
(function () {
  "use strict";
  var KEY = "well_ekc_demo_v1";

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function today() { return iso(new Date()); }
  // Next date (including base) whose weekday is in list
  function nextDay(base, days) { var d = new Date(base); for (var i = 0; i < 14; i++) { if (days.indexOf(d.getDay()) >= 0) return iso(d); d = addDays(d, 1); } return iso(d); }

  var THERAPISTS = [
    { id: "PTM", gender: "m", name: { ar: "أ. فهد القحطاني", en: "Mr. Fahad Alqahtani" }, email: "ptm@ekc-demo.example", specialty: { ar: "علاج طبيعي — إصابات وحالات مرضية", en: "Physiotherapy — Injuries & Medical Conditions" }, status: "active", otpActivated: true },
    { id: "PTF", gender: "f", name: { ar: "أ. نورة الدوسري", en: "Ms. Noura Aldosari" }, email: "ptf@ekc-demo.example", specialty: { ar: "علاج طبيعي — الاستشفاء العضلي والتأهيل", en: "Physiotherapy — Muscle Recovery & Rehab" }, status: "active", otpActivated: false }
  ];

  var TRACKS = [
    { id: "injuries", nameKey: "track_injuries", packages: [
      { id: "inj_assess", nameKey: "pkg_inj_assess", price: 250, sessions: 1 },
      { id: "inj_6", nameKey: "pkg_inj_6", price: 1350, sessions: 6 },
      { id: "inj_12", nameKey: "pkg_inj_12", price: 2400, sessions: 12 }
    ] },
    { id: "recovery", nameKey: "track_recovery", packages: [
      { id: "rec_30", nameKey: "pkg_rec_30", price: 500, oldPrice: 600, visits: 1 },
      { id: "rec_90", nameKey: "pkg_rec_90", price: 750, oldPrice: 1500, visits: 2, offer: true },
      { id: "rec_365", nameKey: "pkg_rec_365", price: 2400, visits: 8 }
    ] }
  ];

  var INSURANCE_PACKAGES = [
    { id: "ins_assess", nameKey: "pkg_ins_assess", sessions: 1 },
    { id: "ins_6", nameKey: "pkg_ins_6", sessions: 6 },
    { id: "ins_12", nameKey: "pkg_ins_12", sessions: 12 }
  ];

  var DISTRICTS = ["olaya", "narjis", "yasmin", "malqa", "hittin", "qurtubah"];

  // Unified schedule: 09:00–21:00 hourly, excluding 12:00
  function homeSlots() { var s = []; for (var h = 9; h <= 20; h++) { if (h !== 12) s.push(pad(h) + ":00"); } return s; }
  // Head of Dept online: Mon/Wed, 14:00–16:00 & 20:00–22:00, 20-minute slots
  var HEAD_DAYS = [1, 3];
  function headSlots() {
    var s = [], ranges = [[14, 16], [20, 22]];
    ranges.forEach(function (r) { for (var m = r[0] * 60; m < r[1] * 60; m += 20) s.push(pad(Math.floor(m / 60)) + ":" + pad(m % 60)); });
    return s;
  }

  function seed() {
    var t0 = today();
    var mon = nextDay(addDays(new Date(), 1), HEAD_DAYS);
    var pts = [
      { id: "P-1001", name: { ar: "محمد السالم (تجريبي)", en: "Mohammed Alsalem (mock)" }, mobile: "0500000001", track: "injuries", pkg: "inj_6", total: 6, used: 2, channel: "cash", genderPref: "m", district: "olaya" },
      { id: "P-1002", name: { ar: "سارة العتيبي (تجريبي)", en: "Sarah Alotaibi (mock)" }, mobile: "0500000002", track: "recovery", pkg: "rec_90", total: 2, used: 0, channel: "cash", genderPref: "f", district: "narjis" },
      { id: "P-1003", name: { ar: "خالد الشمري (تجريبي)", en: "Khalid Alshammari (mock)" }, mobile: "0500000003", track: "injuries", pkg: "ins_12", total: 12, used: 4, channel: "insurance", genderPref: "m", district: "yasmin" },
      { id: "P-1004", name: { ar: "ريم الحربي (تجريبي)", en: "Reem Alharbi (mock)" }, mobile: "0500000004", track: "injuries", pkg: "inj_assess", total: 1, used: 0, channel: "cash", genderPref: "f", district: "malqa" },
      { id: "P-1005", name: { ar: "عبدالله المطيري (تجريبي)", en: "Abdullah Almutairi (mock)" }, mobile: "0500000005", track: "online", pkg: "online", total: 1, used: 0, channel: "cash", genderPref: "", district: "" }
    ];
    var bk = [
      { id: "B-2001", patientId: "P-1001", therapistId: "PTM", date: t0, time: "09:00", mode: "home", channel: "cash", status: "completed", note: { pain: 4, text: { ar: "تحسّن في مدى حركة الركبة بعد تمارين التقوية.", en: "Improved knee range of motion after strengthening exercises." } } },
      { id: "B-2002", patientId: "P-1003", therapistId: "PTM", date: t0, time: "11:00", mode: "home", channel: "insurance", status: "scheduled" },
      { id: "B-2003", patientId: "P-1002", therapistId: "PTF", date: t0, time: "10:00", mode: "home", channel: "cash", status: "in_progress" },
      { id: "B-2004", patientId: "P-1004", therapistId: "PTF", date: t0, time: "16:00", mode: "home", channel: "cash", status: "scheduled" },
      { id: "B-2005", patientId: "P-1005", therapistId: "HEAD", date: mon, time: "14:20", mode: "online", channel: "cash", status: "scheduled" }
    ];
    var ins = [
      { id: "INS-3001", name: { ar: "فيصل الدوسري (تجريبي)", en: "Faisal Aldosari (mock)" }, mobile: "0500000006", insurer: { ar: "شركة تأمين تجريبية أ", en: "Mock Insurer A" }, policy: "POL-000123", pkg: "ins_6", status: "pending" },
      { id: "INS-3002", name: { ar: "هند القحطاني (تجريبي)", en: "Hind Alqahtani (mock)" }, mobile: "0500000007", insurer: { ar: "شركة تأمين تجريبية ب", en: "Mock Insurer B" }, policy: "POL-000456", pkg: "ins_12", status: "approved" }
    ];
    var audit = [
      { ts: Date.now() - 3600000 * 5, actor: "system", action: "a_seed", ref: "" },
      { ts: Date.now() - 3600000 * 3, actor: "customer", action: "a_booking_created", ref: "B-2004" },
      { ts: Date.now() - 3600000 * 2, actor: "admin", action: "a_insurance_approved", ref: "INS-3002" },
      { ts: Date.now() - 3600000 * 1, actor: "PTF", action: "a_session_started", ref: "B-2003" }
    ];
    return { therapists: JSON.parse(JSON.stringify(THERAPISTS)), patients: pts, bookings: bk, insurance: ins, audit: audit, seq: 2100 };
  }

  var data;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) { data = JSON.parse(raw); return; } } catch (e) {}
    data = seed(); save();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  function reset() { data = seed(); save(); }
  load();

  function find(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function pkgOf(id) {
    for (var i = 0; i < TRACKS.length; i++) { var p = find(TRACKS[i].packages, id); if (p) return p; }
    return find(INSURANCE_PACKAGES, id) || { id: id, nameKey: "pkg_online" };
  }
  function therapistName(id) { if (id === "HEAD") return null; var t = find(data.therapists, id); return t ? t.name : { ar: id, en: id }; }

  // Slot availability
  function isTaken(therapistId, date, time) {
    return data.bookings.some(function (b) { return b.therapistId === therapistId && b.date === date && b.time === time && b.status !== "cancelled"; });
  }
  function homeSlotState(gender, date) {
    var ths = data.therapists.filter(function (t) { return t.gender === gender && t.status === "active"; });
    return homeSlots().map(function (time) {
      var free = ths.filter(function (t) { return !isTaken(t.id, date, time); })[0];
      return { time: time, free: !!free, therapistId: free ? free.id : null, noTherapist: !ths.length };
    });
  }
  function headSlotState(date) { return headSlots().map(function (time) { return { time: time, free: !isTaken("HEAD", date, time) }; }); }

  function log(actor, action, ref) { data.audit.unshift({ ts: Date.now(), actor: actor, action: action, ref: ref || "" }); }

  function book(o) {
    // o: {name, mobile, track, pkg, mode, gender, district, date, time, note}
    var therapistId = "HEAD";
    if (o.mode === "home") {
      var st = homeSlotState(o.gender, o.date).filter(function (s) { return s.time === o.time; })[0];
      if (!st || !st.free) return { ok: false, error: "taken" };
      therapistId = st.therapistId;
    } else if (isTaken("HEAD", o.date, o.time)) return { ok: false, error: "taken" };
    var p = data.patients.filter(function (x) { return x.mobile === o.mobile; })[0];
    var pk = pkgOf(o.pkg);
    if (!p) {
      p = { id: "P-" + (++data.seq), name: { ar: o.name, en: o.name }, mobile: o.mobile, track: o.track, pkg: o.pkg, total: o.mode === "online" ? 1 : (pk.sessions || pk.visits || 1), used: 0, channel: "cash", genderPref: o.gender || "", district: o.district || "" };
      data.patients.push(p);
    }
    var b = { id: "B-" + (++data.seq), patientId: p.id, therapistId: therapistId, date: o.date, time: o.time, mode: o.mode, channel: "cash", status: "scheduled", customerNote: o.note || "" };
    data.bookings.push(b);
    log("customer", "a_booking_created", b.id);
    save();
    return { ok: true, booking: b, patient: p };
  }

  function setBookingStatus(id, status, extra) {
    var b = find(data.bookings, id); if (!b) return;
    b.status = status;
    if (extra) Object.keys(extra).forEach(function (k) { b[k] = extra[k]; });
    if (status === "in_progress") { b.startedAt = Date.now(); log(b.therapistId, "a_session_started", id); }
    if (status === "completed") {
      b.completedAt = Date.now();
      var p = find(data.patients, b.patientId); if (p && p.used < p.total) p.used++;
      log(b.therapistId, "a_session_completed", id);
    }
    save();
  }

  function setInsurance(id, status) {
    var r = find(data.insurance, id); if (!r) return;
    r.status = status; log("admin", status === "approved" ? "a_insurance_approved" : "a_insurance_rejected", id); save();
  }
  function setTherapistStatus(id, status) {
    var t = find(data.therapists, id); if (!t) return;
    t.status = status; log("admin", status === "active" ? "a_therapist_reactivated" : "a_therapist_suspended", id); save();
  }
  function addTherapist(o) {
    var id = "PT" + (++data.seq);
    data.therapists.push({ id: id, gender: o.gender, name: { ar: o.nameAr, en: o.nameEn || o.nameAr }, email: o.email || (id.toLowerCase() + "@ekc-demo.example"), specialty: { ar: o.specialty || "", en: o.specialty || "" }, status: "active", otpActivated: false });
    log("admin", "a_therapist_added", id); save(); return id;
  }

  window.Store = {
    get data() { return data; },
    tracks: TRACKS, insurancePackages: INSURANCE_PACKAGES, districts: DISTRICTS, headDays: HEAD_DAYS,
    homeSlots: homeSlots, headSlots: headSlots, today: today, iso: iso, addDays: addDays, nextDay: nextDay,
    patient: function (id) { return find(data.patients, id); },
    booking: function (id) { return find(data.bookings, id); },
    therapist: function (id) { return find(data.therapists, id); },
    therapistName: therapistName, pkgOf: pkgOf,
    homeSlotState: homeSlotState, headSlotState: headSlotState,
    book: book, setBookingStatus: setBookingStatus, setInsurance: setInsurance, setTherapistStatus: setTherapistStatus, addTherapist: addTherapist,
    save: save, reset: reset
  };
})();
