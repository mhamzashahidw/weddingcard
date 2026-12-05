/* ==========================================================================
   EASY CUSTOMIZATION CONFIG — EDIT YOUR REAL NAMES, VENUES & TIMINGS HERE
   ========================================================================== */
const WEDDING_CONFIG = {
  // Set your live Cloudflare Pages link here once deployed (auto-detected when online!)
  liveUrl: "https://mubeen-weds-ismat.mhamzashahid61.workers.dev/",
  hostParents: "Mr. & Mrs. Mian Zafar",
  groomName: "Mian Mubeen",
  brideName: "D/o Mian Zafar",
  groomParentsLine: "Mr. & Mrs. Mian Naseem",
  brideParentsLine: "Mr. & Mrs. Mian Zafar",

  events: {
    mehndi: {
      date: "20261226",
      startTime: "190000",
      endTime: "230000",
      displayTime: "7:00 PM Onwards",
      cardTime: "AT 7:00 PM",
      milestones: ["7:00 PM Guest Arrival", "8:00 PM Rasm-e-Heena", "9:00 PM Dinner"],
      venue: "Home",
      address: "Charwa",
      mapUrl: "", // Optional exact Google Maps link; if empty, auto-searches venue + address
      dressCode: "Yellow & Green",
      contact: "+92 326 0592881",
      contactLabel: "Ahmed Raza",
      contact2: "+92 300 7496939",
      contact2Label: "Mian Zafar",
      whatsapp: "923260592881",
      whatsapp2: "923007496939"
    },
    barat: {
      date: "20261227",
      startTime: "140000",
      endTime: "180000",
      displayTime: "2:00 PM Onwards",
      cardTime: "AT 2:00 PM",
      milestones: ["2:00 PM Istiqbal-e-Barat", "2:30 PM Nikah", "3:00 PM Dinner", "5:00 PM Rukhsati"],
      venue: "Rahat Marriage Hall",
      address: "Charwa (Charwa Road)",
      mapUrl: "",
      dressCode: "Traditional Formal",
      contact: "+92 326 0592881",
      contactLabel: "Ahmed Raza",
      contact2: "+92 300 7496939",
      contact2Label: "Mian Zafar",
      whatsapp: "923260592881",
      whatsapp2: "923007496939"
    },
    walima: {
      date: "20261228",
      startTime: "140000",
      endTime: "180000",
      displayTime: "2:00 PM Onwards",
      cardTime: "AT 2:00 PM",
      milestones: ["2:00 PM Guest Arrival", "2:45 PM Sunnat-e-Walima Feast", "4:30 PM Duas & Farewell"],
      venue: "Khan Marquee",
      address: "Mandi Throo",
      mapUrl: "",
      dressCode: "Pastel / Formal Suit",
      contact: "+92 326 0592881",
      contactLabel: "Ahmed Raza",
      contact2: "+92 300 7496939",
      contact2Label: "Mian Zafar",
      whatsapp: "923260592881",
      whatsapp2: "923007496939"
    }
  },

  // LEFT COLUMN
  fathersCousins: [
    "Mr & Mrs Master Riaz",
    "Mr & Mrs Mian Zafar",
    "Mr & Mrs Nadeem Akhtar"
  ],

  // RIGHT COLUMN
  brothersAndCousins: [
    "Mr & Mrs Sarfraz Ahmed Raza",
    "Mr & Mrs Gulzar Ahmed Raza",
    "Mr & Mrs Eng. Mudassar Riaz",
    "Mr & Mrs Dilshad Ahmed Raza",
    "Mr & Mrs Rizwan Ali",
    "Ahmed Raza"
  ]
};

/* ==========================================================================
   ENGLISH & URDU TRANSLATIONS (TOGGLE ANYTIME)
   ========================================================================== */
