/* Well EKC Demo — shared mock data store (100% fictional data) */
(function () {
  "use strict";
  var KEY = "well_ekc_demo_v4";

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function today() { return iso(new Date()); }
  function parseISO(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function weekday(s) { return parseISO(s).getDay(); }
  // Next date (including base) whose weekday is in list
  function nextDay(base, days) { var d = new Date(base); for (var i = 0; i < 14; i++) { if (days.indexOf(d.getDay()) >= 0) return iso(d); d = addDays(d, 1); } return iso(d); }

  var THERAPISTS = [
    { id: "PTM", gender: "m", name: { ar: "أ. وائل", en: "Wael" }, email: "ptm@ekc-demo.example", specialty: { ar: "علاج طبيعي — إصابات وحالات مرضية", en: "Physiotherapy — Injuries & Medical Conditions" }, status: "active", failedAttempts: 0, otpActivated: true, otpVerified: true },
    { id: "PTF", gender: "f", name: { ar: "أ. ولاء", en: "Walaa" }, email: "ptf@ekc-demo.example", specialty: { ar: "علاج طبيعي — الاستشفاء العضلي والتأهيل", en: "Physiotherapy — Muscle Recovery & Rehab" }, status: "active", failedAttempts: 0, otpActivated: false, otpVerified: false }
  ];

  var TRACKS = [
    { id: "injuries", nameKey: "track_injuries", packages: [
      { id: "inj_assess", nameKey: "pkg_inj_assess", price: 250, sessions: 1 },
      { id: "inj_6", nameKey: "pkg_inj_6", price: 1350, sessions: 6 },
      { id: "inj_12", nameKey: "pkg_inj_12", price: 2400, sessions: 12 }
    ] },
    { id: "recovery", nameKey: "track_recovery", packages: [
      // Approved Muscle Recovery pricing (cash only): 550 SAR home visit + 50 SAR online follow-up
      { id: "rec_30", nameKey: "pkg_rec_30", price: 600, visits: 1, followups: 1, includesKey: "inc_rec_30" },
      { id: "rec_90", nameKey: "pkg_rec_90", price: 699, oldPrice: 1250, discount: 44, visits: 2, followups: 3, includesKey: "inc_rec_90", offer: true },
      { id: "rec_365", nameKey: "pkg_rec_365", price: 1899, oldPrice: 3600, discount: 47, visits: 6, followups: 6, includesKey: "inc_rec_365", offer: true }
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
      { id: "INS-3001", name: { ar: "فيصل الدوسري (تجريبي)", en: "Faisal Aldosari (mock)" }, mobile: "0500000006", patientGender: "M", district: "hittin", track: "injuries", insurer: { ar: "بوبا العربية", en: "Bupa Arabia" }, policy: "POL-000123", pkg: "ins_6", status: "pending", createdAt: Date.now() - 3600000 * 4 },
      { id: "INS-3002", name: { ar: "هند القحطاني (تجريبي)", en: "Hind Alqahtani (mock)" }, mobile: "0500000007", patientGender: "F", district: "qurtubah", track: "injuries", insurer: { ar: "التعاونية", en: "Tawuniya" }, policy: "POL-000456", pkg: "ins_12", status: "approved", createdAt: Date.now() - 3600000 * 3, decidedAt: Date.now() - 3600000 * 2 }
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
    // Keep stored package totals consistent with the current catalogue (home-visit counts)
    data.patients.forEach(function (p) {
      if (p.track !== "recovery") return;
      var pk = pkgOf(p.pkg);
      // Do not shrink a balance that already includes later credited packages.
      if (Array.isArray(p.packages) && p.packages.length > 1) return;
      if (pk && pk.visits && p.total > pk.visits) return;
      if (pk && pk.visits && p.total !== pk.visits && p.used <= pk.visits) p.total = pk.visits;
    });
    data.patients.forEach(function (p) {
      if (!normPG(p.patientGender)) p.patientGender = normPG(p.genderPref) || (p.genderPref === "f" ? "F" : p.genderPref === "m" ? "M" : "");
      if (!p.genderPref && p.patientGender) p.genderPref = toLowerG(p.patientGender);
    });
    (data.insurance || []).forEach(function (r) {
      r.track = "injuries";
      if (!r.patientGender) r.patientGender = "";
      if (r.insurer && typeof r.insurer === "string") r.insurer = { ar: r.insurer, en: r.insurer };
    });
    (data.bookings || []).forEach(function (b) {
      if (!normPG(b.patientGender)) { var p = data.patients.filter(function (x) { return x.id === b.patientId; })[0]; b.patientGender = p ? normPG(p.patientGender) : ""; }
    });
  }

  /* ---------- Patient File edit history (Round 3) ---------- */
  var LEAD = { ar: "د. علي اليامي", en: "Dr. Ali Alyami" };
  function actorNames(actor) {
    if (actor === "customer") return { ar: "العميل", en: "Customer" };
    if (actor === "admin") return { ar: "الدكتور الرئيسي والإدارة (د. علي اليامي)", en: "Lead Doctor & Admin (Dr. Ali Alyami)" };
    if (actor === "system") return { ar: "النظام", en: "System" };
    if (actor === "HEAD") return { ar: "رئيس القسم", en: "Head of Department" };
    var th = find(data.therapists, actor);
    if (th) return { ar: th.name.ar + " (" + th.id + ")", en: th.name.en + " (" + th.id + ")" };
    return { ar: String(actor), en: String(actor) };
  }
  function H(key, vars) {
    function f(lang) { var d = window.I18N && I18N.DICT && I18N.DICT[lang]; var x = (d && d[key]) || key; if (vars) Object.keys(vars).forEach(function (k) { x = x.split("{" + k + "}").join(String(vars[k])); }); return x; }
    return { ar: f("ar"), en: f("en") };
  }
  function pkgNames(id) { var k = pkgOf(id).nameKey; return H(k); }
  function hist(p, actor, key, vars, at) {
    if (!p) return;
    if (!Array.isArray(p.editHistory)) p.editHistory = [];
    var a = actorNames(actor), m = H(key, vars);
    var v = vars || {};
    var rec = v.id || v.rec || p.id;
    p.editHistory.push({ at: at || Date.now(), actor: actor, actorAr: a.ar, actorEn: a.en, key: key, vars: v, recordId: rec, patientId: p.id, actionAr: m.ar, actionEn: m.en });
    refreshHistory(p);
  }
  function refreshHistory(p) {
    (p.editHistory || []).forEach(function (e) {
      if (!e.key) return;
      var v = {}; Object.keys(e.vars || {}).forEach(function (k) { v[k] = e.vars[k]; });
      if (v.pkgId) { var pn = pkgNames(v.pkgId); v.pkg = pn.ar; }
      var m = H(e.key, v); e.actionAr = m.ar;
      if (v.pkgId) { v.pkg = pkgNames(v.pkgId).en; }
      if (e.varsEn) Object.keys(e.varsEn).forEach(function (k) { v[k] = e.varsEn[k]; });
      e.actionEn = H(e.key, v).en;
      var a = actorNames(e.actor); e.actorAr = a.ar; e.actorEn = a.en;
    });
  }
  function ensurePatientExtras(p) {
    if (!Array.isArray(p.supervisorNotes)) p.supervisorNotes = [];
    if (!Array.isArray(p.editHistory)) {
      p.editHistory = [];
      var base = p.pdplConsentAt || Date.now();
      hist(p, "system", "h_created", {}, base - 60000);
      if (p.pdplConsentAt) hist(p, "customer", "h_pdpl", {}, p.pdplConsentAt);
      if (p.pkg && p.track !== "online") hist(p, "customer", "h_package", { pkgId: p.pkg }, p.pdplConsentAt || base);
      (data.bookings || []).filter(function (b) { return b.patientId === p.id; }).forEach(function (b) {
        hist(p, b.fromBalance ? "customer" : "customer", "h_booked", { id: b.id, date: b.date, time: b.time }, b.createdAt || base + 1000);
        if (b.startedAt || b.status === "in_progress" || b.status === "completed") hist(p, b.therapistId, "h_started", { id: b.id }, b.startedAt || base + 2000);
        if (b.status === "completed") { hist(p, b.therapistId, "h_completed", { id: b.id }, b.completedAt || base + 3000); }
      });
      if (p.used > 0) hist(p, "system", "h_deducted_n", { u: p.used, n: Math.max(0, p.total - p.used) }, base + 4000);
    }
    p.editHistory.sort(function (a, b) { return a.at - b.at; });
    refreshHistory(p);
  }
  function ensureExtras() {
    (data.bookings || []).forEach(function (b) {
      if (b.note && !b.note.intervention) { b.note.intervention = b.note.text; }
      if (b.status === "in_progress" && !b.startedAt) b.startedAt = Date.now() - 1800000;
    });
    (data.patients || []).forEach(ensurePatientExtras);
    (data.therapists || []).forEach(function (t) {
      if (typeof t.failedAttempts !== "number") t.failedAttempts = 0;
      if (typeof t.otpVerified !== "boolean") t.otpVerified = !!t.otpActivated;
      t.otpActivated = t.otpVerified;
    });
    (data.bookings || []).forEach(function (b) {
      if (b.note && !b.note.intervention) { b.note.intervention = b.note.text; }
      if (b.status === "in_progress" && !b.startedAt) b.startedAt = Date.now() - 1800000;
    });
  }

  var data;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) { data = JSON.parse(raw); migrate(); ensureExtras(); return; } } catch (e) {}
    data = seed(); ensureExtras(); save();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  function reset() { data = seed(); ensureExtras(); save(); }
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
  function normLocation(loc) {
    if (!loc || loc.lat == null || loc.lng == null) return null;
    var lat = Number(loc.lat), lng = Number(loc.lng);
    if (!isFinite(lat) || !isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
    return { lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6, note: String(loc.note || "").trim() };
  }
  function therapistLoad(tid) {
    return data.bookings.filter(function (b) { return b.therapistId === tid && b.status !== "cancelled" && b.status !== "rejected"; }).length;
  }
  // Continuity first: the patient's current assigned active same-gender therapist if free at this slot.
  // Otherwise the least-loaded free active therapist of that gender.
  function pickHomeTherapist(gender, date, time, patientId) {
    var free = data.therapists.filter(function (th) { return th.gender === gender && th.status === "active" && !isTaken(th.id, date, time); });
    if (!free.length) return null;
    if (patientId) {
      var cur = assignedTherapist(patientId);
      if (cur && cur.status === "active" && cur.gender === gender && free.some(function (th) { return th.id === cur.id; })) return cur.id;
    }
    free.sort(function (a, b) { var d = therapistLoad(a.id) - therapistLoad(b.id); return d || (a.id < b.id ? -1 : 1); });
    return free[0].id;
  }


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

  function categoryOf(action) {
    action = String(action || "");
    if (action.indexOf("insurance") >= 0) return "insurance";
    if (action.indexOf("therapist") >= 0) return "therapists";
    if (action.indexOf("session") >= 0 || action.indexOf("supervisor") >= 0 || action.indexOf("note") >= 0) return "sessions";
    if (action.indexOf("booking") >= 0 || action.indexOf("booked") >= 0 || action.indexOf("cancel") >= 0) return "bookings";
    return "system";
  }
  function log(actor, action, ref, detail) {
    var e = { ts: Date.now(), actor: actor, action: action, ref: ref || "", category: categoryOf(action) };
    if (detail) e.detail = detail;
    data.audit.unshift(e);
  }
  function touch(o) { if (o) o.updatedAt = Date.now(); }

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
    // Data integrity: an existing mobile identity keeps its recorded gender; a conflicting selection is rejected, never overwritten.
    var existing0 = data.patients.filter(function (x) { return x.mobile === normMobile(o.mobile); })[0];
    if (existing0) { var epg0 = normPG(existing0.patientGender) || normPG(existing0.genderPref); if (epg0 && epg0 !== pg) return { ok: false, error: "gender_conflict" }; }
    var r = resolveSlot(online ? "online" : "home", g, o.date, o.time);
    if (r.error) return { ok: false, error: r.error };
    // Safety: never assign a home therapist of the opposite gender
    if (!online) { var th = find(data.therapists, r.therapistId); if (!th || th.gender !== g) return { ok: false, error: "taken" }; }
    var channel = o.channel === "insurance" ? "insurance" : "cash";
    var mob = normMobile(o.mobile);
    var p = data.patients.filter(function (x) { return x.mobile === mob; })[0];
    var pk = pkgOf(o.pkg);
    var now = Date.now();
    var credited = 0;
    if (!p) {
      p = { id: "P-" + (++data.seq), name: { ar: o.name, en: o.name }, mobile: mob, track: online ? "online" : o.track, pkg: online ? "online" : o.pkg,
        total: online ? 1 : (pk.sessions || pk.visits || 1), used: 0, channel: channel,
        patientGender: pg, genderPref: g, district: online ? "" : (o.district || ""), createdAt: now, updatedAt: now, packages: [] };
      if (!online) p.packages.push({ pkg: o.pkg, sessions: pk.sessions || pk.visits || 1, channel: channel, at: now });
      data.patients.push(p);
    } else {
      if (!normPG(p.patientGender)) { p.patientGender = pg; p.genderPref = g; }
      if (!online && o.district) p.district = o.district;
      if (!online) {
        // Returning customer buying a new package: credit its sessions to the balance (never drop the new package).
        credited = pk.sessions || pk.visits || 1;
        p.total = (p.total || 0) + credited;
        p.track = o.track; p.pkg = o.pkg;
        if (!Array.isArray(p.packages)) p.packages = [];
        p.packages.push({ pkg: o.pkg, sessions: credited, channel: channel, at: now });
      }
      touch(p);
    }
    if (o.pdpl !== false) p.pdplConsentAt = now;
    if (!online) {
      var picked = pickHomeTherapist(g, o.date, o.time, p.id);
      if (!picked) return { ok: false, error: "taken" };
      r.therapistId = picked;
    }
    var loc = online ? null : normLocation(o.location);
    if (loc) p.location = loc;
    var b = { id: "B-" + (++data.seq), patientId: p.id, patientGender: normPG(p.patientGender) || pg, therapistId: r.therapistId, date: o.date, time: o.time,
      mode: online ? "online" : "home", channel: channel, status: "scheduled", customerNote: o.note || "", createdAt: now, updatedAt: now, bookedBy: "customer",
      sessionNo: online ? null : 1 };
    if (loc) b.location = loc;
    else if (!online && p.location) b.location = p.location;
    // Online consultation chosen as Insurance: booked directly by the client (confirmed), not a pending home-visit approval request
    if (online && channel === "insurance") b.insuranceStatus = "approved";
    data.bookings.push(b);
    if (!Array.isArray(p.editHistory)) { p.editHistory = []; hist(p, "system", "h_created", {}, now - 1000); }
    if (o.pdpl !== false) hist(p, "customer", "h_pdpl", {});
    if (!online && credited) hist(p, "customer", "h_package_credited", { pkgId: o.pkg, n: credited, total: p.total }, now);
    else if (!online) hist(p, "customer", "h_package", { pkgId: p.pkg }, now);
    hist(p, "customer", "h_booked", { id: b.id, date: b.date, time: b.time });
    log("customer", online ? "a_online_booked" : "a_booking_created", b.id, credited ? ("package " + o.pkg + " credited +" + credited) : "");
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
  // o: {patientId, mode: "home"|"online", date, time, pdpl, actor: "customer"|"admin"|therapistId, therapistId}
  // therapistId (optional): book into that specific therapist's schedule (therapist/admin booking); must be active and same gender.
  function bookNext(o) {
    reload();
    var p = find(data.patients, o.patientId);
    if (!p) return { ok: false, error: "patient" };
    var mode = o.mode === "online" ? "online" : "home";
    if (mode === "home" && balance(p.id).bookable <= 0) return { ok: false, error: "balance" };
    var pg = normPG(p.patientGender) || normPG(p.genderPref) || "M";
    var gender = toLowerG(pg);
    var r;
    if (mode === "home" && o.therapistId) {
      var thx = find(data.therapists, o.therapistId);
      if (!thx || thx.status !== "active") return { ok: false, error: "therapist" };
      if (thx.gender !== gender) return { ok: false, error: "gender_mismatch" };
      if (!validDate(o.date)) return { ok: false, error: "date" };
      if (homeSlots().indexOf(o.time) < 0) return { ok: false, error: "slot" };
      if (isTaken(thx.id, o.date, o.time)) return { ok: false, error: "taken" };
      r = { therapistId: thx.id };
    } else {
      r = resolveSlot(mode, gender, o.date, o.time);
      if (!r.error && mode === "home") {
        var pickedN = pickHomeTherapist(gender, o.date, o.time, p.id);
        if (!pickedN) return { ok: false, error: "taken" };
        r.therapistId = pickedN;
        var th0 = find(data.therapists, r.therapistId); if (!th0 || th0.gender !== gender) return { ok: false, error: "taken" };
      }
      if (r.error) return { ok: false, error: r.error };
    }
    // balance()/resolveSlot() re-read storage, so re-bind the live patient object before writing
    p = find(data.patients, o.patientId);
    if (o.pdpl) p.pdplConsentAt = Date.now();
    var b = { id: "B-" + (++data.seq), patientId: p.id, patientGender: pg, therapistId: r.therapistId, date: o.date, time: o.time, mode: mode,
      channel: mode === "online" ? (p.channel || "cash") : (p.channel === "insurance" ? "insurance" : "cash"),
      status: "scheduled", createdAt: Date.now(), fromBalance: true };
    if (b.channel === "insurance") b.insuranceStatus = "approved";
    var actor = o.actor || "customer";
    b.bookedBy = actor;
    if (mode !== "online" && p.location) b.location = p.location;
    data.bookings.push(b);
    if (!Array.isArray(p.editHistory)) p.editHistory = [];
    hist(p, actor, actor === "customer" ? "h_booked" : "h_booked_by", { id: b.id, date: b.date, time: b.time });
    log(actor, mode === "online" ? "a_online_booked" : (actor === "customer" ? "a_next_session_booked" : "a_next_session_booked_staff"), b.id);
    save();
    return { ok: true, booking: b, patient: p };
  }

  function setBookingStatus(id, status, extra) {
    if (status === "in_progress") return startSession(id);
    if (status === "completed") return completeSession(id, extra && extra.note);
    reload();
    var b = find(data.bookings, id); if (!b) return;
    b.status = status;
    if (extra) Object.keys(extra).forEach(function (k) { b[k] = extra[k]; });
    save();
  }
  // Step 1 — Start Session
  function startSession(id, actor) {
    reload();
    var b = find(data.bookings, id); if (!b) return { ok: false, error: "booking" };
    if (b.status !== "scheduled") return { ok: false, error: "state" };
    b.status = "in_progress"; b.startedAt = Date.now();
    var p = find(data.patients, b.patientId);
    hist(p, actor || b.therapistId, "h_started", { id: b.id }, b.startedAt);
    log(actor || b.therapistId, "a_session_started", id);
    save();
    return { ok: true, booking: b };
  }
  // Step 2 — save Progress Note draft (optional, while in progress)
  function saveNoteDraft(id, note) {
    reload();
    var b = find(data.bookings, id); if (!b || b.status !== "in_progress") return { ok: false };
    b.noteDraft = { pain: note && note.pain != null ? note.pain : null, intervention: (note && note.intervention) || "", recommendation: (note && note.recommendation) || "", updatedAt: Date.now() };
    save(); return { ok: true };
  }
  // Step 3 — Complete Session + save Progress Note + deduct 1 from balance (floored at 0)
  function completeSession(id, note, actor) {
    reload();
    var b = find(data.bookings, id); if (!b) return { ok: false, error: "booking" };
    if (b.status === "completed") return { ok: false, error: "done" };
    if (b.mode !== "online" && b.status !== "in_progress") return { ok: false, error: "state" };
    var th = find(data.therapists, b.therapistId);
    b.status = "completed"; b.completedAt = Date.now();
    if (!b.startedAt) b.startedAt = b.completedAt;
    if (note) {
      var iv = note.intervention || note.text || { ar: "", en: "" };
      b.note = { pain: note.pain, intervention: iv, recommendation: note.recommendation || { ar: "", en: "" }, text: iv,
        therapistId: b.therapistId, therapistName: th ? th.name : (b.therapistId === "HEAD" ? { ar: "رئيس القسم", en: "Head of Department" } : { ar: b.therapistId, en: b.therapistId }), at: b.completedAt };
    }
    delete b.noteDraft;
    var p = find(data.patients, b.patientId);
    hist(p, actor || b.therapistId, "h_completed", { id: b.id }, b.completedAt);
    if (p && b.mode !== "online") {
      if (p.used < p.total) p.used++;
      p.used = Math.min(p.used, p.total);
      hist(p, actor || b.therapistId, "h_deducted", { n: Math.max(0, p.total - p.used) }, b.completedAt + 1);
    }
    log(actor || b.therapistId, "a_session_completed", id);
    save();
    return { ok: true, booking: b, patient: p };
  }
  function noteText(n, field) {
    if (!n) return "";
    var v = field === "intervention" ? (n.intervention || n.text) : n[field];
    if (!v) return "";
    return typeof v === "string" ? v : (v.ar || v.en || "");
  }
  // Edit a saved (completed) Progress Note. Allowed: the assigned therapist of that session, or the Lead Doctor/Admin.
  // The previous version is kept in note.versions (never deleted) and the change is written to editHistory + audit.
  function editProgressNote(bookingId, note, actor) {
    reload();
    var b = find(data.bookings, bookingId);
    if (!b || !b.note || b.status !== "completed") return { ok: false, error: "state" };
    if (actor !== "admin" && actor !== b.therapistId) return { ok: false, error: "forbidden" };
    var pain = note && note.pain != null && note.pain !== "" ? Number(note.pain) : null;
    var iv = String((note && note.intervention) || "").trim();
    var rc = String((note && note.recommendation) || "").trim();
    if (pain === null || isNaN(pain) || pain < 0 || pain > 10 || !iv) return { ok: false, error: "note" };
    var prev = { pain: b.note.pain, intervention: noteText(b.note, "intervention"), recommendation: noteText(b.note, "recommendation") };
    var next = { pain: pain, intervention: iv, recommendation: rc };
    if (prev.pain === next.pain && prev.intervention === next.intervention && prev.recommendation === next.recommendation) return { ok: false, error: "unchanged" };
    var now = Date.now();
    if (!Array.isArray(b.note.versions)) b.note.versions = [];
    b.note.versions.push({ at: now, by: actor, prev: prev });
    b.note.pain = pain;
    b.note.intervention = { ar: iv, en: iv }; b.note.text = b.note.intervention;
    b.note.recommendation = { ar: rc, en: rc };
    b.note.updatedAt = now; b.note.editedBy = actor;
    touch(b);
    var p = find(data.patients, b.patientId);
    var vars = { id: b.id, pp: prev.pain, np: next.pain, pi: prev.intervention || "—", ni: next.intervention || "—", pr: prev.recommendation || "—", nr: next.recommendation || "—" };
    hist(p, actor, "h_note_edited", vars, now);
    touch(p);
    log(actor, "a_note_edited", b.id, "pain " + prev.pain + " -> " + next.pain);
    save();
    return { ok: true, booking: b, prev: prev, next: next };
  }

  // Soft cancel (no hard delete): scheduled booking -> cancelled; slot released; reserved session returns to bookable balance.
  function cancelBooking(id, actor, reason) {
    reload();
    var b = find(data.bookings, id);
    if (!b) return { ok: false, error: "booking" };
    if (b.status !== "scheduled") return { ok: false, error: "state" };
    var now = Date.now();
    b.status = "cancelled"; b.cancelledAt = now; b.cancelledBy = actor || "admin"; b.cancelReason = String(reason || "").trim();
    touch(b);
    var p = find(data.patients, b.patientId);
    var restored = b.mode !== "online";
    hist(p, b.cancelledBy, restored ? "h_cancelled" : "h_cancelled_online", { id: b.id, date: b.date, time: b.time, reason: b.cancelReason || "—" }, now);
    touch(p);
    log(b.cancelledBy, "a_booking_cancelled", b.id + (b.cancelReason ? " — " + b.cancelReason : ""));
    save();
    return { ok: true, booking: b, restored: restored, balance: p ? balance(p.id) : null };
  }

  // Therapist assigned to a patient: therapist of the latest non-cancelled home booking, else first active therapist of the patient's gender.
  function assignedTherapist(pid) {
    var p = find(data.patients, pid); if (!p || p.track === "online") return null;
    var list = patientBookings(pid).filter(function (b) { return b.mode !== "online" && b.therapistId !== "HEAD" && b.status !== "cancelled"; });
    var pick = null;
    list.forEach(function (b) { if (!pick || (b.createdAt || 0) >= (pick.createdAt || 0)) pick = b; });
    if (!pick && list.length) pick = list[list.length - 1];
    if (pick) { var th = find(data.therapists, pick.therapistId); if (th) return th; }
    var g = toLowerG(normPG(p.patientGender) || normPG(p.genderPref) || "M");
    return data.therapists.filter(function (x) { return x.gender === g && x.status === "active"; })[0] || data.therapists.filter(function (x) { return x.gender === g; })[0] || null;
  }

  function addSupervisorNote(pid, text) {
    reload();
    var p = find(data.patients, pid); if (!p || !String(text || "").trim()) return { ok: false };
    if (!Array.isArray(p.supervisorNotes)) p.supervisorNotes = [];
    var n = { at: Date.now(), by: LEAD, text: { ar: String(text).trim(), en: String(text).trim() } };
    p.supervisorNotes.push(n);
    hist(p, "admin", "h_supervisor", {}, n.at);
    log("admin", "a_supervisor_note", pid);
    save();
    return { ok: true, note: n };
  }
  // Patients assigned to a therapist = patients having at least one booking with that therapist
  function therapistPatients(tid) {
    reload();
    var ids = {};
    data.bookings.forEach(function (b) { if (b.therapistId === tid && b.status !== "cancelled") ids[b.patientId] = true; });
    return data.patients.filter(function (p) { return ids[p.id]; });
  }
  function isAssigned(tid, pid) { return data.bookings.some(function (b) { return b.therapistId === tid && b.patientId === pid && b.status !== "cancelled"; }); }

  /* ---------- Therapist login (Round 3): first-time OTP -> email + password ---------- */
  var DEMO_OTP = "1234", DEMO_PASSWORD = "demo", MAX_ATTEMPTS = 5;
  function verifyOtp(id, code) {
    reload();
    var th = find(data.therapists, id); if (!th) return { ok: false, error: "therapist" };
    if (th.status === "suspended" || th.status === "locked") return { ok: false, error: th.status };
    if (String(code || "").trim() !== DEMO_OTP) return { ok: false, error: "otp" };
    th.otpVerified = true; th.otpActivated = true;
    log(id, "a_therapist_activated", id); save();
    return { ok: true };
  }
  function loginTherapist(id, email, password) {
    reload();
    var th = find(data.therapists, id); if (!th) return { ok: false, error: "therapist" };
    if (th.status === "suspended" || th.status === "locked") return { ok: false, error: th.status };
    if (!th.otpVerified) return { ok: false, error: "otp_first" };
    if (String(email || "").trim().toLowerCase() !== String(th.email).toLowerCase() || String(password || "") !== DEMO_PASSWORD) {
      th.failedAttempts = (th.failedAttempts || 0) + 1;
      if (th.failedAttempts >= MAX_ATTEMPTS) {
        th.status = "locked"; th.failedAttempts = 0;
        log(id, "a_therapist_autolocked", id); save();
        return { ok: false, error: "locked" };
      }
      log(id, "a_therapist_login_failed", id); save();
      return { ok: false, error: "credentials", left: MAX_ATTEMPTS - th.failedAttempts };
    }
    th.failedAttempts = 0;
    log(id, "a_therapist_login", id); save();
    return { ok: true };
  }
  function resetTherapistOtp(id) {
    reload();
    var th = find(data.therapists, id); if (!th) return;
    th.otpVerified = false; th.otpActivated = false;
    log("admin", "a_therapist_otp_reset", id); save();
  }

  function setInsurance(id, status) {
    reload();
    var r = find(data.insurance, id); if (!r) return;
    r.status = status; log("admin", status === "approved" ? "a_insurance_approved" : "a_insurance_rejected", id); save();
  }
  // status: "active" | "suspended" | "locked"
  function setTherapistStatus(id, status) {
    reload();
    var t = find(data.therapists, id); if (!t) return { ok: false };
    var prev = t.status;
    t.status = status;
    if (status === "active") t.failedAttempts = 0;
    var act = status === "suspended" ? "a_therapist_suspended" : status === "locked" ? "a_therapist_locked" : (prev === "locked" ? "a_therapist_unlocked" : "a_therapist_reactivated");
    log("admin", act, id); save();
    return { ok: true };
  }
  // o: {nameAr, nameEn, email, gender: "m"|"f" (or "PTM"|"PTF"), specialty}
  function addTherapist(o) {
    reload();
    var email = String(o.email || "").trim().toLowerCase();
    if (email && data.therapists.some(function (t) { return String(t.email).toLowerCase() === email; })) return { ok: false, error: "email" };
    var g = String(o.gender || "").toLowerCase();
    g = g === "ptf" ? "f" : g === "ptm" ? "m" : g;
    if (g !== "m" && g !== "f") return { ok: false, error: "gender" };
    var id = (g === "f" ? "PTF" : "PTM") + "-" + (++data.seq);
    var sp = o.specialty || "";
    data.therapists.push({ id: id, gender: g, name: { ar: o.nameAr, en: o.nameEn || o.nameAr }, email: email || (id.toLowerCase() + "@ekc-demo.example"),
      specialty: { ar: sp, en: sp }, status: "active", otpActivated: false, otpVerified: false, failedAttempts: 0, createdAt: Date.now() });
    log("admin", "a_therapist_added", id); save(); return { ok: true, id: id };
  }

  /* ---------- Round 4: Insurance Desk (Injuries, Surgeries & Medical Conditions track only) ---------- */
  var INSURERS = {
    bupa: { ar: "بوبا العربية", en: "Bupa Arabia" },
    tawuniya: { ar: "التعاونية", en: "Tawuniya" },
    medgulf: { ar: "ميدغلف", en: "MedGulf" }
  };
  // o: {name, patientGender: "M"|"F", mobile, district, insurer: key, policy, pkg}
  // A new request is "pending": it is NOT a booking and never locks any slot.
  function addInsuranceRequest(o) {
    reload();
    var pg = normPG(o.patientGender);
    if (!pg) return { ok: false, error: "gender" };
    var existingP = data.patients.filter(function (x) { return x.mobile === normMobile(o.mobile); })[0];
    if (existingP) { var epg = normPG(existingP.patientGender) || normPG(existingP.genderPref); if (epg && epg !== pg) return { ok: false, error: "gender_conflict" }; }
    var name = String(o.name || "").trim();
    var mob = normMobile(o.mobile);
    if (!name || !/^05\d{8}$/.test(mob)) return { ok: false, error: "form" };
    if (!find(INSURANCE_PACKAGES, o.pkg)) return { ok: false, error: "pkg" };
    var ins = INSURERS[o.insurer] || (o.insurer ? { ar: String(o.insurer), en: String(o.insurer) } : INSURERS.bupa);
    var locIns = normLocation(o.location);
    var r = { id: "INS-" + (++data.seq), name: { ar: name, en: name }, mobile: mob, patientGender: pg, district: o.district || "",
      track: "injuries", insurer: ins, policy: String(o.policy || "").trim() || ("POL-" + data.seq), pkg: o.pkg, status: "pending", createdAt: Date.now(),
      source: o.actor === "customer" ? "customer" : "admin", pdplConsentAt: o.pdpl ? Date.now() : null, note: String(o.note || "").trim() };
    if (locIns) r.location = locIns;
    data.insurance.unshift(r);
    log(o.actor === "customer" ? "customer" : "admin", "a_insurance_created", r.id); save();
    return { ok: true, request: r };
  }
  function rejectInsurance(id) {
    reload();
    var r = find(data.insurance, id); if (!r || r.status !== "pending") return { ok: false, error: "state" };
    r.status = "rejected"; r.decidedAt = Date.now();
    log("admin", "a_insurance_rejected", id); save();
    return { ok: true };
  }
  // Approve & Schedule: o {therapistId, date, time}. The slot is locked only now.
  function approveInsurance(id, o) {
    reload();
    var r = find(data.insurance, id); if (!r || r.status !== "pending") return { ok: false, error: "state" };
    var pg = normPG(r.patientGender); if (!pg) return { ok: false, error: "gender" };
    var g = toLowerG(pg);
    var th = find(data.therapists, o.therapistId);
    if (!th || th.status !== "active") return { ok: false, error: "therapist" };
    if (th.gender !== g) return { ok: false, error: "gender_mismatch" };
    if (!validDate(o.date)) return { ok: false, error: "date" };
    if (homeSlots().indexOf(o.time) < 0) return { ok: false, error: "slot" };
    if (isTaken(th.id, o.date, o.time)) return { ok: false, error: "taken" };
    var pk = pkgOf(r.pkg);
    var p = data.patients.filter(function (x) { return x.mobile === r.mobile; })[0];
    var created = false;
    if (!p) {
      p = { id: "P-" + (++data.seq), name: { ar: r.name.ar, en: r.name.en }, mobile: r.mobile, track: "injuries", pkg: r.pkg,
        total: pk.sessions || 1, used: 0, channel: "insurance", patientGender: pg, genderPref: g, district: r.district || "", editHistory: [] };
      data.patients.push(p); created = true;
      hist(p, "system", "h_created", {});
    } else {
      var exPG = normPG(p.patientGender) || normPG(p.genderPref);
      if (exPG && exPG !== pg) return { ok: false, error: "gender_conflict" };
      if (!exPG) { p.patientGender = pg; p.genderPref = g; }
      p.channel = "insurance"; p.track = "injuries"; p.pkg = r.pkg;
      // credit the approved insurance package on top of any unused sessions
      p.total = (p.total || 0) + (pk.sessions || 1);
      touch(p);
      if (r.district) p.district = r.district;
      if (!Array.isArray(p.editHistory)) p.editHistory = [];
    }
    p.insurer = r.insurer; p.policy = r.policy;
    if (r.location) p.location = r.location;
    hist(p, "admin", "h_package", { pkgId: r.pkg });
    var b = { id: "B-" + (++data.seq), patientId: p.id, patientGender: pg, therapistId: th.id, date: o.date, time: o.time, mode: "home",
      channel: "insurance", insuranceStatus: "approved", insuranceId: r.id, status: "scheduled", createdAt: Date.now(), bookedBy: "admin", sessionNo: 1 };
    if (r.location) b.location = r.location;
    else if (p.location) b.location = p.location;
    data.bookings.push(b);
    hist(p, "admin", "h_ins_approved", { id: b.id, date: b.date, time: b.time });
    r.status = "approved"; r.decidedAt = Date.now(); r.bookingId = b.id; r.patientId = p.id;
    log("admin", "a_insurance_approved", r.id + " / " + b.id);
    save();
    return { ok: true, booking: b, patient: p, created: created };
  }

  /* ---------- Round 4: Admin session distribution / reassignment ---------- */
  function reassignBooking(bookingId, newTid) {
    reload();
    var b = find(data.bookings, bookingId); if (!b) return { ok: false, error: "booking" };
    if (b.mode !== "home" || b.status !== "scheduled") return { ok: false, error: "state" };
    if (b.therapistId === newTid) return { ok: false, error: "same" };
    var p = find(data.patients, b.patientId);
    var pg = normPG(b.patientGender) || (p ? normPG(p.patientGender) : "") || "M";
    var g = toLowerG(pg);
    var th = find(data.therapists, newTid);
    if (!th || th.status !== "active") return { ok: false, error: "therapist" };
    if (th.gender !== g) return { ok: false, error: "gender_mismatch" };
    var other = slotBooking(newTid, b.date, b.time);
    if (other && other.id !== b.id) return { ok: false, error: "taken" };
    var from = b.therapistId, fromTh = find(data.therapists, from);
    b.therapistId = newTid; b.reassignedAt = Date.now();
    if (!Array.isArray(b.reassignLog)) b.reassignLog = [];
    b.reassignLog.push({ at: b.reassignedAt, from: from, to: newTid });
    hist(p, "admin", "h_reassigned", { id: b.id, date: b.date, time: b.time, from: fromTh ? fromTh.name.ar + " (" + from + ")" : from, to: th.name.ar + " (" + newTid + ")" }, b.reassignedAt);
    var lastH = p && p.editHistory[p.editHistory.length - 1];
    if (lastH && lastH.key === "h_reassigned") { lastH.varsEn = { from: fromTh ? fromTh.name.en + " (" + from + ")" : from, to: th.name.en + " (" + newTid + ")" }; refreshHistory(p); }
    log("admin", "a_session_reassigned", b.id + ": " + from + " → " + newTid);
    save();
    return { ok: true, booking: b, from: from };
  }

  window.Store = {
    KEY: KEY,
    get data() { return data; },
    tracks: TRACKS, insurancePackages: INSURANCE_PACKAGES, districts: DISTRICTS, normLocation: normLocation, headDays: HEAD_DAYS,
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
    setBookingStatus: setBookingStatus, startSession: startSession, completeSession: completeSession, saveNoteDraft: saveNoteDraft,
    addSupervisorNote: addSupervisorNote, editProgressNote: editProgressNote, cancelBooking: cancelBooking, assignedTherapist: assignedTherapist, therapistPatients: therapistPatients, isAssigned: isAssigned,
    verifyOtp: verifyOtp, loginTherapist: loginTherapist, resetTherapistOtp: resetTherapistOtp, setInsurance: setInsurance, setTherapistStatus: setTherapistStatus, addTherapist: addTherapist,
    insurers: INSURERS, maxAttempts: MAX_ATTEMPTS, categoryOf: categoryOf,
    addInsuranceRequest: addInsuranceRequest, rejectInsurance: rejectInsurance, approveInsurance: approveInsurance, reassignBooking: reassignBooking,
    save: save, reset: reset, reload: reload
  };
})();
