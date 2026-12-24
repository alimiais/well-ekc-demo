/* Well EKC Demo — shared mock data store (100% fictional data) */
(function () {
  "use strict";
  var KEY = "well_ekc_demo_v2";

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function today() { return iso(new Date()); }
  function parseISO(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function weekday(s) { return parseISO(s).getDay(); }
  // Next date (including base) whose weekday is in list
  function nextDay(base, days) { var d = new Date(base); for (var i = 0; i < 14; i++) { if (days.indexOf(d.getDay()) >= 0) return iso(d); d = addDays(d, 1); } return iso(d); }

  var THERAPISTS = [
    { id: "PTM", gender: "m", name: { ar: "أ. وائل", en: "Wael" }, email: "ptm@ekc-demo.example", specialty: { ar: "علاج طبيعي — إصابات وحالات مرضية", en: "Physiotherapy — Injuries & Medical Conditions" }, status: "active", otpActivated: true },
    { id: "PTF", gender: "f", name: { ar: "أ. ولاء", en: "Walaa" }, email: "ptf@ekc-demo.example", specialty: { ar: "علاج طبيعي — الاستشفاء العضلي والتأهيل", en: "Physiotherapy — Muscle Recovery & Rehab" }, status: "active", otpActivated: false }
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
      { id: "rec_365", nameKey: "pkg_rec_365", price: 2400, visits: 8, offer: true }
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
  function isHeadDay(date) { return HEAD_DAYS.indexOf(weekday(date)) >= 0; }
  // Next n Mon/Wed dates starting today (for one-tap date pills)
  function headDates(n) {
    var out = [], d = new Date(); d.setHours(0, 0, 0, 0);
    for (var i = 0; i < 60 && out.length < (n || 6); i++) { if (HEAD_DAYS.indexOf(d.getDay()) >= 0) out.push(iso(d)); d = addDays(d, 1); }
    return out;
  }

  function seed() {
    var t0 = today();
    var mon = nextDay(addDays(new Date(), 1), HEAD_DAYS);
    var pdpl0 = Date.now() - 86400000 * 10;
    var pts = [
      { id: "P-1001", name: { ar: "محمد السالم (تجريبي)", en: "Mohammed Alsalem (mock)" }, mobile: "0500000001", track: "injuries", pkg: "inj_6", total: 6, used: 1, channel: "cash", genderPref: "m", patientGender: "M", district: "olaya", pdplConsentAt: pdpl0 },
      { id: "P-1002", name: { ar: "سارة العتيبي (تجريبي)", en: "Sarah Alotaibi (mock)" }, mobile: "0500000002", track: "recovery", pkg: "rec_90", total: 2, used: 0, channel: "cash", genderPref: "f", patientGender: "F", district: "narjis", pdplConsentAt: pdpl0 },
      { id: "P-1003", name: { ar: "خالد الشمري (تجريبي)", en: "Khalid Alshammari (mock)" }, mobile: "0500000003", track: "injuries", pkg: "ins_12", total: 12, used: 4, channel: "insurance", genderPref: "m", patientGender: "M", district: "yasmin", pdplConsentAt: pdpl0 },
      { id: "P-1004", name: { ar: "ريم الحربي (تجريبي)", en: "Reem Alharbi (mock)" }, mobile: "0500000004", track: "injuries", pkg: "inj_assess", total: 1, used: 0, channel: "cash", genderPref: "f", patientGender: "F", district: "malqa", pdplConsentAt: pdpl0 },
      { id: "P-1005", name: { ar: "عبدالله المطيري (تجريبي)", en: "Abdullah Almutairi (mock)" }, mobile: "0500000005", track: "online", pkg: "online", total: 1, used: 0, channel: "cash", genderPref: "", patientGender: "", district: "", pdplConsentAt: pdpl0 }
    ];
    var bk = [
      { id: "B-2001", patientId: "P-1001", patientGender: "M", therapistId: "PTM", date: t0, time: "09:00", mode: "home", channel: "cash", status: "completed", note: { pain: 4, text: { ar: "تحسّن في مدى حركة الركبة بعد تمارين التقوية.", en: "Improved knee range of motion after strengthening exercises." } } },
      { id: "B-2002", patientId: "P-1003", patientGender: "M", therapistId: "PTM", date: t0, time: "11:00", mode: "home", channel: "insurance", status: "scheduled" },
      { id: "B-2003", patientId: "P-1002", patientGender: "F", therapistId: "PTF", date: t0, time: "10:00", mode: "home", channel: "cash", status: "in_progress" },
      { id: "B-2004", patientId: "P-1004", patientGender: "F", therapistId: "PTF", date: t0, time: "16:00", mode: "home", channel: "cash", status: "scheduled" },
      { id: "B-2005", patientId: "P-1005", patientGender: "M", therapistId: "HEAD", date: mon, time: "14:20", mode: "online", channel: "cash", status: "scheduled" }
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

  // patientGender is stored as "M" / "F"; therapist gender & slot lookups use "m" / "f"
  function normPG(g) { g = String(g || "").toUpperCase(); return g === "M" || g === "F" ? g : ""; }
  function toLowerG(pg) { return pg === "F" ? "f" : "m"; }
  function migrate() {
    if (!data || !data.patients) return;
    data.patients.forEach(function (p) {
      if (!normPG(p.patientGender)) p.patientGender = normPG(p.genderPref) || (p.genderPref === "f" ? "F" : p.genderPref === "m" ? "M" : "");
      if (!p.genderPref && p.patientGender) p.genderPref = toLowerG(p.patientGender);
    });
    (data.bookings || []).forEach(function (b) {
      if (!normPG(b.patientGender)) { var p = data.patients.filter(function (x) { return x.id === b.patientId; })[0]; b.patientGender = p ? normPG(p.patientGender) : ""; }
    });
  }

  var data;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) { data = JSON.parse(raw); migrate(); return; } } catch (e) {}
    data = seed(); save();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  function reset() { data = seed(); save(); }
  // Re-read from localStorage (used by cross-tab live sync and right before every write)
  function reload() { load(); return data; }
  load();

  function find(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function pkgOf(id) {
    for (var i = 0; i < TRACKS.length; i++) { var p = find(TRACKS[i].packages, id); if (p) return p; }
    return find(INSURANCE_PACKAGES, id) || { id: id, nameKey: "pkg_online" };
  }
  function therapistName(id) { if (id === "HEAD") return null; var t = find(data.therapists, id); return t ? t.name : { ar: id, en: id }; }

  /* ---------- Slot locking (unified master schedule) ----------
     A slot is locked only by:
       - confirmed Cash bookings, or
       - Insurance bookings that are Approved + Scheduled,
     for the same therapist + date + time, in any non-cancelled state.
     Pending insurance requests never lock a slot (they are not scheduled bookings,
     and any booking flagged insuranceStatus "pending" is ignored here). */
  function locksSlot(b) {
    if (!b || b.status === "cancelled" || b.status === "rejected") return false;
    if (b.insuranceStatus === "pending" || b.status === "pending") return false;
    if (b.channel === "insurance" && b.insuranceStatus && b.insuranceStatus !== "approved") return false;
    return true;
  }
  function slotBooking(therapistId, date, time) {
    for (var i = 0; i < data.bookings.length; i++) {
      var b = data.bookings[i];
      if (b.therapistId === therapistId && b.date === date && b.time === time && locksSlot(b)) return b;
    }
    return null;
  }
  function isTaken(therapistId, date, time) { return !!slotBooking(therapistId, date, time); }

  // Customer view for a gender: a slot is free if ANY active therapist of that gender is free.
  // When locked, report the channel (cash / insurance / mixed) of the bookings holding it.
  function homeSlotState(gender, date) {
    reload();
    var ths = data.therapists.filter(function (t) { return t.gender === gender && t.status === "active"; });
    return homeSlots().map(function (time) {
      var free = ths.filter(function (t) { return !isTaken(t.id, date, time); })[0];
      var chans = {};
      ths.forEach(function (t) { var b = slotBooking(t.id, date, time); if (b) chans[b.channel === "insurance" ? "insurance" : "cash"] = true; });
      var keys = Object.keys(chans);
      return { time: time, free: !!free, therapistId: free ? free.id : null, noTherapist: !ths.length,
        channel: free ? null : (keys.length > 1 ? "mixed" : (keys[0] || "cash")) };
    });
  }
  // Admin view per therapist: state = available | cash | insurance
  function therapistSlotState(therapistId, date) {
    reload();
    return homeSlots().map(function (time) {
      var b = slotBooking(therapistId, date, time);
      return { time: time, free: !b, booking: b, channel: b ? (b.channel === "insurance" ? "insurance" : "cash") : null };
    });
  }
  function headSlotState(date) {
    reload();
    return headSlots().map(function (time) {
      var b = slotBooking("HEAD", date, time);
      return { time: time, free: !b, booking: b, channel: b ? (b.channel === "insurance" ? "insurance" : "cash") : null };
    });
  }

  function log(actor, action, ref) { data.audit.unshift({ ts: Date.now(), actor: actor, action: action, ref: ref || "" }); }

  function validDate(d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d)) && d >= today(); }

  // Resolve therapist for a requested slot; returns {therapistId} or {error}
  function resolveSlot(mode, gender, date, time) {
    if (!validDate(date)) return { error: "date" };
    if (mode === "online") {
      if (!isHeadDay(date)) return { error: "day" };
      if (headSlots().indexOf(time) < 0) return { error: "slot" };
      if (isTaken("HEAD", date, time)) return { error: "taken" };
      return { therapistId: "HEAD" };
    }
    if (homeSlots().indexOf(time) < 0) return { error: "slot" };
    if (gender !== "m" && gender !== "f") return { error: "gender" };
    var st = homeSlotState(gender, date).filter(function (s) { return s.time === time; })[0];
    if (!st || !st.free) return { ok: false, error: "taken" };
    return { therapistId: st.therapistId };
  }

  // New customer booking (first session of a package, or a standalone online consultation).
  // o: {name, mobile, track, pkg, mode, patientGender: "M"|"F", district, date, time, note, pdpl, channel: "cash"|"insurance"}
  // Home visit: the therapist is ALWAYS the same gender as the patient (M -> male therapist, F -> female therapist).
  function book(o) {
    reload();
    var pg = normPG(o.patientGender || o.gender);
    if (!pg) return { ok: false, error: "gender" };
    var g = toLowerG(pg);
    var online = o.mode === "online";
    var r = resolveSlot(online ? "online" : "home", g, o.date, o.time);
    if (r.error) return { ok: false, error: r.error };
    // Safety: never assign a home therapist of the opposite gender
    if (!online) { var th = find(data.therapists, r.therapistId); if (!th || th.gender !== g) return { ok: false, error: "taken" }; }
    var channel = o.channel === "insurance" ? "insurance" : "cash";
    var p = data.patients.filter(function (x) { return x.mobile === o.mobile; })[0];
    var pk = pkgOf(o.pkg);
    if (!p) {
      p = { id: "P-" + (++data.seq), name: { ar: o.name, en: o.name }, mobile: o.mobile, track: online ? "online" : o.track, pkg: online ? "online" : o.pkg,
        total: online ? 1 : (pk.sessions || pk.visits || 1), used: 0, channel: channel,
        patientGender: pg, genderPref: g, district: online ? "" : (o.district || "") };
      data.patients.push(p);
    } else {
      p.patientGender = pg; p.genderPref = g;
      if (!online && o.district) p.district = o.district;
    }
    if (o.pdpl !== false) p.pdplConsentAt = Date.now();
    var b = { id: "B-" + (++data.seq), patientId: p.id, patientGender: pg, therapistId: r.therapistId, date: o.date, time: o.time,
      mode: online ? "online" : "home", channel: channel, status: "scheduled", customerNote: o.note || "", createdAt: Date.now(),
      sessionNo: online ? null : 1 };
    // Online consultation chosen as Insurance: booked directly by the client (confirmed), not a pending home-visit approval request
    if (online && channel === "insurance") b.insuranceStatus = "approved";
    data.bookings.push(b);
    log("customer", online ? "a_online_booked" : "a_booking_created", b.id);
    save();
    return { ok: true, booking: b, patient: p };
  }

  /* ---------- Returning client: package balance ---------- */
  function normMobile(m) {
    m = String(m || "").replace(/[\s-]/g, "");
    var ar = "٠١٢٣٤٥٦٧٨٩";
    m = m.replace(/[٠-٩]/g, function (c) { return String(ar.indexOf(c)); });
    if (/^9665\d{8}$/.test(m)) m = "0" + m.slice(3);
    if (/^\+9665\d{8}$/.test(m)) m = "0" + m.slice(4);
    if (/^5\d{8}$/.test(m)) m = "0" + m;
    return m;
  }
  function findPatientByMobile(m) { reload(); m = normMobile(m); return data.patients.filter(function (p) { return p.mobile === m; })[0] || null; }

  function patientBookings(pid) {
    return data.bookings.filter(function (b) { return b.patientId === pid; })
      .sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; });
  }
  // Sessions reserved by upcoming (scheduled / in progress) home bookings, not yet deducted
  function reserved(pid) {
    return data.bookings.filter(function (b) { return b.patientId === pid && b.mode !== "online" && (b.status === "scheduled" || b.status === "in_progress") && locksSlot(b); }).length;
  }
  function balance(pid) {
    reload();
    var p = find(data.patients, pid); if (!p) return null;
    var res = reserved(pid);
    return { total: p.total, used: p.used, remaining: Math.max(0, p.total - p.used), reserved: res, bookable: Math.max(0, p.total - p.used - res) };
  }

  // Book next session from package balance: only date + slot needed.
  // o: {patientId, mode: "home"|"online", date, time, pdpl}
  function bookNext(o) {
    reload();
    var p = find(data.patients, o.patientId);
    if (!p) return { ok: false, error: "patient" };
    var mode = o.mode === "online" ? "online" : "home";
    if (mode === "home" && balance(p.id).bookable <= 0) return { ok: false, error: "balance" };
    var pg = normPG(p.patientGender) || normPG(p.genderPref) || "M";
    var gender = toLowerG(pg);
    var r = resolveSlot(mode, gender, o.date, o.time);
    if (!r.error && mode === "home") { var th0 = find(data.therapists, r.therapistId); if (!th0 || th0.gender !== gender) return { ok: false, error: "taken" }; }
    if (r.error) return { ok: false, error: r.error };
    if (o.pdpl) p.pdplConsentAt = Date.now();
    var b = { id: "B-" + (++data.seq), patientId: p.id, patientGender: pg, therapistId: r.therapistId, date: o.date, time: o.time, mode: mode,
      channel: mode === "online" ? (p.channel || "cash") : (p.channel === "insurance" ? "insurance" : "cash"),
      status: "scheduled", createdAt: Date.now(), fromBalance: true };
    if (b.channel === "insurance") b.insuranceStatus = "approved";
    data.bookings.push(b);
    log("customer", mode === "online" ? "a_online_booked" : "a_next_session_booked", b.id);
    save();
    return { ok: true, booking: b, patient: p };
  }

  function setBookingStatus(id, status, extra) {
    reload();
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
    reload();
    var r = find(data.insurance, id); if (!r) return;
    r.status = status; log("admin", status === "approved" ? "a_insurance_approved" : "a_insurance_rejected", id); save();
  }
  function setTherapistStatus(id, status) {
    reload();
    var t = find(data.therapists, id); if (!t) return;
    t.status = status; log("admin", status === "active" ? "a_therapist_reactivated" : "a_therapist_suspended", id); save();
  }
  function addTherapist(o) {
    reload();
    var id = "PT" + (++data.seq);
    data.therapists.push({ id: id, gender: o.gender, name: { ar: o.nameAr, en: o.nameEn || o.nameAr }, email: o.email || (id.toLowerCase() + "@ekc-demo.example"), specialty: { ar: o.specialty || "", en: o.specialty || "" }, status: "active", otpActivated: false });
    log("admin", "a_therapist_added", id); save(); return id;
  }

  window.Store = {
    KEY: KEY,
    get data() { return data; },
    tracks: TRACKS, insurancePackages: INSURANCE_PACKAGES, districts: DISTRICTS, headDays: HEAD_DAYS,
    homeSlots: homeSlots, headSlots: headSlots, today: today, iso: iso, addDays: addDays, nextDay: nextDay,
    weekday: weekday, isHeadDay: isHeadDay, headDates: headDates,
    patient: function (id) { return find(data.patients, id); },
    normPG: normPG, genderOf: function (pg) { return toLowerG(normPG(pg) || "M"); },
    booking: function (id) { return find(data.bookings, id); },
    therapist: function (id) { return find(data.therapists, id); },
    therapistName: therapistName, pkgOf: pkgOf,
    locksSlot: locksSlot, slotBooking: slotBooking,
    homeSlotState: homeSlotState, therapistSlotState: therapistSlotState, headSlotState: headSlotState,
    book: book, bookNext: bookNext, findPatientByMobile: findPatientByMobile, normMobile: normMobile,
    patientBookings: patientBookings, balance: balance,
    setBookingStatus: setBookingStatus, setInsurance: setInsurance, setTherapistStatus: setTherapistStatus, addTherapist: addTherapist,
    save: save, reset: reset, reload: reload
  };
})();