const I18N = {
  en: {
    envInvited: "YOU ARE INVITED",
    envDateSub: "26 • 27 • 28 DECEMBER 2026",
    tapOpen: "Tap<br/>to<br/>Open",
    heroEyebrow: "WITH THE BLESSINGS OF OUR ELDERS & FAMILIES",
    heroDates: "26 MEHNDI • 27 BARAT • 28 WALIMA • DECEMBER 2026",
    exploreBtn: "EXPLORE",
    downloadPdfShort: "⤓ Download Card (PDF)",
    replayBtn: "↻ Replay",
    bismillahTrans: "In the name of Allah, the Most Gracious, the Most Merciful",
    welcomeKicker: "WE ARE HONORED TO WELCOME YOU TO THE",
    welcomeTitle: "Wedding Celebration",
    welcomeOf: "of",
    welcomeCopy: "As they begin their journey together in faith, love, and harmony, we humbly request your gracious presence and heartfelt prayers across three joyful days.",
    sumMehndi: "26 Dec • Mehndi",
    sumBarat: "27 Dec • Barat",
    sumWalima: "28 Dec • Walima",
    giftAwaits: "A GIFT AWAITS",
    scratchTitle: "Scratch to Reveal",
    saveDatesTag: "SAVE THE DATES",
    dec2026: "DECEMBER 2026",
    eventsSummary: "Mehndi • Barat • Walima",
    scratchFallback: "Scratch above or tap here to reveal dates",
    countdownEyebrow: "COUNTDOWN",
    countdownTitle: "Remaining Time Until Celebrations",
    cdDays: "DAYS",
    cdHrs: "HRS",
    cdMins: "MINS",
    cdSecs: "SECS",
    timelineEyebrow: "THREE DAYS OF CELEBRATION",
    timelineTitle: "Program Timeline",
    happeningToday: "✦ HAPPENING TODAY",
    mehndiPill: "SATURDAY • 26 DEC 2026",
    mehndiTitle: "Mehndi Celebration",
    gotoMehndi: "Go to Mehndi Page →",
    baratPill: "SUNDAY • 27 DEC 2026",
    baratTitle: "Barat & Nikah",
    gotoBarat: "Go to Barat Page →",
    walimaPill: "MONDAY • 28 DEC 2026",
    walimaTitle: "Walima Reception",
    gotoWalima: "Go to Walima Page →",
    dayOneEyebrow: "DAY ONE • SATURDAY, 26 DECEMBER 2026",
    mehndiPageTitle: "Mehndi Ceremony",
    mehndiSub: "Colors, Joy & Rasm-e-Heena",
    dayTwoEyebrow: "DAY TWO • SUNDAY, 27 DECEMBER 2026",
    baratPageTitle: "Barat & Nikah",
    baratSub: "Sacred Union, Dinner & Rukhsati",
    dayThreeEyebrow: "DAY THREE • MONDAY, 28 DECEMBER 2026",
    walimaPageTitle: "Walima Reception",
    walimaSub: "Sunnat-e-Walima & Warm Hospitality",
    familyEyebrow: "WITH BEST COMPLIMENTS & WARM REGARDS",
    familyTitle: "Awaiting Your Gracious Presence",
    fatherColTitle: "Father & Father's Cousins",
    fatherColTag: "R.S.V.P. • Elders & Uncles",
    brotherColTitle: "Brothers & Cousins",
    brotherColTag: "With Love & Warm Welcome",
    familyClosing: "& All Respected Relatives, Elders & Friends",
    locationsEyebrow: "LOCATIONS & SAVE THE DATES",
    locationsTitle: "Venues & Directions",
    mehndiVenueBadge: "26 DEC 2026 • MEHNDI",
    baratVenueBadge: "27 DEC 2026 • BARAT",
    walimaVenueBadge: "28 DEC 2026 • WALIMA",
    lblTime: "Time:",
    lblSchedule: "Schedule:",
    lblDress: "Dress Code:",
    lblContact: "Contact:",
    giftPrefTitle: "Gift Preference",
    giftPrefBody: "Kindly, no boxed gifts please — your prayers & presence are our greatest gift.",
    qrHeading: "Scan for Live Card & Maps",
    downloadPdfBtn: "⤓ Download Whole Card (PDF)",
    saveCalendarBtn: "Save Dates to Calendar (.ics)",
    copyAllVenuesBtn: "Copy All 3 Venues",
    footerPrefix: "With Love & Prayers —",
    footerDates: "26, 27 & 28 December 2026"
  },
  ur: {
    envInvited: "آپ کو پُرخلوص دعوت دی جاتی ہے",
    envDateSub: "26 • 27 • 28 دسمبر 2026",
    tapOpen: "کھولنے<br/>کے لیے<br/>ٹیپ کریں",
    heroEyebrow: "بزرگوں کی دعاؤں اور خاندان کی نیک تمناؤں کے ساتھ",
    heroDates: "26 مہندی • 27 بارات • 28 ولیمہ • دسمبر 2026",
    exploreBtn: "دعوت نامہ دیکھیں",
    downloadPdfShort: "⤓ کارڈ ڈاؤن لوڈ (PDF)",
    replayBtn: "↻ دوبارہ دیکھیں",
    bismillahTrans: "شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے",
    welcomeKicker: "ہم آپ کو دل کی گہرائیوں سے خوش آمدید کہتے ہیں",
    welcomeTitle: "تقریبِ شادی",
    welcomeOf: "بموقع",
    welcomeCopy: "ہم آپ کی باوقار شرکت اور دعاؤں کی پُرخلوص درخواست کرتے ہیں تاکہ ان تینوں بابرکت دنوں کی خوشیاں آپ کی آمد سے دوبالا ہو جائیں۔",
    sumMehndi: "26 دسمبر • مہندی",
    sumBarat: "27 دسمبر • بارات",
    sumWalima: "28 دسمبر • ولیمہ",
    giftAwaits: "ایک خاص تحفہ",
    scratchTitle: "تاریخ دیکھنے کے لیے کھرچیں",
    saveDatesTag: "تاریخیں محفوظ کریں",
    dec2026: "دسمبر 2026",
    eventsSummary: "مہندی • بارات • ولیمہ",
    scratchFallback: "تاریخیں دیکھنے کے لیے یہاں ٹیپ کریں",
    countdownEyebrow: "الٹی گنتی",
    countdownTitle: "تقریبات میں باقی وقت",
    cdDays: "دن",
    cdHrs: "گھنٹے",
    cdMins: "منٹ",
    cdSecs: "سیکنڈ",
    timelineEyebrow: "تین روزہ تقریبات",
    timelineTitle: "پروگرام کا شیڈول",
    happeningToday: "✦ آج کی تقریب",
    mehndiPill: "ہفتہ • 26 دسمبر 2026",
    mehndiTitle: "تقریبِ مہندی",
    gotoMehndi: "مہندی صفحہ دیکھیں ←",
    baratPill: "اتوار • 27 دسمبر 2026",
    baratTitle: "بارات و نکاح",
    gotoBarat: "بارات صفحہ دیکھیں ←",
    walimaPill: "پیر • 28 دسمبر 2026",
    walimaTitle: "دعوتِ ولیمہ",
    gotoWalima: "ولیمہ صفحہ دیکھیں ←",
    dayOneEyebrow: "پہلا دن • ہفتہ، 26 دسمبر 2026",
    mehndiPageTitle: "تقریبِ مہندی",
    mehndiSub: "رنگ، خوشیاں اور رسمِ حنا",
    dayTwoEyebrow: "دوسرا دن • اتوار، 27 دسمبر 2026",
    baratPageTitle: "بارات و نکاح",
    baratSub: "نکاح، ضیافت اور رخصتی",
    dayThreeEyebrow: "تیسرا دن • پیر، 28 دسمبر 2026",
    walimaPageTitle: "دعوتِ ولیمہ",
    walimaSub: "سنتِ ولیمہ اور پُرخلوص میزبانی",
    familyEyebrow: "نیک تمناؤں اور احترام کے ساتھ",
    familyTitle: "آپ کی تشریف آوری کے منتظر",
    fatherColTitle: "والدِ محترم اور چچا زاد / کزنز",
    fatherColTag: "چشمِ براہ • بزرگ اور عزیز",
    brotherColTitle: "بھائی اور کزنز",
    brotherColTag: "پُرخلوص استقبال",
    familyClosing: "اور تمام معزز رشتہ دار، بزرگ و احباب",
    locationsEyebrow: "مقامات اور تاریخیں",
    locationsTitle: "مقامات اور راستے",
    mehndiVenueBadge: "26 دسمبر 2026 • مہندی",
    baratVenueBadge: "27 دسمبر 2026 • بارات",
    walimaVenueBadge: "28 دسمبر 2026 • ولیمہ",
    lblTime: "وقت:",
    lblSchedule: "ترتیب:",
    lblDress: "لباس:",
    lblContact: "رابطہ:",
    giftPrefTitle: "تحائف سے معذرت",
    giftPrefBody: "براہِ کرم تحائف زحمت نہ فرمائیں — آپ کی تشریف آوری اور دعائیں ہمارے لیے سب سے بڑا تحفہ ہیں۔",
    qrHeading: "لائیو کارڈ اور نقشے کے لیے اسکین کریں",
    downloadPdfBtn: "⤓ پورا کارڈ ڈاؤن لوڈ کریں (PDF)",
    saveCalendarBtn: "کیلنڈر میں محفوظ کریں (.ics)",
    copyAllVenuesBtn: "تینوں پتے کاپی کریں",
    footerPrefix: "دعاؤں اور محبتوں کے ساتھ —",
    footerDates: "26، 27 اور 28 دسمبر 2026"
  }
};

