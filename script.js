// 1. Hanging Pull-Cord Light / Dark Theme Toggle
const root = document.documentElement;
const themeCord = document.getElementById("theme-cord");
const cordHint = document.getElementById("cord-hint");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (cordHint) cordHint.textContent = theme === "light" ? "Dark" : "Light";
}

if (themeCord) {
  themeCord.addEventListener("click", () => {
    themeCord.classList.add("is-pulled");
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(next);
    setTimeout(() => themeCord.classList.remove("is-pulled"), 260);
  });
}

// 2. Hero 3D Spiral-Bound Flip-Card Notebook
const roles = [
  "Web & 3D Developer",
  "App Developer",
  "Video Editor",
  "Graphic & Web Designer",
  "Excel & M365 Expert",
  "SEO & Meta Ads Specialist",
];

const notebook = document.getElementById("spiral-notebook");
const roleCurrent = document.getElementById("flip-role-text");
const roleNext = document.getElementById("flip-role-next");
let roleIdx = 0;
let flipping = false;

function flipRole() {
  if (!notebook || !roleCurrent || !roleNext || flipping) return;
  flipping = true;
  const nextIdx = (roleIdx + 1) % roles.length;
  roleNext.textContent = roles[nextIdx];
  notebook.classList.add("is-flipping");

  setTimeout(() => {
    roleIdx = nextIdx;
    roleCurrent.textContent = roles[roleIdx];
    notebook.classList.remove("is-flipping");
    flipping = false;
  }, 660);
}

let flipTimer = setInterval(flipRole, 2600);
if (notebook) {
  notebook.addEventListener("click", () => {
    clearInterval(flipTimer);
    flipRole();
    flipTimer = setInterval(flipRole, 2600);
  });
  notebook.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flipRole();
    }
  });
}

