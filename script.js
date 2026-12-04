// Interactive 3D wireframe + particle field for the hero and 3D showcase card
function init3DScene(canvas, options) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;
  let angle = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || 560;
    height = rect.height || 315;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.9;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.9;
  });

  const points = [];
  const count = options.count || 72;
  for (let i = 0; i < count; i++) {
    const u = (i / count) * Math.PI * 2;
    const v = (((i * 7) % count) / count) * Math.PI * 2;
    const R = options.major || 110;
    const r = options.minor || 42;
    points.push({
      x: (R + r * Math.cos(v)) * Math.cos(u),
      y: (R + r * Math.cos(v)) * Math.sin(u),
      z: r * Math.sin(v),
    });
  }

  function render() {
    if (width === 0 || height === 0) resize();
    ctx.clearRect(0, 0, width, height);
    angle += options.speed || 0.008;

    const rotY = angle + mouseX;
    const rotX = angle * 0.65 + mouseY;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const cx = options.centerX ? width * options.centerX : width * 0.5;
    const cy = options.centerY ? height * options.centerY : height * 0.5;
    const fov = options.fov || 340;

    const projected = points.map((p) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      const scale = fov / (fov + z2 + 180);
      return {
        x: cx + x1 * scale,
        y: cy + y2 * scale,
        scale,
        z: z2,
      };
    });

    ctx.lineWidth = 1;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      const b = projected[(i + 1) % projected.length];
      const c = projected[(i + 5) % projected.length];
      ctx.strokeStyle = `rgba(197, 155, 255, ${Math.min(0.45, a.scale * 0.38)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      ctx.strokeStyle = `rgba(56, 189, 248, ${Math.min(0.28, a.scale * 0.22)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
    }

    for (const p of projected) {
      const radius = Math.max(1.4, p.scale * (options.dotSize || 2.8));
      ctx.fillStyle = p.z > 0 ? "rgba(56, 189, 248, 0.85)" : "rgba(197, 155, 255, 0.9)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  render();
  return resize;
}

init3DScene(document.getElementById("hero-canvas"), {
  count: 84,
  major: 165,
  minor: 58,
  speed: 0.005,
  centerX: 0.72,
  centerY: 0.48,
  fov: 380,
  dotSize: 3.1,
});

const miniCanvasResizers = [];
document.querySelectorAll(".mini-3d-canvas").forEach((canvas) => {
  const resizeFn = init3DScene(canvas, {
    count: 54,
    major: 72,
    minor: 28,
    speed: 0.011,
    centerX: 0.54,
    centerY: 0.48,
    fov: 250,
    dotSize: 2.6,
  });
  if (resizeFn) miniCanvasResizers.push(resizeFn);
});

// Subtle 3D tilt hover effect
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Toggle between Realistic Visual Photo and Interactive Live Demo on each card
document.querySelectorAll("[data-card-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;
    const mode = btn.dataset.cardMode;
    const box = document.getElementById(targetId);
    if (!box) return;

    btn.parentElement.querySelectorAll("[data-card-mode]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const photoView = box.querySelector(".photo-view");
    const demoView = box.querySelector(".demo-view");
    if (photoView && demoView) {
      photoView.classList.toggle("active", mode === "photo");
      demoView.classList.toggle("active", mode === "demo");
      if (mode === "demo") {
        miniCanvasResizers.forEach((fn) => fn());
      }
    }
  });
});

// Lightbox zoom on realistic portfolio images
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