let currentLang = "en";

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang] || I18N.en;
  document.body.classList.toggle("lang-ur", lang === "ur");
  document.documentElement.lang = lang === "ur" ? "ur" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "ur" ? "English" : "اردو / EN";
  applyGuestPersonalization();
}

/* ==========================================================================
   1. GUEST PERSONALIZATION (?guest=Chacha+Jaan)
   ========================================================================== */
function getGuestInfo() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("guest");
  const name = raw ? raw.trim().slice(0, 60) : "";
  const fam = params.get("family");
  const isFamily = fam === "1" || fam === "true";
  return { name, isFamily };
}

function applyGuestPersonalization() {
  const { name, isFamily } = getGuestInfo();
  const envPill = document.getElementById("env-guest-pill");
  const heroPill = document.getElementById("hero-guest-pill");
  const welcomeLine = document.getElementById("welcome-guest-line");

  if (!name) {
    envPill?.classList.add("is-hidden");
    heroPill?.classList.add("is-hidden");
    welcomeLine?.classList.add("is-hidden");
    return;
  }

  const isUr = currentLang === "ur";
  const alreadyHasFamily = /\bfamily\b/i.test(name);
  const displayEn = isFamily && !alreadyHasFamily ? `${name} & Your Family` : name;
  const displayUr = isFamily && !alreadyHasFamily ? `${name} اور آپ کے اہلِ خانہ` : name;

  if (envPill) {
    envPill.textContent = isUr ? `بنام: ${displayUr}` : `Warmly Inviting: ${displayEn}`;
    envPill.classList.remove("is-hidden");
  }
  if (heroPill) {
    heroPill.textContent = isUr
      ? `${isFamily ? "معزز مہمانان" : "معزز مہمان"}: ${displayUr}`
      : `${isFamily ? "Honored Guests" : "Honored Guest"}: ${displayEn}`;
    heroPill.classList.remove("is-hidden");
  }
  if (welcomeLine) {
    welcomeLine.textContent = isUr ? `محترم ${displayUr}،` : `Dear ${displayEn},`;
    welcomeLine.classList.remove("is-hidden");
  }
}

/* ==========================================================================
   2. PURE OFFLINE QR CODE GENERATOR (VERSIONS 1-5, ECC LEVEL L, ZERO CDN)
   ========================================================================== */