// 3. Door Data, Expanded Details & Project Showcase Views
const doorCatalog = {
  web: {
    kicker: "01 / WEB & 3D DEVELOPMENT",
    title: "Web & 3D Development",
    desc: "Interactive 3D animation websites, dynamic platforms, and high-converting responsive front-end engineering.",
    bullets: [
      { icon: "✦", text: "Interactive 3D animation & WebGL hero experiences" },
      { icon: "◈", text: "Dynamic websites with smooth scroll & micro-interactions" },
      { icon: "▣", text: "Responsive UI & conversion-focused landing architecture" },
      { icon: "⚡", text: "Fast performance, clean code & technical SEO readiness" },
      { icon: "∞", text: "End-to-end launch, hosting & ongoing maintenance" },
    ],
    projects: [
      {
        eyebrow: "3D INTERACTIVE BUILD",
        name: "Aether 3D Product Experience",
        sub: "3D Animation Website · WebGL",
        desc: "Real-time 3D geometric sculpture and mouse-reactive WebGL hero paired with floating glassmorphic controls and responsive layout.",
        tags: ["3D Animation", "WebGL", "Dynamic UI", "Responsive"],
        type: "photo-or-3d",
        img: "assets/3d-web-showcase.jpg",
        alt: "3D animated WebGL website shown on laptop and desktop studio monitor",
        url: "aether-3d.studio",
      },
      {
        eyebrow: "DYNAMIC WEB PLATFORM",
        name: "Multi-Pillar Creative & Business Site",
        sub: "Dynamic Website · Interactive Architecture",
        desc: "Dual-theme interactive portfolio featuring pull-cord lighting, 3D spiral cards, arched service doors, and scroll-linked storytelling.",
        tags: ["HTML/CSS/JS", "Motion Design", "Dual Theme"],
        type: "photo",
        img: "assets/3d-web-showcase.jpg",
        alt: "Dynamic website displayed on dual-screen desk setup",
        url: "ymerkhan10.github.io",
      },
    ],
  },
  app: {
    kicker: "02 / APP DEVELOPMENT",
    title: "App Development",
    desc: "Practical, user-friendly applications built through clean code—from interface design to working full-stack products.",
    bullets: [
      { icon: "◎", text: "Product architecture & user flow planning" },
      { icon: "▣", text: "Clean, responsive mobile & desktop interface design" },
      { icon: "⚙", text: "Custom coded business tools & dynamic dashboards" },
      { icon: "⇄", text: "API, database & workflow integrations" },
      { icon: "✓", text: "Testing, deployment & iterative optimization" },
    ],
    projects: [
      {
        eyebrow: "WEB & MOBILE APPLICATION",
        name: "Client Operations & KPI App Suite",
        sub: "Cross-Platform App · Real-Time Metrics",
        desc: "Unified web and mobile workspace bringing project milestones, analytics charts, and live status controls into one clean interface.",
        tags: ["App Development", "UI Engineering", "Live Dashboards"],
        type: "photo",
        img: "assets/3d-web-showcase.jpg",
        alt: "App development workspace on laptop and studio display",
        url: "app-suite.workspace",
      },
      {
        eyebrow: "WORKFLOW AUTOMATION APP",
        name: "Connected Reporting & CRM Tool",
        sub: "Custom Business App · M365 Sync",
        desc: "Lightweight client tracker linking lead submissions directly into structured analytics views and Microsoft 365 pipelines.",
        tags: ["Custom Code", "API Sync", "Product Design"],
        type: "photo",
        img: "assets/excel-m365-showcase.jpg",
        alt: "Connected executive reporting app on widescreen monitor",
        url: "pipeline-app.io",
      },
    ],
  },
  design: {
    kicker: "03 / DESIGN & VIDEO",
    title: "Graphic Design, Web Design & Video Editing",
    desc: "High-retention video edits, cohesive brand visuals, social ad creatives, and crisp UI/web design systems.",
    bullets: [
      { icon: "▶", text: "Commercial reels, paced short-form edits & motion graphics" },
      { icon: "◐", text: "Color grading, sound design & beat-synced storytelling" },
      { icon: "✎", text: "Brand identity systems, posters & social carousels" },
      { icon: "◈", text: "High-CTR YouTube & ad thumbnails built for clicks" },
      { icon: "▣", text: "Modern web UI mockups & responsive design systems" },
    ],
    projects: [
      {
        eyebrow: "VIDEO EDITING & POST-PRODUCTION",
        name: "Commercial Reel & NLE Color Studio",
        sub: "60fps Commercial Edits · Motion Graphics",
        desc: "Multi-track video editing with tight narrative pacing, kinetic 3D titles, custom sound effects, and cinematic color grading.",
        tags: ["Video Editing", "Color Grading", "Motion GFX"],
        type: "video-timeline",
        img: "assets/video-design-showcase.jpg",
        alt: "Video editing timeline on ultrawide monitor and graphic design tablet",
        url: "showreel.prproj",
      },
      {
        eyebrow: "GRAPHIC & WEB DESIGN",
        name: "Brand Identity & Ad Creative Kit",
        sub: "Visual Identity · Thumbnails & Social Assets",
        desc: "Complete visual brand systems, typography pairing, Meta ad creatives, and cohesive product posters designed for instant clarity.",
        tags: ["Graphic Design", "Web Design", "Ad Creatives"],
        type: "photo",
        img: "assets/video-design-showcase.jpg",
        alt: "Graphic design brand posters and creative workstation",
        url: "brand-kit.fig",
      },
    ],
  },
  growth: {
    kicker: "04 / GROWTH MARKETING & EXCEL",
    title: "SEO, Meta Ads & Excel / Microsoft 365",
    desc: "Measurable traffic, qualified leads, and executive Excel / Microsoft 365 dashboards that keep every campaign accountable.",
    bullets: [
      { icon: "⌕", text: "Technical SEO, Local SEO (Map Pack) & Paid SEO campaigns" },
      { icon: "⌖", text: "Meta Ads targeting, creative testing & Social Media Marketing" },
      { icon: "↗", text: "Full-funnel Lead Generation systems & landing optimization" },
      { icon: "▦", text: "Advanced Excel formulas, pivot models & KPI dashboards" },
      { icon: "⊞", text: "Microsoft 365 reporting automation & team workflows" },
    ],
    projects: [
      {
        eyebrow: "SEO · LOCAL SEO · META ADS",
        name: "Lead Generation & Paid Growth Engine",
        sub: "SEO + Meta Ads + Social Media Marketing",
        desc: "Integrated search and social funnel combining Local Map Pack visibility, Paid SEO intent capture, and high-ROAS Meta Ads.",
        tags: ["SEO & Local SEO", "Paid SEO", "Meta Ads", "Lead Gen"],
        type: "growth-metrics",
        img: "assets/seo-ads-showcase.jpg",
        alt: "SEO and Meta Ads performance analytics workstation",
        url: "growth-engine.analytics",
      },
      {
        eyebrow: "EXCEL & MICROSOFT 365 EXPERT",
        name: "Executive KPI & Ad Spend Dashboard",
        sub: "Excel Automation · Microsoft 365",
        desc: "Structured financial trackers, automated SUMIFS/IFERROR ROAS models, and decision-ready Microsoft 365 executive views.",
        tags: ["Excel Expert", "Microsoft 365", "KPI Dashboards"],
        type: "excel-sheet",
        img: "assets/excel-m365-showcase.jpg",
        alt: "Microsoft Excel and Microsoft 365 executive KPI workspace",
        url: "M365_Dashboard.xlsx",
      },
    ],
  },
};

