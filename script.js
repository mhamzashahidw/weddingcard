/* ==========================================================================
   EASY CUSTOMIZATION CONFIG — EDIT YOUR REAL NAMES, VENUES & TIMINGS HERE
   ========================================================================== */
const WEDDING_CONFIG = {
  hostParents: "Mr. & Mrs. [Father's Name]",
  groomName: "[Groom Name]",
  brideName: "[Bride Name]",
  groomParentsLine: "Mr. & Mrs. [Father's Name]",
  brideParentsLine: "Mr. & Mrs. [Bride's Father Name]",

  events: {
    mehndi: {
      date: "20261225",
      startTime: "190000",
      endTime: "230000",
      displayTime: "7:00 PM Onwards",
      cardTime: "AT 7:00 PM",
      venue: "[Mehndi Lawn / Residence]",
      address: "[Mehndi Street / Sector, City Name]",
      dressCode: "Yellow & Green",
      contact: "+92 300 0000000"
    },
    barat: {
      date: "20261226",
      startTime: "193000",
      endTime: "233000",
      displayTime: "Reception 7:30 PM • Dinner 8:30 PM",
      cardTime: "AT 7:30 PM",
      venue: "[Royal Grand Marquee]",
      address: "[Main Boulevard, Phase / Area, City Name]",
      dressCode: "Traditional Formal",
      contact: "+92 300 0000000"
    },
    walima: {
      date: "20261227",
      startTime: "133000",
      endTime: "173000",
      displayTime: "1:30 PM Onwards",
      cardTime: "AT 1:30 PM",
      venue: "[Royal Banquet Hall]",
      address: "[Canal Road / Banquet Avenue, City Name]",
      dressCode: "Pastel / Formal Suit",
      contact: "+92 321 0000000"
    }
  },

  // LEFT COLUMN: Father & Father's Cousins / Elders
  fathersCousins: [
    "[Father's Name]",
    "[Uncle / Father's Cousin 1]",
    "[Uncle / Father's Cousin 2]",
    "[Uncle / Father's Cousin 3]",
    "[Uncle / Father's Cousin 4]",
    "[Uncle / Father's Cousin 5]"
  ],

  // RIGHT COLUMN: Brothers & Cousins
  brothersAndCousins: [
    "[Brother 1 Name]",
    "[Brother 2 Name]",
    "[Cousin 1 Name]",
    "[Cousin 2 Name]",
    "[Cousin 3 Name]",
    "[Cousin 4 Name]"
  ]
};