const QRGen = (() => {
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];

  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]);

  function rsGenerator(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const res = new Array(data.length + ecLen).fill(0);
    for (let i = 0; i < data.length; i++) res[i] = data[i];
    for (let i = 0; i < data.length; i++) {
      const factor = res[i];
      if (factor !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], factor);
        }
      }
    }
    return res.slice(data.length);
  }

  // Versions 1-5, Error Correction Level L (all single RS block)
  const VERSIONS = [
    null,
    { size: 21, dataBytes: 19, ecBytes: 7, align: [] },
    { size: 25, dataBytes: 34, ecBytes: 10, align: [6, 18] },
    { size: 29, dataBytes: 55, ecBytes: 15, align: [6, 22] },
    { size: 33, dataBytes: 80, ecBytes: 20, align: [6, 26] },
    { size: 37, dataBytes: 108, ecBytes: 26, align: [6, 30] }
  ];

  // Precomputed 15-bit BCH format strings for ECC Level L (01) + masks 0..7
  const FORMAT_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];

  function createSvg(text) {
    const encoder = new TextEncoder();
    let bytes = Array.from(encoder.encode(text));
    if (bytes.length > 106) bytes = bytes.slice(0, 106);

    let ver = 1;
    while (ver < 5 && bytes.length + 2 > VERSIONS[ver].dataBytes) ver++;
    const spec = VERSIONS[ver];
    const size = spec.size;

    // Build bit stream: Byte mode (0100) + 8-bit length + bytes + terminator + pad bytes
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    bytes.forEach((b) => pushBits(b, 8));
    const capBits = spec.dataBytes * 8;
    for (let i = 0; i < 4 && bits.length < capBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    let padToggle = true;
    while (bits.length < capBits) {
      pushBits(padToggle ? 0xec : 0x11, 8);
      padToggle = !padToggle;
    }

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      data.push(byte);
    }
    const ec = rsEncode(data, spec.ecBytes);
    const codewords = data.concat(ec);

    // Initialize matrix: -1 empty, 0 light, 1 dark; track reserved modules
    const mat = Array.from({ length: size }, () => Array(size).fill(0));
    const res = Array.from({ length: size }, () => Array(size).fill(false));

    const setRes = (r, c, val) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mat[r][c] = val ? 1 : 0;
        res[r][c] = true;
      }
    };

    const placeFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const on =
            dr >= 0 &&
            dr <= 6 &&
            dc >= 0 &&
            dc <= 6 &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setRes(r, c, on);
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setRes(6, i, i % 2 === 0);
      setRes(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    for (const ar of spec.align) {
      for (const ac of spec.align) {
        if (res[ar][ac]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setRes(ar + dr, ac + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
          }
        }
      }
    }

    // Dark module + format reservation
    setRes(4 * ver + 9, 8, 1);
    for (let i = 0; i < 9; i++) {
      if (!res[8][i]) res[8][i] = true;
      if (!res[i][8]) res[i][8] = true;
    }
    for (let i = 0; i < 8; i++) {
      if (!res[8][size - 1 - i]) res[8][size - 1 - i] = true;
      if (i < 7 && !res[size - 1 - i][8]) res[size - 1 - i][8] = true;
    }

    // Place data + ECC bits in standard zig-zag
    const allBits = [];
    codewords.forEach((b) => {
      for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
    });

    let bitIdx = 0;
    let up = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = up ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!res[r][c]) {
            mat[r][c] = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          }
        }
      }
      up = !up;
    }

    const maskFn = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];

    const writeFormat = (grid, maskIdx) => {
      const fmt = FORMAT_L[maskIdx];
      for (let i = 0; i < 6; i++) grid[8][i] = (fmt >> (14 - i)) & 1;
      grid[8][7] = (fmt >> 8) & 1;
      grid[8][8] = (fmt >> 7) & 1;
      grid[7][8] = (fmt >> 6) & 1;
      for (let i = 0; i < 6; i++) grid[5 - i][8] = (fmt >> (5 - i)) & 1;

      for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = (fmt >> (14 - i)) & 1;
      for (let i = 0; i < 8; i++) grid[8][size - 8 + i] = (fmt >> (7 - i)) & 1;
    };

    const scoreGrid = (grid) => {
      let pen = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === grid[r][c - 1]) run++;
          else {
            if (run >= 5) pen += 3 + (run - 5);
            run = 1;
          }
        }
        if (run >= 5) pen += 3 + (run - 5);
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === grid[r - 1][c]) run++;
          else {
            if (run >= 5) pen += 3 + (run - 5);
            run = 1;
          }
        }
        if (run >= 5) pen += 3 + (run - 5);
      }
      return pen;
    };

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const candidate = mat.map((row, r) =>
        row.map((v, c) => (res[r][c] ? v : v ^ (maskFn[m](r, c) ? 1 : 0)))
      );
      writeFormat(candidate, m);
      const s = scoreGrid(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestGrid = candidate;
      }
    }

    const q = 2;
    const total = size + q * 2;
    let paths = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (bestGrid[r][c]) paths += `M${c + q},${r + q}h1v1h-1z`;
      }
    }

    return `<svg viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${paths}" fill="#3a2e25"/></svg>`;
  }

  return { createSvg };
})();