const doorsStage = document.getElementById("doors-stage");
const doorSlots = document.querySelectorAll(".door-slot");
const detailKicker = document.getElementById("detail-kicker");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");
const detailList = document.getElementById("detail-list");
const enterBtn = document.getElementById("enter-selected-door");
const resetBtn = document.getElementById("reset-doors-btn");

const mainView = document.getElementById("main-view");
const showcaseView = document.getElementById("door-showcase-view");
const viewKicker = document.getElementById("view-kicker");
const viewTitle = document.getElementById("view-title");
const viewSubtitle = document.getElementById("view-subtitle");
const stackingCards = document.getElementById("stacking-cards");
const backToDoorsBtn = document.getElementById("back-to-doors");

let activeDoorKey = "web";

function selectDoor(key) {
  const data = doorCatalog[key];
  if (!data || !doorsStage) return;
  activeDoorKey = key;

  doorSlots.forEach((slot) => {
    slot.classList.toggle("is-selected", slot.dataset.door === key);
  });
  doorsStage.setAttribute("data-mode", "expanded");

  if (detailKicker) detailKicker.textContent = data.kicker;
  if (detailTitle) detailTitle.textContent = data.title;
  if (detailDesc) detailDesc.textContent = data.desc;
  if (detailList) {
    detailList.innerHTML = data.bullets
      .map((b) => `<li><span class="detail-icon">${b.icon}</span><span>${b.text}</span></li>`)
      .join("");
  }
}

function resetDoors() {
  if (!doorsStage) return;
  doorsStage.setAttribute("data-mode", "grid");
  doorSlots.forEach((slot) => slot.classList.remove("is-selected", "is-opening"));
}

function renderMediaBlock(proj, idx) {
  if (proj.type === "photo-or-3d") {
    return `
      <div class="display-mockup">
        <div class="display-bar">
          <span class="win-dots"><i></i><i></i><i></i></span>
          <span>${proj.url}</span>
          <div class="mini-tabs">
            <button type="button" class="mini-tab active" data-switch="photo">Visual</button>
            <button type="button" class="mini-tab" data-switch="live">Live 3D</button>
          </div>
        </div>
        <div class="display-screen" data-screen-id="screen-${idx}">
          <img src="${proj.img}" alt="${proj.alt}" class="zoomable-img" data-pane="photo" />
          <canvas class="mini-3d-canvas" data-pane="live" style="display:none;"></canvas>
        </div>
      </div>`;
  }
  if (proj.type === "excel-sheet") {
    return `
      <div class="display-mockup">
        <div class="display-bar">
          <span class="win-dots"><i></i><i></i><i></i></span>
          <span>${proj.url}</span>
          <div class="mini-tabs">
            <button type="button" class="mini-tab active" data-switch="photo">Visual</button>
            <button type="button" class="mini-tab" data-switch="live">Live Sheet</button>
          </div>
        </div>
        <div class="display-screen" data-screen-id="screen-${idx}">
          <img src="${proj.img}" alt="${proj.alt}" class="zoomable-img" data-pane="photo" />
          <div class="live-widget-box" data-pane="live" style="display:none;">
            <div class="formula-bar"><code>=IFERROR(ROAS_Table[@Revenue]/ROAS_Table[@AdSpend], 0)</code></div>
            <table class="excel-table">
              <thead><tr><th>Channel</th><th>Leads</th><th>ROAS</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>Local SEO</td><td>148</td><td>4.8x</td><td>Scaling</td></tr>
                <tr><td>Meta Ads</td><td>265</td><td>4.3x</td><td>Active</td></tr>
                <tr><td>Paid SEO</td><td>112</td><td>3.9x</td><td>Optimized</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>`;
  }
  return `
    <div class="display-mockup">
      <div class="display-bar">
        <span class="win-dots"><i></i><i></i><i></i></span>
        <span>${proj.url}</span>
        <span>Showcase</span>
      </div>
      <div class="display-screen">
        <img src="${proj.img}" alt="${proj.alt}" class="zoomable-img" />
      </div>
    </div>`;
}

