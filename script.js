/* ==========================================================
   1. CONFIG — links left empty ("") are hidden automatically,
      so the site never shows a broken button.
   ========================================================== */
const CONFIG = {
  github: "",    // e.g. "https://github.com/your-username"
  linkedin: "",  // e.g. "https://www.linkedin.com/in/your-id"
  email: "vaishnaviph0103@gmail.com",
  resume: "Vaishnavi_HP_Resume.pdf"
};

/* ==========================================================
   2. PROJECTS — add a new object to this list to add a project.
      Optional fields are not shown when left empty:
      image, badge, highlights, github, demo.
   ========================================================== */
const PROJECTS = [
  {
    year: "2025",
    title: "MoodBot",
    subtitle: "AI-Powered Emotion Detection Chatbot",
    visual: "moodbot",
    image: "",
    badge: "",
    description:
      "A chatbot that recognises facial emotions in real time and adapts its replies to the user's mood.",
    tags: ["Python", "Flask", "OpenCV", "TensorFlow", "Cohere API", "HTML/CSS"],
    highlights: [
      "Real-time facial emotion recognition using OpenCV and a fine-tuned TensorFlow model",
      "Detected mood drives chatbot replies generated through the Cohere API",
      "Full pipeline built end to end (vision, inference, conversational AI and UI) on a Flask backend"
    ],
    github: "",
    demo: ""
  },
  {
    year: "2025",
    title: "TaskFlow Pro",
    subtitle: "Full-Stack Project Management App",
    visual: "taskflow",
    image: "",
    badge: "",
    description:
      "A full-stack project management app with role-based access and a polished, animated interface.",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Role-based access control (RBAC), JWT authentication and persistent login in Node.js/Express",
      "Onboarding flow that seeds demo data so new users can explore without risk",
      "Polished UI with dark mode and animated transitions"
    ],
    github: "",
    demo: ""
  },
  {
    year: "2026",
    title: "LASERPIX",
    subtitle: "Laser-Based Free-Space Optical Image Transfer",
    visual: "laser",
    image: "",
    badge: "Published research paper",
    description:
      "A laser link that sends image data as binary light pulses between two ESP8266 boards and rebuilds the image on the other side.",
    tags: ["ESP8266 NodeMCU", "Laser Module", "Photodiode + LM358 Op-Amp", "Arduino IDE"],
    highlights: [
      "Transmits image data as binary light pulses between two ESP8266 boards, with consistent image reconstruction",
      "Authored a research paper on the system architecture",
      "Resolved four distinct failure modes through hardware and timing tuning"
    ],
    github: "",
    demo: ""
  },
  {
    year: "2026",
    title: "Pixel OS Portfolio",
    subtitle: "Interactive Retro macOS-Style Website",
    visual: "pixel",
    image: "",
    badge: "",
    description:
      "An interactive retro macOS-style portfolio with draggable windows, a boot screen and custom pixel art.",
    tags: ["JavaScript", "HTML", "CSS"],
    highlights: [
      "Draggable windows, a boot screen and custom pixel art",
      "8-bit sound effects and a hidden \"Rejected Concepts\" easter egg"
    ],
    github: "",
    demo: "https://pixel-portfolio-154.preview.emergentagent.com"
  }
];