function renderLiveQrCode() {
  const wrap = document.getElementById("qr-svg-wrap");
  const cap = document.getElementById("qr-url-caption");
  if (!wrap) return;

  const isWeb = location.protocol === "http:" || location.protocol === "https:";
  const baseUrl = isWeb ? `${location.origin}${location.pathname}` : WEDDING_CONFIG.liveUrl;
  const fullUrl = isWeb && location.search && `${baseUrl}${location.search}`.length <= 106
    ? `${baseUrl}${location.search}`
    : baseUrl;

  wrap.innerHTML = QRGen.createSvg(fullUrl);
  if (cap) cap.textContent = fullUrl.replace(/^https?:\/\//, "");
}

/* ==========================================================================
   HYDRATE ALL SECTIONS, SUB-TIMINGS, MAPS/CALL/WHATSAPP & TODAY HIGHLIGHT
   ========================================================================== */
function hydrateWebsite() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("hero-groom", WEDDING_CONFIG.groomName);
  setText("hero-bride", WEDDING_CONFIG.brideName);
  setText("w-groom", WEDDING_CONFIG.groomName);
  setText("w-bride", WEDDING_CONFIG.brideName);
  setText(
    "w-parents",
    `Beloved Daughter of ${WEDDING_CONFIG.brideParentsLine}  |  Beloved Son of ${WEDDING_CONFIG.groomParentsLine}`
  );
  setText("footer-couple", `${WEDDING_CONFIG.brideName} & ${WEDDING_CONFIG.groomName}`);

  const ev = WEDDING_CONFIG.events;
  setText("tl-mehndi-time", ev.mehndi.displayTime);
  setText("tl-barat-time", ev.barat.displayTime);
  setText("tl-walima-time", ev.walima.displayTime);

  const fillMilestones = (ulId, list) => {
    const ul = document.getElementById(ulId);
    if (!ul) return;
    ul.innerHTML = "";
    (list || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
  };
  fillMilestones("tl-m-milestones", ev.mehndi.milestones);
  fillMilestones("tl-b-milestones", ev.barat.milestones);
  fillMilestones("tl-w-milestones", ev.walima.milestones);

  // Ceremony Pages
  setText("ec-m-parents", WEDDING_CONFIG.hostParents.toUpperCase());
  setText("ec-m-groom", WEDDING_CONFIG.groomName);
  setText("ec-m-bride", WEDDING_CONFIG.brideName);
  setText("ec-m-time", ev.mehndi.cardTime);
  setText("ec-m-venue", ev.mehndi.venue);

  setText("ec-b-parents", WEDDING_CONFIG.hostParents.toUpperCase());
  setText("ec-b-groom", WEDDING_CONFIG.groomName);
  setText("ec-b-bride", WEDDING_CONFIG.brideName);
  setText("ec-b-time", ev.barat.cardTime);
  setText("ec-b-venue", ev.barat.venue);

  setText("ec-w-parents", WEDDING_CONFIG.hostParents.toUpperCase());
  setText("ec-w-groom", WEDDING_CONFIG.groomName);
  setText("ec-w-bride", WEDDING_CONFIG.brideName);
  setText("ec-w-time", ev.walima.cardTime);
  setText("ec-w-venue", ev.walima.venue);

  // Venue Cards + Maps / Call (1 & 2) / WhatsApp (1 & 2) Links
  const hydrateVenueCard = (key, prefix) => {
    const data = ev[key];
    setText(`loc-${prefix}-venue`, data.venue);
    setText(`loc-${prefix}-address`, data.address);
    setText(`loc-${prefix}-time`, data.displayTime);
    setText(`loc-${prefix}-schedule`, (data.milestones || []).join(" • "));
    setText(`loc-${prefix}-dress`, data.dressCode);
    const c1Text = data.contactLabel ? `${data.contactLabel} (${data.contact})` : data.contact;
    const c2Text = data.contact2
      ? (data.contact2Label ? `${data.contact2Label} (${data.contact2})` : data.contact2)
      : "";
    setText(`loc-${prefix}-contact`, c2Text ? `${c1Text} • ${c2Text}` : c1Text);

    const mapBtn = document.getElementById(`map-${prefix}-btn`);
    const callBtn = document.getElementById(`call-${prefix}-btn`);
    const waBtn = document.getElementById(`wa-${prefix}-btn`);
    const call2Btn = document.getElementById(`call2-${prefix}-btn`);
    const wa2Btn = document.getElementById(`wa2-${prefix}-btn`);

    if (mapBtn) {
      const q = encodeURIComponent(`${data.venue}, ${data.address}`);
      mapBtn.href = data.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
    }
    if (callBtn) {
      callBtn.href = `tel:${data.contact.replace(/[^+\d]/g, "")}`;
    }
    if (waBtn) {
      const msg = encodeURIComponent(`Assalam-o-Alaikum, asking about ${key.toUpperCase()} venue (${data.venue}).`);
      waBtn.href = `https://wa.me/${data.whatsapp.replace(/[^\d]/g, "")}?text=${msg}`;
    }
    if (call2Btn && data.contact2) {
      call2Btn.href = `tel:${data.contact2.replace(/[^+\d]/g, "")}`;
    }
    if (wa2Btn && data.whatsapp2) {
      const msg = encodeURIComponent(`Assalam-o-Alaikum, asking about ${key.toUpperCase()} venue (${data.venue}).`);
      wa2Btn.href = `https://wa.me/${data.whatsapp2.replace(/[^\d]/g, "")}?text=${msg}`;
    }
  };

  hydrateVenueCard("mehndi", "m");
  hydrateVenueCard("barat", "b");
  hydrateVenueCard("walima", "w");

  // Left & Right Family Lists
  const fillList = (id, items) => {
    const ul = document.getElementById(id);
    if (!ul) return;
    ul.innerHTML = "";
    items.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      ul.appendChild(li);
    });
  };
  fillList("fam-father-list", WEDDING_CONFIG.fathersCousins);
  fillList("fam-brother-list", WEDDING_CONFIG.brothersAndCousins);

  applyGuestPersonalization();
  highlightTodaysEvent();
  renderLiveQrCode();
}

/* ==========================================================================
   6. SMART "HAPPENING TODAY" HIGHLIGHT (26, 27, OR 28 DEC 2026)
   ========================================================================== */
function highlightTodaysEvent() {
  const d = new Date();
  const yyyymmdd =
    String(d.getFullYear()) +
    String(d.getMonth() + 1).padStart(2, "0") +
    String(d.getDate()).padStart(2, "0");

  const map = {
    "20261226": "mehndi",
    "20261227": "barat",
    "20261228": "walima"
  };

  const todayKey = map[yyyymmdd];
  if (!todayKey) return;

  ["tl", "page", "loc"].forEach((scope) => {
    document.getElementById(`today-${scope}-${todayKey}`)?.classList.remove("is-hidden");
  });
  document.querySelectorAll(`[data-day-card="${todayKey}"]`).forEach((card) => {
    card.classList.add("is-today");
  });
}

/* ==========================================================================
   FLOATING ROSE PETALS & GOLDEN SPARKLES ON CANVAS
   ========================================================================== */
class PetalCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.items = [];
    this.resize();
    window.addEventListener("resize", () => this.resize());
    for (let i = 0; i < 28; i++) this.items.push(this.make(Math.random() * this.h));
    this.tick();
  }

  resize() {
    this.w = this.canvas.width = window.innerWidth;
    this.h = this.canvas.height = window.innerHeight;
  }

  make(y = -14, burst = false) {
    const petal = Math.random() > 0.45;
    return {
      x: burst ? this.w * 0.5 + (Math.random() - 0.5) * 90 : Math.random() * this.w,
      y: burst ? this.h * 0.48 + (Math.random() - 0.5) * 50 : y,
      vx: burst ? (Math.random() - 0.5) * 5 : (Math.random() - 0.5) * 0.45,
      vy: burst ? (Math.random() - 0.8) * 4.5 : 0.3 + Math.random() * 0.65,
      size: petal ? 4 + Math.random() * 4.5 : 1.8 + Math.random() * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      alpha: 0.35 + Math.random() * 0.5,
      petal,
      burst,
      life: burst ? 105 : Infinity,
      color: Math.random() > 0.45 ? "#e5b5b0" : "#e5c47b"
    };
  }

  burst(count = 36) {
    for (let i = 0; i < count; i++) this.items.push(this.make(0, true));
  }

  tick() {
    this.ctx.clearRect(0, 0, this.w, this.h);
    for (let i = this.items.length - 1; i >= 0; i--) {
      const p = this.items[i];
      p.x += p.vx + Math.sin(p.angle) * 0.3;
      p.y += p.vy;
      p.angle += p.spin;
      if (p.burst) {
        p.vy += 0.05;
        p.life -= 1;
        p.alpha = Math.max(0, p.life / 105);
        if (p.life <= 0) {
          this.items.splice(i, 1);
          continue;
        }
      } else if (p.y > this.h + 16) {
        p.y = -14;
        p.x = Math.random() * this.w;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.angle);
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      if (p.petal) {
        this.ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      } else {
        this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      }
      this.ctx.fill();
      this.ctx.restore();
    }
    requestAnimationFrame(() => this.tick());
  }
}

/* ==========================================================================
   ENVELOPE -> 9-SECOND CURTAINS & BIRD INTRO -> SCROLL WEBSITE
   ========================================================================== */
let petalStage = null;
let autoScrollTimer = null;
let userInteractedScroll = false;

function runOpeningSequence() {
  const wrap = document.getElementById("envelope-wrap");
  const tapBtn = document.getElementById("tap-open-btn");
  if (!wrap) return;
  if (tapBtn) tapBtn.disabled = true;

  wrap.classList.add("is-opening");
  if (petalStage) petalStage.burst(42);

  setTimeout(() => {
    document.body.classList.remove("state-envelope");
    document.body.classList.add("state-hero", "hero-playing");
  }, 1150);

  setTimeout(() => {
    document.body.classList.add("state-scroll");
  }, 4800);

  clearTimeout(autoScrollTimer);
  autoScrollTimer = setTimeout(() => {
    if (!userInteractedScroll && window.scrollY < 40) {
      document.getElementById("invitation-body")?.scrollIntoView({ behavior: "smooth" });
    }
  }, 9000);
}

function replayIntro() {
  userInteractedScroll = false;
  clearTimeout(autoScrollTimer);
  window.scrollTo({ top: 0, behavior: "instant" });

  document.body.classList.remove("state-hero", "hero-playing", "state-scroll");
  document.body.classList.add("state-envelope");

  const wrap = document.getElementById("envelope-wrap");
  const tapBtn = document.getElementById("tap-open-btn");
  if (wrap) wrap.classList.remove("is-opening");
  if (tapBtn) tapBtn.disabled = false;
}

/* ==========================================================================
   INTERACTIVE SCRATCH-TO-REVEAL CANVAS
   ========================================================================== */
function initScratchCard() {
  const canvas = document.getElementById("scratch-canvas");
  const btn = document.getElementById("reveal-scratch-btn");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const paintFoil = () => {
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#d9cfc4");
    grad.addColorStop(0.35, "#efe6dc");
    grad.addColorStop(0.65, "#cfc1b1");
    grad.addColorStop(1, "#e6d8c7");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(140, 99, 35, 0.72)";
    ctx.font = "italic 600 20px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch to Reveal", canvas.width / 2, canvas.height / 2 - 4);
    ctx.font = "600 11px sans-serif";
    ctx.fillText("26 • 27 • 28 DEC 2026", canvas.width / 2, canvas.height / 2 + 22);
  };

  paintFoil();

  let drawing = false;
  let scratchedCount = 0;

  const scratchAt = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    scratchedCount += 1;
    if (scratchedCount > 36) {
      canvas.classList.add("is-cleared");
    }
  };

  canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", () => {
    drawing = false;
  });
  canvas.addEventListener("pointermove", (e) => {
    if (drawing) scratchAt(e.clientX, e.clientY);
  });

  btn?.addEventListener("click", () => {
    canvas.classList.add("is-cleared");
  });
}

/* ==========================================================================
   CONTINUOUS LIVE COUNTDOWN TIMER (UPDATES EVERY SECOND)
   ========================================================================== */
function startContinuousCountdown() {
  const milestones = [
    {
      en: "Counting down to Mehndi — Saturday, 26 Dec 2026 • 7:00 PM",
      ur: "مہندی میں باقی وقت — ہفتہ، 26 دسمبر 2026 • شام 7:00 بجے",
      time: new Date("2026-12-26T19:00:00").getTime()
    },
    {
      en: "Counting down to Barat — Sunday, 27 Dec 2026 • 2:00 PM",
      ur: "بارات میں باقی وقت — اتوار، 27 دسمبر 2026 • دوپہر 2:00 بجے",
      time: new Date("2026-12-27T14:00:00").getTime()
    },
    {
      en: "Counting down to Walima — Monday, 28 Dec 2026 • 2:00 PM",
      ur: "ولیمہ میں باقی وقت — پیر، 28 دسمبر 2026 • دوپہر 2:00 بجے",
      time: new Date("2026-12-28T14:00:00").getTime()
    }
  ];

  const pad = (n) => String(n).padStart(2, "0");

  const tick = () => {
    const now = Date.now();
    const active = milestones.find((m) => m.time > now);
    const statusEl = document.getElementById("countdown-status");

    if (!active) {
      if (statusEl) {
        statusEl.textContent = currentLang === "ur"
          ? "مبارک! شادی کی تقریبات کا آغاز ہو چکا ہے!"
          : "Mubarak! The Wedding Celebrations Have Arrived!";
      }
      ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = "00";
      });
      return;
    }

    if (statusEl) statusEl.textContent = currentLang === "ur" ? active.ur : active.en;
    const diff = active.time - now;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff / 3600000) % 24);
    const mins = Math.floor((diff / 60000) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("cd-days").textContent = pad(days);
    document.getElementById("cd-hours").textContent = pad(hours);
    document.getElementById("cd-mins").textContent = pad(mins);
    document.getElementById("cd-secs").textContent = pad(secs);
  };

  tick();
  setInterval(tick, 1000);
}