function openDoorShowcase(key) {
  const data = doorCatalog[key];
  if (!data || !mainView || !showcaseView || !stackingCards) return;

  const targetSlot = document.querySelector(`.door-slot[data-door="${key}"]`);
  if (targetSlot) {
    targetSlot.classList.add("is-opening");
  }

  setTimeout(() => {
    if (viewKicker) viewKicker.textContent = data.kicker;
    if (viewTitle) viewTitle.textContent = data.title;
    if (viewSubtitle) viewSubtitle.textContent = data.desc;

    stackingCards.innerHTML = data.projects
      .map((proj, idx) => `
        <article class="stack-card ${idx % 2 === 1 ? "reversed" : ""}">
          <div class="stack-meta">
            <span class="detail-kicker">${proj.eyebrow}</span>
            <h2>${proj.name}</h2>
            <p class="stack-sub">${proj.sub}</p>
            <p class="stack-desc">${proj.desc}</p>
            <div class="stack-tags">${proj.tags.map((t) => `<span>${t}</span>`).join("")}</div>
            <button type="button" class="pill-btn pill-primary open-project-modal">
              <span>Request similar build</span>
              <span class="btn-arrow-circle" aria-hidden="true">→</span>
            </button>
          </div>
          <div class="stack-media">${renderMediaBlock(proj, idx)}</div>
        </article>
      `)
      .join("");

    mainView.classList.add("is-hidden");
    showcaseView.classList.add("active");
    showcaseView.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    bindShowcaseInteractions();
  }, 460);
}

function closeDoorShowcase() {
  if (!mainView || !showcaseView) return;
  showcaseView.classList.remove("active");
  showcaseView.setAttribute("aria-hidden", "true");
  mainView.classList.remove("is-hidden");
  resetDoors();
  const doorsEl = document.getElementById("doors");
  if (doorsEl) doorsEl.scrollIntoView({ behavior: "smooth" });
}

doorSlots.forEach((slot) => {
  const key = slot.dataset.door;
  const leaf = slot.querySelector(".door-leaf");
  if (!leaf) return;
  leaf.addEventListener("click", () => {
    if (doorsStage.getAttribute("data-mode") === "expanded" && slot.classList.contains("is-selected")) {
      openDoorShowcase(key);
    } else {
      selectDoor(key);
    }
  });
});

if (enterBtn) {
  enterBtn.addEventListener("click", () => openDoorShowcase(activeDoorKey));
}
if (resetBtn) {
  resetBtn.addEventListener("click", resetDoors);
}
if (backToDoorsBtn) {
  backToDoorsBtn.addEventListener("click", closeDoorShowcase);
}

// Top nav links opening doors or returning home
document.querySelectorAll("[data-open-door]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const key = link.dataset.openDoor;
    selectDoor(key);
    openDoorShowcase(key);
  });
});

document.querySelectorAll("[data-nav]").forEach((link) => {
  link.addEventListener("click", () => {
    if (showcaseView && showcaseView.classList.contains("active")) {
      showcaseView.classList.remove("active");
      showcaseView.setAttribute("aria-hidden", "true");
      mainView.classList.remove("is-hidden");
    }
  });
});