/* ---------- Inline illustrations (used when no screenshot is set) ---------- */
const FRAME = `<rect width="320" height="180" fill="#08080b"/>`;
const VISUALS = {
  moodbot: `<svg viewBox="0 0 320 180" role="img" aria-label="Face scan with chat reply">${FRAME}
    <g stroke="#9ba8ff" stroke-width="2" fill="none"><path d="M44 40v-14h14"/><path d="M146 40v-14h-14"/><path d="M44 140v14h14"/><path d="M146 140v14h-14"/></g>
    <ellipse cx="95" cy="90" rx="30" ry="38" fill="none" stroke="#3b3b4a" stroke-width="2"/>
    <circle cx="84" cy="82" r="3.5" fill="#c4b5fd"/><circle cx="106" cy="82" r="3.5" fill="#c4b5fd"/>
    <path d="M82 104q13 11 26 0" fill="none" stroke="#c4b5fd" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="44" y="89" width="102" height="2" fill="#9ba8ff" opacity=".7"><animate attributeName="y" values="38;142;38" dur="3.6s" repeatCount="indefinite"/></rect>
    <rect x="176" y="46" width="112" height="34" rx="12" fill="#14141b" stroke="#34343f"/>
    <rect x="190" y="58" width="60" height="5" rx="2.5" fill="#6b6b7c"/><rect x="190" y="68" width="38" height="5" rx="2.5" fill="#6b6b7c" opacity=".6"/>
    <rect x="196" y="96" width="92" height="34" rx="12" fill="#1a1c33" stroke="#9ba8ff"/>
    <rect x="210" y="108" width="52" height="5" rx="2.5" fill="#9ba8ff"/><rect x="210" y="118" width="34" height="5" rx="2.5" fill="#9ba8ff" opacity=".6"/>
  </svg>`,
  taskflow: `<svg viewBox="0 0 320 180" role="img" aria-label="Kanban board">${FRAME}
    <g fill="#101015" stroke="#26262f"><rect x="26" y="26" width="82" height="128" rx="10"/><rect x="119" y="26" width="82" height="128" rx="10"/><rect x="212" y="26" width="82" height="128" rx="10"/></g>
    <g fill="#34343f"><rect x="36" y="36" width="34" height="5" rx="2.5"/><rect x="129" y="36" width="34" height="5" rx="2.5"/><rect x="222" y="36" width="34" height="5" rx="2.5"/></g>
    <g fill="#1a1c33" stroke="#9ba8ff"><rect x="36" y="52" width="62" height="26" rx="7"/><rect x="129" y="52" width="62" height="26" rx="7"/></g>
    <g fill="#16161d" stroke="#34343f"><rect x="36" y="86" width="62" height="26" rx="7"/><rect x="129" y="86" width="62" height="26" rx="7" /><rect x="222" y="52" width="62" height="26" rx="7"/><rect x="222" y="86" width="62" height="26" rx="7"/></g>
    <circle cx="86" cy="65" r="4" fill="#c4b5fd"/><circle cx="179" cy="65" r="4" fill="#c4b5fd"/>
  </svg>`,
  laser: `<svg viewBox="0 0 320 180" role="img" aria-label="Laser beam between two boards">${FRAME}
    <rect x="24" y="62" width="62" height="56" rx="8" fill="#101015" stroke="#9ba8ff"/>
    <text x="55" y="95" text-anchor="middle" fill="#c7cdff" font-size="11" font-family="monospace">ESP8266</text>
    <rect x="234" y="62" width="62" height="56" rx="8" fill="#101015" stroke="#c4b5fd"/>
    <text x="265" y="95" text-anchor="middle" fill="#ddd6fe" font-size="11" font-family="monospace">ESP8266</text>
    <circle cx="94" cy="90" r="5" fill="#ff5a7a"/>
    <rect x="94" y="88" width="132" height="4" fill="#ff5a7a" opacity=".75"/>
    <rect x="226" y="80" width="6" height="20" rx="2" fill="#c4b5fd"/>
    <g fill="#ff5a7a"><rect x="120" y="86" width="6" height="8"><animate attributeName="opacity" values="1;0.1;1" dur="1.2s" repeatCount="indefinite"/></rect><rect x="150" y="86" width="6" height="8"><animate attributeName="opacity" values="0.1;1;0.1" dur="1.2s" repeatCount="indefinite"/></rect><rect x="180" y="86" width="6" height="8"><animate attributeName="opacity" values="1;0.1;1" dur="1.2s" repeatCount="indefinite"/></rect></g>
    <g fill="#9ba8ff" opacity=".55"><rect x="40" y="140" width="10" height="10"/><rect x="54" y="140" width="10" height="10" opacity=".4"/><rect x="68" y="140" width="10" height="10"/><rect x="250" y="140" width="10" height="10"/><rect x="264" y="140" width="10" height="10" opacity=".4"/><rect x="278" y="140" width="10" height="10"/></g>
  </svg>`,
  pixel: `<svg viewBox="0 0 320 180" role="img" aria-label="Retro desktop window">${FRAME}
    <rect x="46" y="28" width="170" height="108" fill="#101015" stroke="#c4b5fd" stroke-width="2"/>
    <rect x="46" y="28" width="170" height="16" fill="#1a1c33"/>
    <g fill="#c4b5fd"><rect x="54" y="33" width="6" height="6"/><rect x="64" y="33" width="6" height="6"/><rect x="74" y="33" width="6" height="6"/></g>
    <g fill="#34343f"><rect x="60" y="58" width="100" height="6"/><rect x="60" y="72" width="130" height="6"/><rect x="60" y="86" width="84" height="6"/></g>
    <rect x="60" y="104" width="30" height="16" fill="#9ba8ff"/>
    <rect x="150" y="62" width="130" height="86" fill="#14141b" stroke="#9ba8ff" stroke-width="2"/>
    <rect x="150" y="62" width="130" height="14" fill="#1a1c33"/>
    <g fill="#9ba8ff"><rect x="158" y="66" width="5" height="5"/><rect x="167" y="66" width="5" height="5"/></g>
    <g fill="#c4b5fd"><rect x="196" y="96" width="8" height="8"/><rect x="212" y="96" width="8" height="8"/><rect x="196" y="116" width="24" height="6"/></g>
  </svg>`
};