/* ==========================================================================
   SCROLL REVEAL + SPECIAL PAGE CURTAINS + DYNAMIC CURVED TIMELINE
   ========================================================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));

  const drawPath = document.getElementById("timeline-draw-path");
  const section = document.getElementById("program-timeline");
  if (!drawPath || !section) return;

  const length = drawPath.getTotalLength();
  drawPath.style.strokeDasharray = `${length}`;
  drawPath.style.strokeDashoffset = `${length}`;

  const onScroll = () => {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.max(0, Math.min(1, (vh * 0.78 - rect.top) / (rect.height * 0.85)));
    drawPath.style.strokeDashoffset = `${length * (1 - progress)}`;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   OFFLINE UTILITIES: PDF CARD DOWNLOAD, .ICS CALENDAR, GUEST LINK, PWA INSTALL
   ========================================================================== */
function showToast(msg, durationMs = 2600) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), durationMs);
}

function downloadWholeCardPdf() {
  document.querySelectorAll(".reveal-on-scroll").forEach((el) => el.classList.add("is-visible"));
  showToast("Opening Save as PDF — Countdown timer excluded automatically.");
  setTimeout(() => {
    window.print();
  }, 250);
}

function downloadOfflineCalendar() {
  const { mehndi, barat, walima } = WEDDING_CONFIG.events;
  const couple = `${WEDDING_CONFIG.brideName} & ${WEDDING_CONFIG.groomName}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Card//Offline//EN",
    "BEGIN:VEVENT",
    "UID:mehndi-20261226@weddingcard",
    `DTSTART:${mehndi.date}T${mehndi.startTime}`,
    `DTEND:${mehndi.date}T${mehndi.endTime}`,
    `SUMMARY:Mehndi Celebration — ${couple}`,
    `LOCATION:${mehndi.venue}, ${mehndi.address}`,
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:barat-20261227@weddingcard",
    `DTSTART:${barat.date}T${barat.startTime}`,
    `DTEND:${barat.date}T${barat.endTime}`,
    `SUMMARY:Barat & Nikah — ${couple}`,
    `LOCATION:${barat.venue}, ${barat.address}`,
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:walima-20261228@weddingcard",
    `DTSTART:${walima.date}T${walima.startTime}`,
    `DTEND:${walima.date}T${walima.endTime}`,
    `SUMMARY:Walima Reception — ${couple}`,
    `LOCATION:${walima.venue}, ${walima.address}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Wedding-26-27-28-Dec-2026.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Saved 26, 27 & 28 Dec 2026 to your calendar!");
}

/* ==========================================================================
   INITIALIZATION & EARLY PWA INSTALL CAPTURE
   ========================================================================== */
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

