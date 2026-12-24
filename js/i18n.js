/* Well EKC Demo — i18n (Arabic MSA default RTL + English LTR) */
(function () {
  "use strict";
  var LANG_KEY = "well_ekc_lang";

  var DICT = {
    ar: {
      brand_ekc: "EKC",
      portal_customer: "العميل", portal_therapist: "المعالج", portal_admin: "الإدارة",
      title_customer: "العميل", title_therapist: "المعالج والمعالجة", title_admin: "الدكتور الرئيسي والإدارة",
      sk_ready: "الهيكل الأساسي جاهز — الخطوة التالية",
      sk_desc: "تم تجهيز الهوية البصرية ونظام اللغة (عربي / English) والتنقل بين البوابات. ستُضاف تفاصيل هذه البوابة في الخطوة التالية.",
      sk_identity: "الهوية البصرية", sk_lang: "اللغة", sk_nav: "البوابات",
      badge_customer: "بوابة العميل", badge_therapist: "بوابة المعالج والمعالجة", badge_admin: "بوابة الدكتور الرئيسي والإدارة",
      demo_banner: "نسخة تجريبية (Demo) — جميع البيانات المعروضة وهمية بالكامل.",
      footer: "Well — Empathic Kinetic Care | نسخة تجريبية ببيانات وهمية",
      sar: "ريال",
      // tracks & packages
      track_injuries: "إصابات وعمليات وحالات مرضية",
      track_recovery: "الاستشفاء العضلي",
      track_online: "استشارة أونلاين",
      pkg_inj_assess: "جلسة تقييم", pkg_inj_6: "باقة 6 جلسات", pkg_inj_12: "باقة 12 جلسة",
      pkg_rec_30: "باقة 30 يوماً", pkg_rec_90: "باقة 90 يوماً", pkg_rec_365: "باقة 12 شهراً",
      pkg_ins_assess: "جلسة تقييم (تأمين)", pkg_ins_6: "باقة 6 جلسات (تأمين)", pkg_ins_12: "باقة 12 جلسة (تأمين)",
      pkg_online: "استشارة أونلاين — 20 دقيقة",
      sessions_n: "{n} جلسة", visits_n: "{n} زيارة منزلية",
      limited_offer: "عرض لفترة محدودة",
      // channels / modes
      ch_cash: "نقدي", ch_insurance: "تأمين",
      mode_home: "زيارة منزلية", mode_online: "استشارة أونلاين مع رئيس القسم",
      mode_home_desc: "زيارة منزلية فقط داخل أحياء الرياض",
      mode_online_desc: "أونلاين فقط — الاثنين والأربعاء — 20 دقيقة",
      // statuses
      st_scheduled: "مجدول", st_in_progress: "قيد التنفيذ", st_completed: "مكتمل", st_cancelled: "ملغى",
      ins_pending: "بانتظار موافقة التأمين", ins_approved: "معتمد ومجدول", ins_rejected: "مرفوض",
      th_active: "نشط", th_suspended: "معلّق", th_locked: "مقفل",
      // districts
      d_olaya: "العليا", d_narjis: "النرجس", d_yasmin: "الياسمين", d_malqa: "الملقا", d_hittin: "حطين", d_qurtubah: "قرطبة", d_online: "أونلاين",
      gender_m: "أخصائي ذكر (PTM)", gender_f: "أخصائية أنثى (PTF)",
      male: "ذكر", female: "أنثى",
      // days
      day_0: "الأحد", day_1: "الاثنين", day_2: "الثلاثاء", day_3: "الأربعاء", day_4: "الخميس", day_5: "الجمعة", day_6: "السبت",

      // customer
      hero_title: "احجز جلستك في 4 خطوات",
      hero_sub: "علاج طبيعي واستشفاء عضلي في منزلك، أو استشارة أونلاين مع رئيس قسم العلاج الطبيعي.",
      step1: "اختيار المسار", step2: "نوع الموعد", step3: "اختيار الوقت", step4: "البيانات والتأكيد",
      s1_title: "اختر المسار والباقة",
      s2_title: "نوع الموعد والتفضيلات",
      s3_title: "الجدول الموحد — اختر الوقت",
      s4_title: "بيانات سريعة وموافقة الخصوصية",
      lbl_gender: "جنس الأخصائي", lbl_district: "الحي (الرياض)", lbl_date: "التاريخ",
      choose_district: "اختر الحي",
      online_days_hint: "المواعيد المتاحة أيام الاثنين والأربعاء فقط، وتم ضبط التاريخ تلقائياً على أقرب يوم متاح.",
      head_label: "رئيس قسم العلاج الطبيعي",
      slots_home_hint: "الخانات بالساعة من 09:00 إلى 21:00 (عدا 12:00). الخانة المحجوزة مقفلة على جميع القنوات.",
      slots_online_hint: "12 خانة مدة كل منها 20 دقيقة: 14:00 - 16:00 و 20:00 - 22:00.",
      available: "متاح", booked: "محجوز", selected: "محدد",
      no_slots: "لا توجد خانات متاحة في هذا اليوم، يرجى اختيار تاريخ آخر.",
      no_therapist: "لا يوجد أخصائي متاح من الجنس المختار حالياً.",
      pick_slot_first: "يرجى اختيار الوقت أولاً.",
      lbl_name: "اسم العميل", lbl_mobile: "رقم الجوال", lbl_note: "ملاحظة قصيرة (اختياري)",
      ph_name: "الاسم الكامل", ph_mobile: "05XXXXXXXX",
      pdpl: "أوافق على سياسة الخصوصية وحماية البيانات الشخصية (PDPL)",
      confirm_booking: "تأكيد الحجز",
      err_name: "يرجى إدخال الاسم.", err_mobile: "يرجى إدخال رقم جوال صحيح يبدأ بـ 05 ويتكون من 10 أرقام.",
      err_pdpl: "يجب الموافقة على سياسة الخصوصية (PDPL) للمتابعة.",
      err_district: "يرجى اختيار الحي.",
      err_taken: "عذراً، حُجزت هذه الخانة للتو. يرجى اختيار وقت آخر.",
      err_balance: "لا يوجد رصيد متبقٍ في هذه الباقة.",
      confirmed_title: "تم تأكيد حجزك",
      confirmed_sub: "تم قفل الموعد في الجدول الموحد فوراً.",
      booking_id: "رقم الحجز", package: "الباقة", track: "المسار", mode: "نوع الموعد",
      datetime: "التاريخ والوقت", therapist: "الأخصائي", district: "الحي", channel: "القناة",
      my_balance: "المواعيد",
      remaining: "المتبقي", of_total: "من أصل {n}",
      book_next: "حجز الجلسة التالية",
      balance_empty: "تم استخدام جميع جلسات الباقة.",
      balance_hint: "احجز جلستك التالية بضغطة واحدة دون إعادة إدخال بياناتك.",
      returning_lookup: "عميل سابق؟ اعرض رصيد باقتك",
      lookup_btn: "عرض الرصيد",
      lookup_none: "لا يوجد ملف مرتبط بهذا الرقم.",
      new_booking: "حجز جديد",
      next_booked: "تم حجز الجلسة التالية بنجاح.",
      session_x_of_y: "الجلسة {x} من {y}",
      online_no_balance: "الاستشارة الأونلاين لا تُخصم من رصيد الباقة.",
      summary: "ملخص الحجز",

      // therapist
      th_pick_title: "اختر المعالج",
      th_pick_sub: "اختر حساب المعالج أو المعالجة للدخول إلى مساحة العمل اليومية.",
      th_login_title: "تسجيل الدخول",
      otp_first_title: "تفعيل الحساب لأول مرة (OTP)",
      otp_hint: "رمز التحقق التجريبي: 1234",
      lbl_otp: "رمز التحقق (OTP)", btn_activate: "تفعيل",
      otp_wrong: "رمز التحقق غير صحيح.",
      otp_done: "تم تفعيل الحساب. سجّل الدخول بالبريد وكلمة المرور.",
      lbl_email: "البريد الإلكتروني", lbl_password: "كلمة المرور",
      pw_hint: "كلمة المرور التجريبية: demo",
      btn_login: "دخول", quick_login: "دخول تجريبي سريع",
      bad_credentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      need_otp_first: "يجب تفعيل الحساب برمز OTP أولاً.",
      suspended_msg: "هذا الحساب معلّق من الإدارة. يرجى التواصل مع الإدارة.",
      locked_msg: "هذا الحساب مقفل. يرجى طلب فك القفل من الإدارة.",
      logout: "تسجيل الخروج", change_therapist: "تغيير المعالج",
      my_day: "مواعيدي", filter_today: "اليوم", filter_upcoming: "القادمة", filter_all: "الكل", filter_date: "تاريخ محدد",
      no_appts: "لا توجد مواعيد في هذا النطاق.",
      my_patients: "مرضاي",
      open_file: "فتح الملف",
      patient_file: "ملف العميل", patient_details: "بيانات العميل",
      package_balance: "رصيد الباقة", used: "المستخدم", total: "الإجمالي",
      prev_notes: "ملاحظات الجلسات السابقة (Progress Notes)", no_notes: "لا توجد ملاحظات سابقة.",
      edit_history: "سجل التعديلات", no_history: "لا يوجد سجل تعديلات.",
      session_flow: "تنفيذ الجلسة — 3 خطوات",
      start_session: "بدء الجلسة", complete_session: "إنهاء الجلسة",
      started_at: "بدأت في", completed_at: "انتهت في",
      progress_note: "ملاحظة الجلسة (Progress Note)",
      pain_scale: "مقياس الألم (0-10)", intervention: "الإجراء العلاجي", next_reco: "التوصية القادمة",
      err_note: "يرجى إدخال مقياس الألم والإجراء العلاجي.",
      session_done_msg: "تم إنهاء الجلسة وحفظ الملاحظة وخصم جلسة من الرصيد.",
      session_done_online: "تم إنهاء الاستشارة وحفظ الملاحظة.",
      by: "بواسطة", note_by: "المعالج",
      supervisor_notes: "ملاحظات الدكتور الرئيسي",
      read_only_done: "هذه الجلسة مكتملة.",
      not_today_hint: "",

      // admin
      admin_title: "الدكتور الرئيسي والإدارة",
      admin_sub: "د. علي اليامي — رئيس قسم العلاج الطبيعي",
      admin_login_btn: "دخول تجريبي — الدكتور الرئيسي والإدارة",
      tab_schedule: "الجدول الموحد", tab_insurance: "قسم التأمين", tab_patients: "ملفات العملاء — الدكتور الأساسي",
      tab_therapists: "إدارة المعالجين", tab_audit: "سجل التدقيق",
      master_schedule: "الجدول الموحد للمعالجين",
      head_schedule: "جدول رئيس القسم أونلاين",
      head_hint: "الاثنين والأربعاء — 14:00 - 16:00 و 20:00 - 22:00 — 20 دقيقة للخانة (12 خانة يومياً).",
      not_head_day: "هذا اليوم ليس من أيام الاستشارة الأونلاين (الاثنين والأربعاء).",
      next_head_days: "أقرب أيام الاستشارة:",
      lg_available: "متاح", lg_cash: "نقدي", lg_ins: "تأمين", lg_online: "أونلاين",
      book_online: "حجز استشارة أونلاين",
      booking_details: "تفاصيل الحجز",
      ins_new: "طلب تأمين جديد",
      lbl_insurer: "شركة التأمين", lbl_policy: "رقم الوثيقة", lbl_ins_pkg: "الباقة (تأمين)",
      ins_track_note: "طلبات التأمين متاحة لمسار «إصابات وعمليات وحالات مرضية» فقط.",
      ins_price_note: "تُطبَّق أسعار التأمين وفق العقد مع شركة التأمين.",
      submit_ins: "إرسال الطلب",
      ins_created: "تم إنشاء طلب التأمين بحالة «بانتظار موافقة التأمين» دون قفل أي خانة.",
      ins_requests: "طلبات التأمين",
      approve_schedule: "اعتماد التأمين وحجز الموعد", reject: "رفض",
      ins_none: "لا توجد طلبات تأمين.",
      approve_title: "اعتماد التأمين وحجز الموعد",
      lbl_therapist: "المعالج", choose_slot: "اختر خانة متاحة",
      confirm_approve: "اعتماد وقفل الخانة",
      ins_approved_msg: "تم اعتماد التأمين وقفل الخانة في الجدول الموحد.",
      policy: "رقم الوثيقة", insurer: "شركة التأمين",
      search_patients: "ابحث بالاسم أو رقم الجوال أو رقم الملف",
      file_no: "رقم الملف", all_patients: "جميع العملاء",
      supervisor_note: "ملاحظة الدكتور الرئيسي", save_note: "حفظ الملاحظة",
      sup_saved: "تم حفظ ملاحظة الدكتور الرئيسي في الملف.",
      bookings_list: "الحجوزات",
      add_therapist: "إضافة معالج جديد",
      lbl_name_ar: "الاسم بالعربية", lbl_name_en: "الاسم بالإنجليزية", lbl_gender_th: "الجنس", lbl_specialty: "التخصص",
      btn_add: "إضافة", added_msg: "تمت إضافة المعالج، وسيظهر في صفحة المعالج وفي الجدول الموحد.",
      err_th_form: "يرجى إدخال الاسم بالعربية والإنجليزية وبريد إلكتروني صحيح.",
      err_email_exists: "هذا البريد مستخدم لمعالج آخر.",
      suspend: "تعليق", reactivate: "تفعيل", unlock: "فك القفل", reset_otp: "إعادة تفعيل OTP",
      otp_state: "حالة OTP", otp_activated: "مفعّل", otp_not: "بانتظار التفعيل",
      therapists_list: "المعالجون",
      audit_log: "سجل التدقيق", reset_demo: "إعادة ضبط بيانات العرض",
      reset_confirm: "هل تريد إعادة ضبط جميع بيانات العرض إلى الحالة الأولية؟",
      reset_done: "تمت إعادة ضبط بيانات العرض.",
      stats_patients: "العملاء", stats_today: "مواعيد اليوم", stats_pending: "طلبات تأمين معلقة", stats_therapists: "المعالجون النشطون",
      online_patient_channel: "قناة العميل",
      close: "إغلاق",
      specialty_default_m: "علاج طبيعي — إصابات وحالات مرضية", specialty_default_f: "علاج طبيعي — استشفاء عضلي وتأهيل",

      // history events
      h_created: "إنشاء ملف العميل",
      h_booked: "حجز موعد {id} — {date} {time}",
      h_ins_created: "إنشاء طلب تأمين {id}",
      h_ins_approved: "اعتماد التأمين وحجز الموعد {id} — {date} {time}",
      h_ins_rejected: "رفض طلب التأمين {id}",
      h_started: "بدء الجلسة ({id})",
      h_completed: "إنهاء الجلسة ({id}) وحفظ ملاحظة الجلسة",
      h_deducted: "خصم جلسة من الرصيد — المتبقي {n}",
      h_supervisor: "إضافة ملاحظة الدكتور الرئيسي",
      h_package: "إضافة باقة: {pkg}",

      // audit actions
      a_booking_created: "حجز جديد من صفحة العميل",
      a_next_session_booked: "حجز الجلسة التالية من رصيد الباقة",
      a_online_booked_admin: "حجز استشارة أونلاين من الإدارة",
      a_insurance_created: "إنشاء طلب تأمين",
      a_insurance_approved: "اعتماد التأمين وحجز الموعد",
      a_insurance_rejected: "رفض طلب تأمين",
      a_session_started: "بدء جلسة",
      a_session_completed: "إنهاء جلسة وحفظ ملاحظة",
      a_supervisor_note: "ملاحظة الدكتور الرئيسي",
      a_therapist_added: "إضافة معالج",
      a_therapist_suspended: "تعليق معالج",
      a_therapist_reactivated: "تفعيل معالج",
      a_therapist_unlocked: "فك قفل معالج",
      a_therapist_otp_reset: "إعادة تفعيل OTP لمعالج",
      a_therapist_login: "دخول معالج",
      a_therapist_activated: "تفعيل حساب معالج برمز OTP",
      a_demo_reset: "إعادة ضبط بيانات العرض",
      a_seed: "تهيئة بيانات العرض التجريبية",
      actor_customer: "العميل", actor_admin: "الإدارة", actor_system: "النظام",
      // Round 2
      booked_cash: "محجوز — نقدي", booked_ins: "محجوز — تأمين", booked_mixed: "محجوز",
      lg_booked_cash: "محجوز نقدي", lg_booked_ins: "محجوز تأمين",
      live_sync_hint: "يتحدّث الجدول مباشرة عند أي حجز من أي صفحة.",
      pick_head_day: "اختر يوم الاستشارة (الاثنين أو الأربعاء)",
      today_lbl: "اليوم",
      mode_new_pkg: "حجز باقة جديدة",
      lookup_title: "رصيد باقتي",
      lookup_sub: "أدخل رقم جوالك المسجّل لعرض رصيد باقتك وحجز جلستك التالية.",
      demo_returning: "للتجربة السريعة — عملاء سابقون (تجريبي):",
      upcoming_visits: "المواعيد القادمة", past_visits: "الزيارات السابقة",
      no_upcoming: "لا توجد مواعيد قادمة.", no_past: "لا توجد زيارات سابقة.",
      reserved_n: "محجوزة قادمة: {n}",
      balance_reserved_full: "جميع الجلسات المتبقية محجوزة في مواعيد قادمة.",
      change_client: "تغيير العميل",
      next_pick_title: "اختر تاريخ ووقت الجلسة التالية",
      next_type: "نوع الجلسة التالية",
      confirm_next: "تأكيد حجز الجلسة التالية",
      confirm_online: "تأكيد حجز الاستشارة الأونلاين",
      pdpl_on_file: "موافقة الخصوصية (PDPL) مسجّلة في ملفك بتاريخ {d}.",
      pdpl_recorded: "تاريخ موافقة الخصوصية (PDPL)",
      err_head_day: "الاستشارة الأونلاين متاحة أيام الاثنين والأربعاء فقط.",
      book_online_balance: "حجز استشارة أونلاين مع رئيس القسم",
      saved_prefs: "بياناتك المحفوظة",
      online_for_all: "متاحة لجميع العملاء (نقدي وتأمين).",
      a_online_booked: "حجز استشارة أونلاين مع رئيس القسم",
      btn_next: "التالي", btn_back: "رجوع", err_mode: "يرجى اختيار نوع الموعد.",
      hero_title2: "العلاج الطبيعي والاستشفاء العضلي",
      hero_sub2: "احجز زيارتك المنزلية أو استشارتك الأونلاين مع رئيس قسم العلاج الطبيعي في خطوات بسيطة.",
      w1_title: "اختر المسار", w2_title: "اختر الباقة", w3_title: "التفضيلات والموعد", w4_title: "البيانات والتأكيد",
      track_inj_desc: "جلسات علاج طبيعي وتأهيل منزلي، ابتداءً من 250 ر.س",
      track_rec_desc: "خطط تعافٍ واستشفاء عضلي منزلي، ابتداءً من 600 ر.س",
      inc_rec_30: "1 زيارة منزلية + 1 متابعة أونلاين (بعد أسبوعين)", inc_rec_90: "زيارتان منزليتان + 3 متابعات أونلاين", inc_rec_365: "6 زيارات منزلية + 6 متابعات أونلاين (كل شهرين)",
      discount_pct: "خصم {n}%", pkg_includes: "محتويات الباقة", cash_only: "نقدي فقط",
      how_title: "كيف يسير البرنامج",
      how_1: "احجز زيارتك المنزلية الأولى في الوقت والحي المناسبين لك.",
      how_2: "يقيّم الأخصائي حالتك ويضع خطة استشفاء عضلي مخصصة.",
      how_3: "تُحفظ زيارات باقتك المتبقية كرصيد، وتحجز الزيارة التالية بضغطة واحدة.",
      online_channel_ins: "تأمين",
      // Round 2 — customer gender & drill-down
      pg_title: "حدد جنسك",
      pg_male: "ذكر", pg_female: "أنثى",
      pg_required: "يرجى تحديد الجنس أولاً (ذكر أو أنثى).",
      patient_gender: "جنس العميل",
      home_section: "الزيارات المنزلية فقط",
      online_section: "خدمة مستقلة",
      assigned_therapist: "المعالج المخصص لك",
      same_gender_note: "يُخصص لك معالج من نفس الجنس تلقائياً.",
      first_only_note: "تحجز الجلسة الأولى فقط الآن، وتُحفظ باقي الجلسات في رصيدك بصفحة المواعيد.",
      w3_home_title: "حجز الجلسة الأولى",
      w2_online_title: "موعد الاستشارة الأونلاين",
      payer_q: "هل أنت عميل نقدي أم تأمين؟",
      win_afternoon: "فترة بعد الظهر 14:00 - 16:00",
      win_evening: "الفترة المسائية 20:00 - 22:00",
      start_from: "ابتداءً من",
      consult_details: "بيانات الاستشارة والموافقة",
      err_gender_store: "يرجى تحديد الجنس أولاً.",
      // Round 3
      my_appts: "المواعيد",
      h_pdpl: "تسجيل موافقة حماية البيانات الشخصية (PDPL)",
      h_booked_by: "حجز الجلسة التالية {id} من الرصيد — {date} {time}",
      h_deducted_n: "خُصم من الرصيد عدد جلسات: {u} — المتبقي: {n}",
      a_next_session_booked_staff: "حجز جلسة تالية من رصيد العميل",
      book_next_session: "حجز الجلسة التالية",
      book_from_balance: "حجز جلسة من الرصيد",
      next_session_booked_ok: "تم حجز الجلسة التالية وقفل الخانة في الجدول الموحد.",
      pick_therapist_lbl: "اختر المعالج",
      no_balance_left: "لا يوجد رصيد متاح لحجز جلسة جديدة.",
      balance_all_reserved: "جميع الجلسات المتبقية محجوزة مسبقاً.",
      my_patients_assigned: "مرضاي المسندون إليّ",
      no_patients_assigned: "لا يوجد عملاء مسندون إليك.",
      signed_in_as: "مسجّل الدخول باسم",
      login_for: "الدخول إلى حساب",
      otp_step_hint: "هذه أول مرة تدخل فيها إلى الحساب. أدخل رمز التحقق لتفعيله.",
      back_to_pick: "اختيار معالج آخر",
      upcoming_appts: "المواعيد القادمة",
      completed_visits: "الزيارات المكتملة",
      clinical_file: "الملف السريري للعميل",
      open_clinical_file: "فتح الملف السريري",
      all_progress_notes: "جميع ملاحظات الجلسات (Progress Notes)",
      edit_history_ts: "سجل التعديلات المؤرّخ",
      sup_note_ph: "اكتب الملاحظة الإشرافية هنا",
      no_sup_notes: "لا توجد ملاحظات إشرافية.",
      lead_doctor: "الدكتور الرئيسي",
      channel: "القناة",
      gender_lbl: "الجنس",
      assigned_patients_hint: "تظهر هنا مواعيدك ومرضاك المسندون إليك فقط.",
      th_blocked_contact: "يرجى التواصل مع الإدارة.",
      err_reco: "",
      bookable_lbl: "القابل للحجز",
      session_note_saved: "تم حفظ الملاحظة.",
      pain_lbl: "الألم",
      reco_lbl: "التوصية القادمة",
      intervention_lbl: "الإجراء العلاجي",
      view_file: "عرض الملف",
      quick_demo_signin: "دخول تجريبي سريع",
      logout_switch: "تسجيل الخروج / تغيير المعالج",
      err_th_unavailable: "المعالج غير متاح.",
      err_gender_mismatch: "يجب أن يكون المعالج من نفس جنس العميل.",
      balance_lbl2: "الرصيد المتبقي",

      // Round 4
      r4_ins_form_title: "طلب تأمين جديد",
      r4_ins_track_only: "المسار: إصابات وعمليات وحالات مرضية",
      r4_insurer_bupa: "بوبا العربية", r4_insurer_tawuniya: "التعاونية", r4_insurer_medgulf: "ميدغلف",
      r4_err_ins_form: "يرجى إدخال اسم العميل ورقم جوال صحيح (05XXXXXXXX).",
      r4_err_ins_gender: "يرجى تحديد جنس العميل.",
      r4_ins_pending_note: "الطلب الجديد يبقى «بانتظار موافقة التأمين» ولا يقفل أي خانة في الجدول.",
      r4_ins_rejected_msg: "تم رفض طلب التأمين، ولم تُقفل أي خانة.",
      r4_approve_for: "اعتماد التأمين وحجز الموعد الأول",
      r4_pick_th_gender: "المعالجون المتاحون من نفس جنس العميل",
      r4_no_match_th: "لا يوجد معالج نشط من نفس جنس العميل.",
      r4_confirm_approve: "اعتماد وقفل الخانة",
      r4_ins_gender_missing: "جنس العميل غير محدد في هذا الطلب.",
      r4_set_gender: "تحديد الجنس",
      r4_scheduled_bk: "الموعد المجدول",
      r4_reassign_title: "إعادة توزيع الجلسة على معالج آخر",
      r4_reassign_hint: "يظهر فقط المعالجون النشطون من نفس جنس العميل، وتُتاح الخانة نفسها في جدول كل معالج.",
      r4_reassign_btn: "نقل الجلسة",
      r4_reassign_ok: "تم نقل الجلسة إلى المعالج المحدد وتحديث جدوله فوراً.",
      r4_slot_taken_th: "الخانة محجوزة لدى هذا المعالج",
      r4_no_other_th: "لا يوجد معالج آخر نشط من نفس جنس العميل.",
      r4_current_th: "المعالج الحالي",
      r4_lock: "قفل",
      r4_attempts_left: "المحاولات المتبقية قبل قفل الحساب: {n}",
      r4_failed_n: "محاولات فاشلة: {n} / 5",
      r4_audit_all: "الكل", r4_audit_bookings: "الحجوزات", r4_audit_insurance: "التأمين", r4_audit_sessions: "الجلسات", r4_audit_therapists: "المعالجون",
      r4_audit_none: "لا توجد أحداث في هذا التصنيف.",
      r4_lbl_email_th: "البريد الإلكتروني",
      r4_suspend_note_future: "الجلسات المجدولة سابقاً تبقى كما هي حتى تعيد الإدارة توزيعها.",
      h_reassigned: "إعادة توزيع الجلسة {id} ({date} {time}) من {from} إلى {to}",
      a_session_reassigned: "إعادة توزيع جلسة على معالج آخر",
      a_therapist_locked: "قفل حساب معالج",
      a_therapist_autolocked: "قفل حساب معالج تلقائياً بعد 5 محاولات دخول فاشلة",
      a_therapist_login_failed: "محاولة دخول فاشلة لمعالج",

      // Round 6 — note edits, soft cancel, returning customer, customer insurance
      h_note_edited: "تعديل ملاحظة الجلسة {id} — الألم: {pp} ← {np}؛ الإجراء العلاجي: {pi} ← {ni}؛ التوصية: {pr} ← {nr}",
      a_note_edited: "تعديل ملاحظة جلسة محفوظة",
      h_cancelled: "إلغاء الموعد {id} — {date} {time} (أُعيدت الجلسة إلى الرصيد القابل للحجز) — السبب: {reason}",
      h_cancelled_online: "إلغاء الاستشارة الأونلاين {id} — {date} {time} — السبب: {reason}",
      a_booking_cancelled: "إلغاء موعد (حذف منطقي دون حذف السجل)",
      h_package_credited: "إضافة باقة: {pkg} — أُضيفت جلسات: {n} — إجمالي الرصيد: {total}",
      edit_note: "تعديل الملاحظة", save_edit: "حفظ التعديل", cancel_edit: "إلغاء التعديل",
      note_edited_ok: "تم حفظ تعديل الملاحظة وتسجيله في سجل التعديلات.",
      note_unchanged: "لم يتغير أي حقل في الملاحظة.",
      note_edited_meta: "آخر تعديل",
      cancel_booking: "إلغاء الموعد", cancel_reason: "سبب الإلغاء (اختياري)", confirm_cancel: "تأكيد الإلغاء", keep_booking: "تراجع",
      cancel_done: "تم إلغاء الموعد وتحرير الخانة في الجدول الموحد، وبقي السجل محفوظاً.",
      cancel_done_restored: "تم إلغاء الموعد وتحرير الخانة، وأُعيدت الجلسة إلى الرصيد القابل للحجز.",
      cancelled_visits: "المواعيد الملغاة", cancel_reason_lbl: "السبب",
      err_gender_conflict: "رقم الجوال مسجّل مسبقاً لعميل بجنس مختلف. حفاظاً على سلامة البيانات لم يُعدَّل الجنس المسجّل ولم يُنفَّذ الطلب. يرجى التحقق من رقم الجوال أو التواصل مع الإدارة.",
      bal_remaining: "الجلسات المتبقية", bal_reserved: "محجوزة في مواعيد قادمة", bal_bookable: "متاحة للحجز",
      payer_home_q: "طريقة الدفع",
      ins_customer_title: "طلب تأمين — إصابات وعمليات وحالات مرضية",
      ins_customer_hint: "اختر شركة التأمين والباقة، ثم أدخل بياناتك. يبقى الطلب «بانتظار موافقة التأمين» ولا يُحجز أي موعد حتى تعتمده الإدارة.",
      ins_pick_pkg: "اختر باقة التأمين",
      err_insurer: "يرجى اختيار شركة التأمين.", err_policy: "يرجى إدخال رقم الوثيقة.",
      ins_req_sent_title: "تم استلام طلب التأمين",
      ins_req_sent_sub: "حالة الطلب: بانتظار موافقة التأمين. لم يُحجز أي موعد ولم تُقفل أي خانة، وستتواصل معك الإدارة بعد الاعتماد لتحديد الموعد.",
      ins_request_id: "رقم طلب التأمين",
      ins_source_customer: "مقدَّم من العميل", ins_source_admin: "مُدخل من الإدارة",
      head_dept_short: "رئيس قسم العلاج الطبيعي",
    },
    en: {
      brand_ekc: "EKC",
      portal_customer: "Customer", portal_therapist: "Therapist", portal_admin: "Admin",
      title_customer: "Customer", title_therapist: "Therapists", title_admin: "Lead Doctor & Admin",
      sk_ready: "Skeleton Ready — Next Step",
      sk_desc: "The visual identity, the bilingual system (Arabic / English) and portal navigation are in place. This portal's details will be added in the next step.",
      sk_identity: "Visual identity", sk_lang: "Language", sk_nav: "Portals",
      badge_customer: "Customer Portal", badge_therapist: "Therapist Portal", badge_admin: "Lead Doctor & Admin Portal",
      demo_banner: "Demo version — all displayed data is fully fictional.",
      footer: "Well — Empathic Kinetic Care | Demo with mock data",
      sar: "SAR",
      track_injuries: "Injuries, Surgeries & Medical Conditions",
      track_recovery: "Muscle Recovery",
      track_online: "Online Consultation",
      pkg_inj_assess: "Assessment Session", pkg_inj_6: "6-Session Package", pkg_inj_12: "12-Session Package",
      pkg_rec_30: "30-Day Subscription", pkg_rec_90: "90-Day Subscription", pkg_rec_365: "12-Month Subscription",
      pkg_ins_assess: "Assessment Session (Insurance)", pkg_ins_6: "6-Session Package (Insurance)", pkg_ins_12: "12-Session Package (Insurance)",
      pkg_online: "Online Consultation — 20 min",
      sessions_n: "{n} sessions", visits_n: "{n} home visits",
      limited_offer: "Limited-time offer",
      ch_cash: "Cash", ch_insurance: "Insurance",
      mode_home: "Home Visit", mode_online: "Online Consultation with Head of Physiotherapy",
      mode_home_desc: "Home visit only, within Riyadh districts",
      mode_online_desc: "Online only — Monday & Wednesday — 20 minutes",
      st_scheduled: "Scheduled", st_in_progress: "In Progress", st_completed: "Completed", st_cancelled: "Cancelled",
      ins_pending: "Pending Insurance Approval", ins_approved: "Approved & Scheduled", ins_rejected: "Rejected",
      th_active: "Active", th_suspended: "Suspended", th_locked: "Locked",
      d_olaya: "Al Olaya", d_narjis: "Al Narjis", d_yasmin: "Al Yasmin", d_malqa: "Al Malqa", d_hittin: "Hittin", d_qurtubah: "Qurtubah", d_online: "Online",
      gender_m: "Male Therapist (PTM)", gender_f: "Female Therapist (PTF)",
      male: "Male", female: "Female",
      day_0: "Sunday", day_1: "Monday", day_2: "Tuesday", day_3: "Wednesday", day_4: "Thursday", day_5: "Friday", day_6: "Saturday",

      hero_title: "Book your session in 4 steps",
      hero_sub: "Physiotherapy and muscle recovery at your home, or an online consultation with the Head of Physiotherapy.",
      step1: "Choose Track", step2: "Visit Type", step3: "Pick Time", step4: "Details & Confirm",
      s1_title: "Choose track and package",
      s2_title: "Visit type & preferences",
      s3_title: "Unified Schedule — pick a time",
      s4_title: "Quick details & privacy consent",
      lbl_gender: "Therapist gender", lbl_district: "District (Riyadh)", lbl_date: "Date",
      choose_district: "Choose district",
      online_days_hint: "Available on Mondays and Wednesdays only; the date is set automatically to the nearest available day.",
      head_label: "Head of Physiotherapy",
      slots_home_hint: "Hourly slots from 09:00 to 21:00 (excluding 12:00). A booked slot is locked across all channels.",
      slots_online_hint: "12 slots of 20 minutes each: 14:00 - 16:00 and 20:00 - 22:00.",
      available: "Available", booked: "Booked", selected: "Selected",
      no_slots: "No slots available on this day, please choose another date.",
      no_therapist: "No therapist of the selected gender is currently available.",
      pick_slot_first: "Please pick a time first.",
      lbl_name: "Patient name", lbl_mobile: "Mobile number", lbl_note: "Short note (optional)",
      ph_name: "Full name", ph_mobile: "05XXXXXXXX",
      pdpl: "I agree to the Privacy Policy and Personal Data Protection (PDPL)",
      confirm_booking: "Confirm Booking",
      err_name: "Please enter the name.", err_mobile: "Please enter a valid mobile number starting with 05 (10 digits).",
      err_pdpl: "You must agree to the privacy policy (PDPL) to continue.",
      err_district: "Please choose a district.",
      err_taken: "Sorry, this slot was just booked. Please choose another time.",
      err_balance: "No remaining balance in this package.",
      confirmed_title: "Your booking is confirmed",
      confirmed_sub: "The slot has been locked in the Unified Schedule immediately.",
      booking_id: "Booking ID", package: "Package", track: "Track", mode: "Visit type",
      datetime: "Date & time", therapist: "Therapist", district: "District", channel: "Channel",
      my_balance: "Appointments",
      remaining: "Remaining", of_total: "of {n}",
      book_next: "Book Next Session",
      balance_empty: "All package sessions have been used.",
      balance_hint: "Book your next session in one tap without re-entering your details.",
      returning_lookup: "Returning client? View your package balance",
      lookup_btn: "View Balance",
      lookup_none: "No file is linked to this number.",
      new_booking: "New Booking",
      next_booked: "Your next session has been booked.",
      session_x_of_y: "Session {x} of {y}",
      online_no_balance: "Online consultations are not deducted from the package balance.",
      summary: "Booking Summary",

      th_pick_title: "Choose therapist",
      th_pick_sub: "Select a therapist account to open the daily workspace.",
      th_login_title: "Sign in",
      otp_first_title: "First-time account activation (OTP)",
      otp_hint: "Demo verification code: 1234",
      lbl_otp: "Verification code (OTP)", btn_activate: "Activate",
      otp_wrong: "Incorrect verification code.",
      otp_done: "Account activated. Sign in with email and password.",
      lbl_email: "Email", lbl_password: "Password",
      pw_hint: "Demo password: demo",
      btn_login: "Sign in", quick_login: "Quick Demo Login",
      bad_credentials: "Incorrect email or password.",
      need_otp_first: "The account must be activated with the OTP first.",
      suspended_msg: "This account is suspended by Admin. Please contact administration.",
      locked_msg: "This account is locked. Please ask Admin to unlock it.",
      logout: "Sign out", change_therapist: "Change therapist",
      my_day: "My Appointments", filter_today: "Today", filter_upcoming: "Upcoming", filter_all: "All", filter_date: "Specific date",
      no_appts: "No appointments in this range.",
      my_patients: "My Patients",
      open_file: "Open File",
      patient_file: "Patient File", patient_details: "Patient Details",
      package_balance: "Package Balance", used: "Used", total: "Total",
      prev_notes: "Previous Progress Notes", no_notes: "No previous notes.",
      edit_history: "Edit History", no_history: "No edit history.",
      session_flow: "Session — 3 steps",
      start_session: "Start Session", complete_session: "Complete Session",
      started_at: "Started at", completed_at: "Completed at",
      progress_note: "Progress Note",
      pain_scale: "Pain Scale (0-10)", intervention: "Intervention / Procedure", next_reco: "Next Recommendation",
      err_note: "Please enter the pain scale and the intervention.",
      session_done_msg: "Session completed, note saved, and 1 session deducted from balance.",
      session_done_online: "Consultation completed and note saved.",
      by: "By", note_by: "Therapist",
      supervisor_notes: "Lead Doctor Notes",
      read_only_done: "This session is completed.",
      not_today_hint: "",

      admin_title: "Lead Doctor & Admin",
      admin_sub: "Dr. Ali Alyami — Head of Physiotherapy",
      admin_login_btn: "Demo Login — Lead Doctor & Admin",
      tab_schedule: "Unified Master Schedule", tab_insurance: "Insurance Desk", tab_patients: "All Patients & Clinical Files",
      tab_therapists: "Therapists Management", tab_audit: "Audit Log",
      master_schedule: "Therapists Unified Master Schedule",
      head_schedule: "Head of Department Online Schedule",
      head_hint: "Monday & Wednesday — 14:00 - 16:00 & 20:00 - 22:00 — 20 min per slot (12 slots/day).",
      not_head_day: "This day is not an online consultation day (Monday & Wednesday).",
      next_head_days: "Next consultation days:",
      lg_available: "Available", lg_cash: "Cash", lg_ins: "Insurance", lg_online: "Online",
      book_online: "Book Online Consultation",
      booking_details: "Booking Details",
      ins_new: "New Insurance Request",
      lbl_insurer: "Insurer", lbl_policy: "Policy number", lbl_ins_pkg: "Package (Insurance)",
      ins_track_note: "Insurance requests are available only for the “Injuries, Surgeries & Medical Conditions” track.",
      ins_price_note: "Insurance pricing applies per the contract with the insurer.",
      submit_ins: "Submit Request",
      ins_created: "Insurance request created as “Pending Insurance Approval” without locking any slot.",
      ins_requests: "Insurance Requests",
      approve_schedule: "Approve & Schedule", reject: "Reject",
      ins_none: "No insurance requests.",
      approve_title: "Approve Insurance & Schedule",
      lbl_therapist: "Therapist", choose_slot: "Choose an available slot",
      confirm_approve: "Approve & Lock Slot",
      ins_approved_msg: "Insurance approved and slot locked in the Unified Schedule.",
      policy: "Policy number", insurer: "Insurer",
      search_patients: "Search by name, mobile or file number",
      file_no: "File No.", all_patients: "All Patients",
      supervisor_note: "Lead Doctor Supervisor Note", save_note: "Save Note",
      sup_saved: "Lead Doctor note saved to the file.",
      bookings_list: "Bookings",
      add_therapist: "Add New Therapist",
      lbl_name_ar: "Arabic name", lbl_name_en: "English name", lbl_gender_th: "Gender", lbl_specialty: "Specialty",
      btn_add: "Add", added_msg: "Therapist added; they will appear on the Therapist page and in the Unified Schedule.",
      err_th_form: "Please enter Arabic and English names and a valid email.",
      err_email_exists: "This email is already used by another therapist.",
      suspend: "Suspend", reactivate: "Reactivate", unlock: "Unlock", reset_otp: "Reset OTP",
      otp_state: "OTP status", otp_activated: "Activated", otp_not: "Pending activation",
      therapists_list: "Therapists",
      audit_log: "Audit Log", reset_demo: "Reset Demo Data",
      reset_confirm: "Reset all demo data to the initial state?",
      reset_done: "Demo data has been reset.",
      stats_patients: "Patients", stats_today: "Today's appointments", stats_pending: "Pending insurance", stats_therapists: "Active therapists",
      online_patient_channel: "Client channel",
      close: "Close",
      specialty_default_m: "Physiotherapy — Injuries & Medical Conditions", specialty_default_f: "Physiotherapy — Muscle Recovery & Rehab",

      h_created: "Patient file created",
      h_booked: "Booking {id} — {date} {time}",
      h_ins_created: "Insurance request {id} created",
      h_ins_approved: "Insurance approved and booking {id} scheduled — {date} {time}",
      h_ins_rejected: "Insurance request {id} rejected",
      h_started: "Session started ({id})",
      h_completed: "Session completed ({id}) and Progress Note saved",
      h_deducted: "1 session deducted from balance — remaining {n}",
      h_supervisor: "Lead Doctor note added",
      h_package: "Package added: {pkg}",

      a_booking_created: "New booking from Customer page",
      a_next_session_booked: "Next session booked from package balance",
      a_online_booked_admin: "Online consultation booked by Admin",
      a_insurance_created: "Insurance request created",
      a_insurance_approved: "Insurance approved & scheduled",
      a_insurance_rejected: "Insurance request rejected",
      a_session_started: "Session started",
      a_session_completed: "Session completed & note saved",
      a_supervisor_note: "Lead Doctor supervisor note",
      a_therapist_added: "Therapist added",
      a_therapist_suspended: "Therapist suspended",
      a_therapist_reactivated: "Therapist reactivated",
      a_therapist_unlocked: "Therapist unlocked",
      a_therapist_otp_reset: "Therapist OTP reset",
      a_therapist_login: "Therapist login",
      a_therapist_activated: "Therapist account activated via OTP",
      a_demo_reset: "Demo data reset",
      a_seed: "Demo data initialized",
      actor_customer: "Customer", actor_admin: "Admin", actor_system: "System",
      // Round 2
      booked_cash: "Booked — Cash", booked_ins: "Booked — Insurance", booked_mixed: "Booked",
      lg_booked_cash: "Booked (Cash)", lg_booked_ins: "Booked (Insurance)",
      live_sync_hint: "The schedule updates live whenever a booking is made from any page.",
      pick_head_day: "Choose a consultation day (Monday or Wednesday)",
      today_lbl: "Today",
      mode_new_pkg: "New Package Booking",
      lookup_title: "My Package Balance",
      lookup_sub: "Enter your registered mobile number to view your package balance and book your next session.",
      demo_returning: "Quick demo — returning clients (mock):",
      upcoming_visits: "Upcoming appointments", past_visits: "Past visits",
      no_upcoming: "No upcoming appointments.", no_past: "No past visits.",
      reserved_n: "Booked upcoming: {n}",
      balance_reserved_full: "All remaining sessions are already booked in upcoming appointments.",
      change_client: "Change client",
      next_pick_title: "Choose the date and time of your next session",
      next_type: "Next session type",
      confirm_next: "Confirm Next Session",
      confirm_online: "Confirm Online Consultation",
      pdpl_on_file: "Your privacy consent (PDPL) is recorded in your file on {d}.",
      pdpl_recorded: "Privacy consent (PDPL) date",
      err_head_day: "Online consultations are available on Monday and Wednesday only.",
      book_online_balance: "Book an online consultation with the Head of Physiotherapy",
      saved_prefs: "Your saved details",
      online_for_all: "Available to all clients (Cash and Insurance).",
      a_online_booked: "Online consultation booked with Head of Physiotherapy",
      btn_next: "Next", btn_back: "Back", err_mode: "Please choose the appointment type.",
      hero_title2: "Physiotherapy & Muscle Recovery",
      hero_sub2: "Book your home visit or online consultation with the Head of Physiotherapy in a few simple steps.",
      w1_title: "Choose Track", w2_title: "Choose Package", w3_title: "Preferences & Appointment", w4_title: "Details & Confirmation",
      track_inj_desc: "Home physiotherapy and rehabilitation sessions, starting from SAR 250",
      track_rec_desc: "Home recovery and muscle recovery plans, starting from SAR 600",
      inc_rec_30: "1 Home Visit + 1 Online Follow-up (after two weeks)", inc_rec_90: "2 Home Visits + 3 Online Follow-ups", inc_rec_365: "6 Home Visits + 6 Online Follow-ups (every two months)",
      discount_pct: "{n}% OFF", pkg_includes: "Package includes", cash_only: "Cash only",
      how_title: "How it works",
      how_1: "Book your first home visit at the time and district that suit you.",
      how_2: "The therapist assesses your condition and sets a personalized muscle recovery plan.",
      how_3: "Your remaining package visits are kept as balance, and you book the next visit in one tap.",
      online_channel_ins: "Insurance",
      // Round 2 — customer gender & drill-down
      pg_title: "Select your gender",
      pg_male: "Male", pg_female: "Female",
      pg_required: "Please select your gender first (Male or Female).",
      patient_gender: "Client gender",
      home_section: "Home Visits Only",
      online_section: "Separate service",
      assigned_therapist: "Your assigned therapist",
      same_gender_note: "A therapist of the same gender is assigned to you automatically.",
      first_only_note: "Book your 1st session only now; remaining sessions stay in your Appointments balance.",
      w3_home_title: "Book the 1st Session",
      w2_online_title: "Online Consultation Appointment",
      payer_q: "Are you a Cash or Insurance client?",
      win_afternoon: "Afternoon 14:00 - 16:00",
      win_evening: "Evening 20:00 - 22:00",
      start_from: "Starting from",
      consult_details: "Consultation details & consent",
      err_gender_store: "Please select your gender first.",
      // Round 3
      my_appts: "Appointments",
      h_pdpl: "Personal data protection (PDPL) consent recorded",
      h_booked_by: "Next session {id} booked from balance — {date} {time}",
      h_deducted_n: "Sessions deducted from balance: {u} — remaining: {n}",
      a_next_session_booked_staff: "Next session booked from client balance",
      book_next_session: "Book Next Session",
      book_from_balance: "Book from Balance",
      next_session_booked_ok: "Next session booked and the slot is locked in the Unified Schedule.",
      pick_therapist_lbl: "Choose therapist",
      no_balance_left: "No remaining balance to book a new session.",
      balance_all_reserved: "All remaining sessions are already booked.",
      my_patients_assigned: "My Assigned Patients",
      no_patients_assigned: "No patients are assigned to you.",
      signed_in_as: "Signed in as",
      login_for: "Sign in to",
      otp_step_hint: "This is your first sign-in. Enter the verification code to activate your account.",
      back_to_pick: "Choose another therapist",
      upcoming_appts: "Upcoming Appointments",
      completed_visits: "Completed Visits",
      clinical_file: "Client Clinical File",
      open_clinical_file: "Open Clinical File",
      all_progress_notes: "All Progress Notes",
      edit_history_ts: "Timestamped Edit History",
      sup_note_ph: "Write the supervisor note here",
      no_sup_notes: "No supervisor notes.",
      lead_doctor: "Lead Doctor",
      channel: "Channel",
      gender_lbl: "Gender",
      assigned_patients_hint: "Only your assigned appointments and patients are shown here.",
      th_blocked_contact: "Please contact Admin.",
      err_reco: "",
      bookable_lbl: "Available to book",
      session_note_saved: "Note saved.",
      pain_lbl: "Pain",
      reco_lbl: "Next Recommendation",
      intervention_lbl: "Therapeutic Intervention",
      view_file: "View File",
      quick_demo_signin: "Quick Demo Sign-In",
      logout_switch: "Sign out / Switch therapist",
      err_th_unavailable: "Therapist is unavailable.",
      err_gender_mismatch: "The therapist must be the same gender as the client.",
      balance_lbl2: "Remaining balance",

      // Round 4
      r4_ins_form_title: "New Insurance Request",
      r4_ins_track_only: "Track: Injuries, Surgeries & Medical Conditions",
      r4_insurer_bupa: "Bupa Arabia", r4_insurer_tawuniya: "Tawuniya", r4_insurer_medgulf: "MedGulf",
      r4_err_ins_form: "Please enter the client name and a valid mobile number (05XXXXXXXX).",
      r4_err_ins_gender: "Please select the client gender.",
      r4_ins_pending_note: "A new request stays “Pending Insurance Approval” and does not lock any slot in the schedule.",
      r4_ins_rejected_msg: "The insurance request was rejected; no slot was locked.",
      r4_approve_for: "Approve insurance and schedule the 1st session",
      r4_pick_th_gender: "Available therapists of the same gender as the client",
      r4_no_match_th: "No active therapist of the same gender as the client.",
      r4_confirm_approve: "Approve & Lock Slot",
      r4_ins_gender_missing: "The client gender is not set for this request.",
      r4_set_gender: "Set gender",
      r4_scheduled_bk: "Scheduled appointment",
      r4_reassign_title: "Reassign session to another therapist",
      r4_reassign_hint: "Only active therapists of the same gender as the client are shown, and the same slot must be free in each therapist's schedule.",
      r4_reassign_btn: "Move Session",
      r4_reassign_ok: "The session was moved to the selected therapist and their schedule was updated immediately.",
      r4_slot_taken_th: "Slot booked for this therapist",
      r4_no_other_th: "No other active therapist of the same gender as the client.",
      r4_current_th: "Current therapist",
      r4_lock: "Lock",
      r4_attempts_left: "Attempts left before the account is locked: {n}",
      r4_failed_n: "Failed attempts: {n} / 5",
      r4_audit_all: "All", r4_audit_bookings: "Bookings", r4_audit_insurance: "Insurance", r4_audit_sessions: "Sessions", r4_audit_therapists: "Therapists",
      r4_audit_none: "No events in this category.",
      r4_lbl_email_th: "Email",
      r4_suspend_note_future: "Previously scheduled sessions remain until Admin reassigns them.",
      h_reassigned: "Session {id} ({date} {time}) reassigned from {from} to {to}",
      a_session_reassigned: "Session reassigned to another therapist",
      a_therapist_locked: "Therapist account locked",
      a_therapist_autolocked: "Therapist account locked automatically after 5 failed sign-in attempts",
      a_therapist_login_failed: "Failed therapist sign-in attempt",

      // Round 6 — note edits, soft cancel, returning customer, customer insurance
      h_note_edited: "Progress Note edited ({id}) — Pain: {pp} → {np}; Intervention: {pi} → {ni}; Recommendation: {pr} → {nr}",
      a_note_edited: "Saved Progress Note edited",
      h_cancelled: "Appointment {id} cancelled — {date} {time} (session returned to bookable balance) — Reason: {reason}",
      h_cancelled_online: "Online consultation {id} cancelled — {date} {time} — Reason: {reason}",
      a_booking_cancelled: "Appointment cancelled (soft cancel, record retained)",
      h_package_credited: "Package added: {pkg} — sessions credited: {n} — total balance: {total}",
      edit_note: "Edit Note", save_edit: "Save Edit", cancel_edit: "Cancel Edit",
      note_edited_ok: "Note edit saved and recorded in the Edit History.",
      note_unchanged: "No field in the note was changed.",
      note_edited_meta: "Last edited",
      cancel_booking: "Cancel Appointment", cancel_reason: "Cancellation reason (optional)", confirm_cancel: "Confirm Cancellation", keep_booking: "Go Back",
      cancel_done: "Appointment cancelled and slot released in the Unified Schedule; the record is retained.",
      cancel_done_restored: "Appointment cancelled and slot released; the session was returned to the bookable balance.",
      cancelled_visits: "Cancelled appointments", cancel_reason_lbl: "Reason",
      err_gender_conflict: "This mobile number is already registered to a client of a different gender. To protect data integrity, the recorded gender was not changed and the request was not processed. Please check the mobile number or contact administration.",
      bal_remaining: "Remaining sessions", bal_reserved: "Booked in upcoming appointments", bal_bookable: "Available to book",
      payer_home_q: "Payment method",
      ins_customer_title: "Insurance Request — Injuries, Surgeries & Medical Conditions",
      ins_customer_hint: "Choose your insurer and package, then enter your details. The request stays “Pending Insurance Approval” and no appointment is booked until administration approves it.",
      ins_pick_pkg: "Choose the insurance package",
      err_insurer: "Please choose the insurer.", err_policy: "Please enter the policy number.",
      ins_req_sent_title: "Insurance request received",
      ins_req_sent_sub: "Request status: Pending Insurance Approval. No appointment was booked and no slot was locked; administration will contact you after approval to schedule it.",
      ins_request_id: "Insurance request ID",
      ins_source_customer: "Submitted by client", ins_source_admin: "Entered by administration",
      head_dept_short: "Head of Physiotherapy",
    }
  };

  function getLang() {
    try { var l = localStorage.getItem(LANG_KEY); return l === "en" ? "en" : "ar"; } catch (e) { return "ar"; }
  }
  var lang = getLang();

  function t(key, vars) {
    var s = (DICT[lang] && DICT[lang][key]);
    if (s === undefined) s = DICT.ar[key];
    if (s === undefined) return key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(String(vars[k])); });
    return s;
  }

  // Apply saved language to <html> as early as possible (before first paint/render)
  function applyHtmlLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }
  applyHtmlLang();

  function applyDom(root) {
    root = root || document;
    // Re-sync with storage (e.g. language changed in another tab/page)
    lang = getLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    root.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    root.querySelectorAll("[data-i18n-ph], [data-i18n-placeholder]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph") || el.getAttribute("data-i18n-placeholder"))); });
    root.querySelectorAll("[data-i18n-title]").forEach(function (el) { el.setAttribute("title", t(el.getAttribute("data-i18n-title"))); });
    document.querySelectorAll("#site-header [data-i18n-nav]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n-nav")); });
    root.querySelectorAll("[data-lang-btn]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang-btn") === lang); });
  }

  var listeners = [];
  var currentPortal = null;
  function setLang(l) {
    lang = l === "en" ? "en" : "ar";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyHtmlLang();
    // Header labels are rendered by JS, so rebuild the header in the new language
    if (currentPortal && document.getElementById("site-header")) renderHeader(currentPortal);
    applyDom();
    // Page-registered render callbacks re-draw all dynamic content
    listeners.slice().forEach(function (fn) { try { fn(lang); } catch (e) { console.error(e); } });
    applyDom();
    try { window.dispatchEvent(new CustomEvent("well:langchange", { detail: { lang: lang } })); } catch (e) {}
  }
  function onChange(fn) { listeners.push(fn); }

  // Localized pick for bilingual mock data objects {ar,en}
  function L(obj) { if (obj == null) return ""; if (typeof obj === "string") return obj; return obj[lang] || obj.ar || obj.en || ""; }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fmtDate(iso) {
    if (!iso) return "";
    var p = iso.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return t("day_" + d.getDay()) + " " + p[2] + "/" + p[1] + "/" + p[0];
  }
  function fmtDateTime(ts) {
    if (!ts) return "";
    var d = new Date(ts);
    return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // Shared header
  function renderHeader(portal) {
    var host = document.getElementById("site-header");
    if (!host) return;
    currentPortal = portal;
    lang = getLang();
    var pages = [["customer", "index.html", "portal_customer"], ["therapist", "therapist.html", "portal_therapist"], ["admin", "admin.html", "portal_admin"]];
    host.className = "site-header";
    host.innerHTML = '<div class="container header-inner">' +
      '<div class="brand"><span class="logo">Well.</span><span class="sep">|</span><span class="ekc">EKC</span><span class="portal-name" data-i18n-nav="title_' + portal + '">' + esc(t("title_" + portal)) + '</span></div>' +
      '<nav class="portal-nav">' + pages.map(function (p) { return '<a href="' + p[1] + '" class="' + (p[0] === portal ? "active" : "") + '" data-i18n="' + p[2] + '" data-i18n-nav="' + p[2] + '">' + esc(t(p[2])) + '</a>'; }).join("") + '</nav>' +
      '<div class="lang-switch"><button type="button" data-lang-btn="ar">العربية</button><button type="button" data-lang-btn="en">EN</button></div>' +
      '</div>';

    document.title = "Well EKC — " + t("title_" + portal);
    applyDom();
  }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg; el.style.display = "block";
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  var lastTap = 0;
  function onLangTap(ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest("[data-lang-btn]") : null;
    if (!b) return;
    var now = Date.now();
    if (ev.type === "click" && now - lastTap < 400) return; // ignore click that follows a handled touch
    if (ev.type === "pointerup" || ev.type === "touchend") lastTap = now;
    ev.preventDefault();
    setLang(b.getAttribute("data-lang-btn"));
  }
  document.addEventListener("click", onLangTap);
  document.addEventListener("pointerup", function (ev) { if (ev.pointerType && ev.pointerType !== "mouse") onLangTap(ev); });
  // Keep pages in sync when language changes elsewhere
  window.addEventListener("storage", function (ev) { if (ev.key === LANG_KEY) setLang(getLang()); });
  window.addEventListener("pageshow", function () { var l = getLang(); if (l !== lang) setLang(l); else { applyHtmlLang(); applyDom(); } });

  // Arabic/English count agreement for session & visit labels
  function countLabel(kind, n) {
    n = Number(n) || 0;
    if (lang === "en") {
      if (kind === "visits") return n + (n === 1 ? " home visit" : " home visits");
      return n + (n === 1 ? " session" : " sessions");
    }
    var forms = kind === "visits"
      ? { one: "زيارة منزلية واحدة", two: "زيارتان منزليتان", few: "زيارات منزلية", many: "زيارة منزلية" }
      : { one: "جلسة واحدة", two: "جلستان", few: "جلسات", many: "جلسة" };
    if (n === 1) return forms.one;
    if (n === 2) return forms.two;
    var m100 = n % 100;
    if (m100 >= 3 && m100 <= 10) return n + " " + forms.few;
    return n + " " + forms.many;
  }
  window.I18N = { countLabel: countLabel, t: t, L: L, get lang() { return lang; }, setLang: setLang, onChange: onChange, applyDom: applyDom, renderHeader: renderHeader, fmtDate: fmtDate, fmtDateTime: fmtDateTime, esc: esc, toast: toast, DICT: DICT };
})();