/* ==========================================================
   3. Rendering & behaviour (no need to edit below)
   ========================================================== */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Wire up configurable links; hide any that have no URL.
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  const value = CONFIG[key];
  if (!value) { el.classList.add("is-hidden"); return; }
  el.setAttribute("href", key === "email" ? `mailto:${value}` : value);
  if (key === "resume") el.setAttribute("download", "");
});

// Build project cards.
const grid = document.getElementById("projectGrid");
PROJECTS.forEach((p, i) => {
  const hasMore = p.highlights && p.highlights.length > 0;
  const media = p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.title)} preview" loading="lazy" />`
    : (VISUALS[p.visual] || "");
  const links = [
    p.github ? `<a class="btn btn--ghost btn--sm" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : "",
    p.demo ? `<a class="btn btn--primary btn--sm" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo</a>` : ""
  ].join("");

  const card = document.createElement("article");
  card.className = "project reveal";
  card.innerHTML = `
    <div class="project__media">${media}</div>
    <div class="project__body">
      <div class="project__meta"><span>${esc(p.year)}</span>${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}</div>
      <div>
        <h3>${esc(p.title)}</h3>
        <p class="project__desc">${esc(p.subtitle)}</p>
      </div>
      <p class="project__desc">${esc(p.description)}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${hasMore ? `
        <div class="project__more" id="more-${i}">
          <h4>Key features</h4>
          <ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        </div>
        <button class="project__toggle" aria-expanded="false" aria-controls="more-${i}">View details</button>` : ""}
      ${links ? `<div class="project__links">${links}</div>` : ""}
    </div>`;
  grid.appendChild(card);

  const btn = card.querySelector(".project__toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const open = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Hide details" : "View details";
    });
  }
});

// Profile photo fallback (shows initials if profile.jpg is missing).
const img = document.getElementById("profileImg");
if (img) {
  const frame = img.closest(".photo");
  const showFallback = () => frame.classList.add("no-photo");
  img.addEventListener("error", showFallback);
  if (img.complete && img.naturalWidth === 0) showFallback();
}

// Mobile menu.
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("navLinks");
const closeMenu = () => { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
menu.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

// Navbar background on scroll.
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Count-up numbers.
const countUp = (el) => {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const start = performance.now();
  const dur = 1200;
  const tick = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const statEls = document.querySelectorAll(".stat__num");
statEls.forEach((el) => { el.textContent = parseFloat(el.dataset.target).toFixed(parseInt(el.dataset.decimals || "0", 10)); });

// Reveal on scroll.
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        en.target.querySelectorAll(".stat__num").forEach(countUp);
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Highlight the active nav link.
const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll(".nav__links > a:not(.btn)")];
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navAnchors.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
}

document.getElementById("year").textContent = new Date().getFullYear();