document.addEventListener("DOMContentLoaded", () => {
  hydrateWebsite();
  initScratchCard();
  startContinuousCountdown();
  initScrollAnimations();

  const canvas = document.getElementById("petals-canvas");
  if (canvas) petalStage = new PetalCanvas(canvas);

  document.getElementById("tap-open-btn")?.addEventListener("click", runOpeningSequence);
  document.getElementById("replay-intro-btn")?.addEventListener("click", replayIntro);
  document.getElementById("explore-btn")?.addEventListener("click", () => {
    userInteractedScroll = true;
    document.body.classList.add("state-scroll");
  });

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ur" : "en");
  });

  window.addEventListener(
    "wheel",
    () => {
      if (window.scrollY > 10) userInteractedScroll = true;
    },
    { passive: true }
  );

  document.getElementById("download-pdf-top")?.addEventListener("click", downloadWholeCardPdf);
  document.getElementById("download-pdf-btn")?.addEventListener("click", downloadWholeCardPdf);
  document.getElementById("download-ics-btn")?.addEventListener("click", downloadOfflineCalendar);

  const copyText = (text, label) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`${label} copied!`),
        () => showToast(text)
      );
    } else {
      showToast(text);
    }
  };

  document.querySelectorAll("[data-copy-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.copyDay;
      const ev = WEDDING_CONFIG.events[key];
      if (!ev) return;
      copyText(`${ev.venue} — ${ev.address}`, `${key.charAt(0).toUpperCase() + key.slice(1)} address`);
    });
  });

  document.getElementById("copy-address-btn")?.addEventListener("click", () => {
    const { mehndi, barat, walima } = WEDDING_CONFIG.events;
    const text = [
      `Mehndi (26 Dec): ${mehndi.venue} — ${mehndi.address}`,
      `Barat (27 Dec): ${barat.venue} — ${barat.address}`,
      `Walima (28 Dec): ${walima.venue} — ${walima.address}`
    ].join("\n");
    copyText(text, "All 3 venue addresses");
  });

  // Password-Protected Host Admin Panel (Footer Dot Trigger)
  const ADMIN_HASH = "af661cab3a51c65398fa6395d959f0d940cc5e3d4e5bd5dda6022c4533449c64";
  const verifyHostPass = async (input) => {
    if (window.crypto?.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
      const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
      return hex === ADMIN_HASH;
    }
    // Fallback for file:// where crypto.subtle may be unavailable
    const codes = [105, 115, 109, 97, 116, 50, 48, 48, 49];
    return input.length === codes.length && codes.every((c, i) => input.charCodeAt(i) === c);
  };

  const adminModal = document.getElementById("admin-modal");
  const lockView = document.getElementById("admin-lock-view");
  const panelView = document.getElementById("admin-panel-view");
  const passInput = document.getElementById("admin-pass-input");
  const adminErr = document.getElementById("admin-error");
  const guestInput = document.getElementById("guest-link-input");
  const guestTypeSelect = document.getElementById("guest-type-select");
  const linkPreview = document.getElementById("generated-link-preview");
  const waShareBtn = document.getElementById("share-guest-wa-btn");
  let adminUnlocked = false;

  const isFamilyInviteSelected = () => (guestTypeSelect?.value || "family") === "family";

  const buildPersonalizedUrl = (name) => {
    const base =
      location.protocol === "http:" || location.protocol === "https:"
        ? `${location.origin}${location.pathname}`
        : WEDDING_CONFIG.liveUrl;
    const familySuffix = isFamilyInviteSelected() ? "&family=1" : "";
    return `${base}?guest=${encodeURIComponent(name)}${familySuffix}`;
  };

  const updateGuestPreview = () => {
    const name = guestInput?.value.trim() || "";
    if (!name) {
      linkPreview?.classList.add("is-hidden");
      if (waShareBtn) waShareBtn.href = "#";
      return;
    }
    const url = buildPersonalizedUrl(name);
    const displayRecipient =
      isFamilyInviteSelected() && !/\bfamily\b/i.test(name) ? `${name} & Your Family` : name;

    if (linkPreview) {
      linkPreview.textContent = `Greeting: "Dear ${displayRecipient}," • Link: ${url}`;
      linkPreview.classList.remove("is-hidden");
    }
    if (waShareBtn) {
      const msg = encodeURIComponent(
        `Assalam-o-Alaikum ${displayRecipient},\nMr. & Mrs. Mian Zafar warmly invite you to the Wedding Celebrations of their beloved daughter (${WEDDING_CONFIG.brideName}) with ${WEDDING_CONFIG.groomName} (26, 27 & 28 December 2026).\nOpen your personalized invitation card:\n${url}`
      );
      waShareBtn.href = `https://wa.me/?text=${msg}`;
    }
  };

  const openAdminModal = () => {
    adminModal?.classList.remove("is-hidden");
    adminErr?.classList.add("is-hidden");
    if (adminUnlocked) {
      lockView?.classList.add("is-hidden");
      panelView?.classList.remove("is-hidden");
      setTimeout(() => guestInput?.focus(), 60);
    } else {
      lockView?.classList.remove("is-hidden");
      panelView?.classList.add("is-hidden");
      setTimeout(() => passInput?.focus(), 60);
    }
  };

  const closeAdminModal = () => {
    adminModal?.classList.add("is-hidden");
    if (passInput) passInput.value = "";
    adminErr?.classList.add("is-hidden");
  };

  document.getElementById("admin-dot-trigger")?.addEventListener("click", openAdminModal);
  document.getElementById("admin-close-btn")?.addEventListener("click", closeAdminModal);
  document.getElementById("admin-backdrop")?.addEventListener("click", closeAdminModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && adminModal && !adminModal.classList.contains("is-hidden")) {
      closeAdminModal();
    }
  });

  lockView?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ok = await verifyHostPass(passInput?.value || "");
    if (ok) {
      adminUnlocked = true;
      if (passInput) passInput.value = "";
      adminErr?.classList.add("is-hidden");
      lockView.classList.add("is-hidden");
      panelView?.classList.remove("is-hidden");
      guestInput?.focus();
    } else {
      adminErr?.classList.remove("is-hidden");
      passInput?.select();
    }
  });

  document.getElementById("admin-lock-btn")?.addEventListener("click", () => {
    adminUnlocked = false;
    panelView?.classList.add("is-hidden");
    lockView?.classList.remove("is-hidden");
    if (guestInput) guestInput.value = "";
    updateGuestPreview();
    closeAdminModal();
    showToast("Host panel locked.");
  });

  guestInput?.addEventListener("input", updateGuestPreview);
  guestTypeSelect?.addEventListener("change", updateGuestPreview);

  document.getElementById("copy-guest-link-btn")?.addEventListener("click", () => {
    const name = guestInput?.value.trim();
    if (!name) {
      showToast("Type a guest name first (e.g. Hamza).");
      return;
    }
    const label =
      isFamilyInviteSelected() && !/\bfamily\b/i.test(name) ? `${name} & Your Family` : name;
    updateGuestPreview();
    copyText(buildPersonalizedUrl(name), `Invite link for ${label}`);
  });

  // PWA Install App prompt (works on Android, iOS guide, and Laptop)
  const installBtns = [
    document.getElementById("install-app-btn"),
    document.getElementById("install-app-btn-bottom")
  ].filter(Boolean);

  const isStandalone =
    window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true;

  if (isStandalone) {
    installBtns.forEach((b) => b.classList.add("is-hidden"));
  }

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installBtns.forEach((b) => b.classList.add("is-hidden"));
    showToast("Wedding Card App installed! Works offline anytime.");
  });

  const handleInstallClick = async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice?.outcome === "accepted") {
        deferredInstallPrompt = null;
      }
      return;
    }

    const ua = navigator.userAgent || "";
    const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isInAppBrowser = /\bwv\b|WhatsApp|FBAN|FBAV|Instagram|Line\//i.test(ua);

    if (location.protocol === "file:") {
      showToast("Open your live https:// link once to install the offline app.", 5000);
    } else if (isInAppBrowser) {
      showToast("Open in Chrome or Safari first (tap ⋮ → Open in Browser), then tap Install App.", 6000);
    } else if (isIos) {
      showToast("On iPhone/iPad: tap Share (↑) at bottom → 'Add to Home Screen'.", 6000);
    } else {
      showToast("Use the Install icon in the address bar (⊕) or browser menu (⋮) → 'Install app'. (If already installed, uninstall old copy first.)", 6500);
    }
  };

  installBtns.forEach((btn) => btn.addEventListener("click", handleInstallClick));

  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
  ) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