// 4. Mini 3D Canvas & Visual/Live Switcher inside Door Showcase Cards
function startMini3D(canvas) {
  if (!canvas || canvas.dataset.started) return;
  canvas.dataset.started = "1";
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let angle = 0;
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const u = (i / 48) * Math.PI * 2;
    const v = (((i * 7) % 48) / 48) * Math.PI * 2;
    pts.push({
      x: (76 + 26 * Math.cos(v)) * Math.cos(u),
      y: (76 + 26 * Math.cos(v)) * Math.sin(u),
      z: 26 * Math.sin(v),
    });
  }

  function frame() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 480;
    const h = rect.height || 270;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    angle += 0.012;
    const cy = Math.cos(angle);
    const sy = Math.sin(angle);
    const cx = Math.cos(angle * 0.6);
    const sx = Math.sin(angle * 0.6);

    const proj = pts.map((p) => {
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const y2 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;
      const s = 260 / (260 + z2 + 120);
      return { x: w * 0.5 + x1 * s, y: h * 0.5 + y2 * s, s };
    });

    ctx.strokeStyle = "rgba(197, 155, 255, 0.45)";
    ctx.lineWidth = 1;
    for (let i = 0; i < proj.length; i++) {
      const a = proj[i];
      const b = proj[(i + 1) % proj.length];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    for (const p of proj) {
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.5, p.s * 2.5), 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
}

function bindShowcaseInteractions() {
  document.querySelectorAll(".stack-card .display-mockup").forEach((mock) => {
    const tabs = mock.querySelectorAll("[data-switch]");
    const panes = mock.querySelectorAll("[data-pane]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.dataset.switch;
        panes.forEach((p) => {
          const show = p.dataset.pane === target;
          p.style.display = show ? (p.classList.contains("live-widget-box") ? "grid" : "block") : "none";
          if (show && p.tagName === "CANVAS") startMini3D(p);
        });
      });
    });
  });

  bindLightbox();
  bindModalTriggers();
}

// 5. Mechanical Split-Flap Year Counter on Scroll / Click
const milestones = document.querySelectorAll(".milestone-item");
const flapDigits = document.querySelectorAll("#split-flap-year .flap-digit");
const storyRange = document.getElementById("story-range");
const storyCounter = document.getElementById("story-counter");
const storyProgress = document.getElementById("story-progress-fill");
let currentYear = "2026";

function activateMilestone(item) {
  if (!item) return;
  milestones.forEach((m) => m.classList.remove("active"));
  item.classList.add("active");

  const nextYear = item.dataset.year || "2026";
  if (nextYear !== currentYear) {
    currentYear = nextYear;
    flapDigits.forEach((digitEl, i) => {
      const char = nextYear[i] || "0";
      const span = digitEl.querySelector("span");
      if (span && span.textContent !== char) {
        digitEl.classList.remove("is-flipping");
        void digitEl.offsetWidth;
        span.textContent = char;
        digitEl.classList.add("is-flipping");
      }
    });
  }
  if (storyRange) storyRange.textContent = item.dataset.range || "";
  if (storyCounter) storyCounter.textContent = item.dataset.index || "";
  if (storyProgress) storyProgress.style.width = `${item.dataset.pct || 25}%`;
}

milestones.forEach((m) => {
  m.addEventListener("click", () => activateMilestone(m));
});

if ("IntersectionObserver" in window && milestones.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activateMilestone(entry.target);
      });
    },
    { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
  );
  milestones.forEach((m) => observer.observe(m));
}

// 6. Modal & Lightbox
const projectModal = document.getElementById("project-modal");
const closeModalBtn = document.getElementById("close-modal");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function bindModalTriggers() {
  document.querySelectorAll(".open-project-modal").forEach((btn) => {
    btn.onclick = () => {
      if (!projectModal) return;
      projectModal.classList.add("open");
      projectModal.setAttribute("aria-hidden", "false");
    };
  });
}

bindModalTriggers();

if (closeModalBtn && projectModal) {
  closeModalBtn.addEventListener("click", () => {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
  });
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) {
      projectModal.classList.remove("open");
      projectModal.setAttribute("aria-hidden", "true");
    }
  });
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    formStatus.textContent = `Thanks ${data.get("name")}! Your "${data.get("service")}" brief is ready—message @ymerkhan on Instagram or connect on GitHub (@Ymerkhan10).`;
    contactForm.reset();
  });
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

function bindLightbox() {
  document.querySelectorAll(".zoomable-img").forEach((img) => {
    img.onclick = () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    };
  });
}

if (lightbox && lightboxClose) {
  const closeBox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };
  lightboxClose.addEventListener("click", closeBox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeBox();
  });
}