/* ==========================================================================
   HYDRATE ALL SECTIONS & ALL 3 SPECIAL CEREMONY PAGES FROM CONFIG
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
    `Beloved Son of ${WEDDING_CONFIG.groomParentsLine}  |  Daughter of ${WEDDING_CONFIG.brideParentsLine}`
  );
  setText("footer-couple", `${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`);

  setText("tl-mehndi-time", WEDDING_CONFIG.events.mehndi.displayTime);
  setText("tl-barat-time", WEDDING_CONFIG.events.barat.displayTime);
  setText("tl-walima-time", WEDDING_CONFIG.events.walima.displayTime);

  // Mehndi Page
  setText("ec-m-parents", WEDDING_CONFIG.hostParents.toUpperCase());
  setText("ec-m-groom", WEDDING_CONFIG.groomName);
  setText("ec-m-bride", WEDDING_CONFIG.brideName);
  setText("ec-m-time", WEDDING_CONFIG.events.mehndi.cardTime);
  setText("ec-m-venue", WEDDING_CONFIG.events.mehndi.venue);

  // Barat Page
  setText("ec-b-parents", WEDDING_CONFIG.hostParents.toUpperCase());
  setText("ec-b-groom", WEDDING_CONFIG.groomName);
  setText("ec-b-bride", WEDDING_CONFIG.brideName);
  setText("ec-b-time", WEDDING_CONFIG.events.barat.cardTime);
  setText("ec-b-venue", WEDDING_CONFIG.events.barat.venue);

  // Walima Page
  setText("ec-w-parents", WEDDING_CONFIG.hostParents.toUpperCase());
  setText("ec-w-groom", WEDDING_CONFIG.groomName);
  setText("ec-w-bride", WEDDING_CONFIG.brideName);
  setText("ec-w-time", WEDDING_CONFIG.events.walima.cardTime);
  setText("ec-w-venue", WEDDING_CONFIG.events.walima.venue);

  // Separate Venue & Directions Cards for All 3 Days
  const ev = WEDDING_CONFIG.events;
  setText("loc-m-venue", ev.mehndi.venue);
  setText("loc-m-address", ev.mehndi.address);
  setText("loc-m-time", ev.mehndi.displayTime);
  setText("loc-m-dress", ev.mehndi.dressCode);
  setText("loc-m-contact", ev.mehndi.contact);

  setText("loc-b-venue", ev.barat.venue);
  setText("loc-b-address", ev.barat.address);
  setText("loc-b-time", ev.barat.displayTime);
  setText("loc-b-dress", ev.barat.dressCode);
  setText("loc-b-contact", ev.barat.contact);

  setText("loc-w-venue", ev.walima.venue);
  setText("loc-w-address", ev.walima.address);
  setText("loc-w-time", ev.walima.displayTime);
  setText("loc-w-dress", ev.walima.dressCode);
  setText("loc-w-contact", ev.walima.contact);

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
    ctx.fillText("25 • 26 • 27 DEC 2026", canvas.width / 2, canvas.height / 2 + 22);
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
    { label: "Counting down to Mehndi — Friday, 25 Dec 2026 • 7:00 PM", time: new Date("2026-12-25T19:00:00").getTime() },
    { label: "Counting down to Barat — Saturday, 26 Dec 2026 • 7:30 PM", time: new Date("2026-12-26T19:30:00").getTime() },
    { label: "Counting down to Walima — Sunday, 27 Dec 2026 • 1:30 PM", time: new Date("2026-12-27T13:30:00").getTime() }
  ];

  const pad = (n) => String(n).padStart(2, "0");

  const tick = () => {
    const now = Date.now();
    const active = milestones.find((m) => m.time > now);
    const statusEl = document.getElementById("countdown-status");

    if (!active) {
      if (statusEl) statusEl.textContent = "Mubarak! The Wedding Celebrations Have Arrived!";
      ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = "00";
      });
      return;
    }

    if (statusEl) statusEl.textContent = active.label;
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
   OFFLINE UTILITIES: PDF CARD DOWNLOAD (NO COUNTDOWN), .ICS CALENDAR, ADDRESS
   ========================================================================== */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

function downloadWholeCardPdf() {
  // Ensure all sections & cards are visible before exporting to PDF
  document.querySelectorAll(".reveal-on-scroll").forEach((el) => el.classList.add("is-visible"));
  showToast("Opening Save as PDF — Countdown timer excluded automatically.");
  setTimeout(() => {
    window.print();
  }, 250);
}

function downloadOfflineCalendar() {
  const { mehndi, barat, walima } = WEDDING_CONFIG.events;
  const couple = `${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Card//Offline//EN",
    "BEGIN:VEVENT",
    "UID:mehndi-20261225@weddingcard",
    `DTSTART:${mehndi.date}T${mehndi.startTime}`,
    `DTEND:${mehndi.date}T${mehndi.endTime}`,
    `SUMMARY:Mehndi Celebration — ${couple}`,
    `LOCATION:${mehndi.venue}, ${mehndi.address}`,
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:barat-20261226@weddingcard",
    `DTSTART:${barat.date}T${barat.startTime}`,
    `DTEND:${barat.date}T${barat.endTime}`,
    `SUMMARY:Barat & Nikah — ${couple}`,
    `LOCATION:${barat.venue}, ${barat.address}`,
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:walima-20261227@weddingcard",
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
  a.download = "Wedding-25-26-27-Dec-2026.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Saved 25, 26 & 27 Dec 2026 to your calendar!");
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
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
      `Mehndi (25 Dec): ${mehndi.venue} — ${mehndi.address}`,
      `Barat (26 Dec): ${barat.venue} — ${barat.address}`,
      `Walima (27 Dec): ${walima.venue} — ${walima.address}`
    ].join("\n");
    copyText(text, "All 3 venue addresses");
  });

  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
  ) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