document.querySelectorAll(".zoomable-img").forEach((img) => {
  img.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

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

// Portfolio category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.filter;
    workCards.forEach((card) => {
      const match = target === "all" || card.dataset.category === target;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// Animated video editing playhead toggle
const playhead = document.getElementById("nle-playhead");
const timecode = document.getElementById("nle-timecode");
const toggleBtn = document.getElementById("timeline-toggle");
let reelPlaying = true;
let playPos = 34;

setInterval(() => {
  if (!reelPlaying || !playhead || !timecode) return;
  playPos = playPos >= 94 ? 8 : playPos + 0.6;
  playhead.style.left = `${playPos.toFixed(1)}%`;
  const totalSeconds = Math.floor((playPos / 100) * 30);
  const frames = Math.floor((playPos * 2.4) % 24);
  timecode.textContent = `00:${String(totalSeconds).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}, 90);

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    reelPlaying = !reelPlaying;
    toggleBtn.textContent = reelPlaying ? "Pause" : "Play";
  });
}

// Growth & SEO / Meta Ads / Lead Gen interactive switcher
const growthViews = {
  seo: {
    kpis: [
      ["Local Pack Rank", "Top 3 Map"],
      ["Organic + Paid SEO", "+210% Traffic"],
      ["Conversion Focus", "High-Intent"],
    ],
    bars: [36, 52, 64, 78, 92],
  },
  meta: {
    kpis: [
      ["Meta Ads ROAS", "4.2× Return"],
      ["Creative Hook CTR", "3.4% Avg"],
      ["Social Growth", "Multi-Channel"],
    ],
    bars: [42, 58, 70, 86, 95],
  },
  leads: {
    kpis: [
      ["Qualified Leads", "320+ / mo"],
      ["Landing Conv.", "19.8% Rate"],
      ["Pipeline Sync", "Excel + CRM"],
    ],
    bars: [30, 48, 69, 82, 90],
  },
};

document.querySelectorAll("[data-growth]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-growth]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const data = growthViews[btn.dataset.growth];
    if (!data) return;
    data.kpis.forEach(([label, val], i) => {
      const lEl = document.getElementById(`gkpi-${i + 1}-label`);
      const vEl = document.getElementById(`gkpi-${i + 1}-val`);
      if (lEl) lEl.textContent = label;
      if (vEl) vEl.textContent = val;
    });
    const barEls = document.querySelectorAll("#growth-bars div");
    barEls.forEach((bar, i) => {
      if (data.bars[i] !== undefined) bar.style.height = `${data.bars[i]}%`;
    });
  });
});

// Excel / M365 interactive worksheet switcher
const sheetViews = {
  kpi: {
    headers: ["Channel", "Leads", "Conv %", "Status"],
    formula: '=SUMIFS(Revenue[Total], Revenue[Channel], "Meta Ads", Revenue[Status], "Closed")',
    rows: [
      ["Local SEO", "148", "18.4%", '<span class="cell-pill ok">Scaling</span>'],
      ["Meta Ads", "265", "14.2%", '<span class="cell-pill ok">Active</span>'],
      ["Paid SEO", "112", "16.9%", '<span class="cell-pill info">Optimized</span>'],
    ],
  },
  ads: {
    headers: ["Campaign", "Ad Spend", "ROAS", "Status"],
    formula: '=IFERROR(ROAS_Table[@Revenue]/ROAS_Table[@AdSpend], 0)',
    rows: [
      ["Meta Video", "$1,200", "4.3x", '<span class="cell-pill ok">Winner</span>'],
      ["3D Landing", "$850", "3.9x", '<span class="cell-pill ok">Active</span>'],
      ["Local Search", "$600", "4.8x", '<span class="cell-pill info">Top CPL</span>'],
    ],
  },
};

document.querySelectorAll("[data-sheet]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-sheet]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const view = sheetViews[btn.dataset.sheet];
    const formulaEl = document.getElementById("excel-formula");
    const theadRow = document.querySelector("#excel-table thead tr");
    const tbody = document.querySelector("#excel-table tbody");
    if (!view || !formulaEl || !theadRow || !tbody) return;
    formulaEl.textContent = view.formula;
    theadRow.innerHTML = view.headers.map((h) => `<th>${h}</th>`).join("");
    tbody.innerHTML = view.rows
      .map((cols) => `<tr>${cols.map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("");
  });
});

// Contact form feedback
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
if (form && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const service = data.get("service");
    statusEl.textContent = `Thanks ${name}! Your "${service}" brief is ready—message @ymerkhan on Instagram or connect via GitHub (@Ymerkhan10) to get started.`;
    form.reset();
  });
}
