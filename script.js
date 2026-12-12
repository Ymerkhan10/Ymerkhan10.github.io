// 1. Hanging Pull-Cord & Mobile Light / Dark Theme Toggle
const root = document.documentElement;
const themeCord = document.getElementById("theme-cord");
const cordHint = document.getElementById("cord-hint");
const mobileThemeBtn = document.getElementById("mobile-theme-btn");
const mobileThemeLabel = document.getElementById("mobile-theme-label");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  const nextLabel = theme === "light" ? "Dark" : "Light";
  if (cordHint) cordHint.textContent = nextLabel;
  if (mobileThemeLabel) mobileThemeLabel.textContent = nextLabel;
}

function toggleTheme() {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  setTheme(next);
}

if (themeCord) {
  themeCord.addEventListener("click", () => {
    themeCord.classList.add("is-pulled");
    toggleTheme();
    setTimeout(() => themeCord.classList.remove("is-pulled"), 260);
  });
}

if (mobileThemeBtn) {
  mobileThemeBtn.addEventListener("click", toggleTheme);
}

// Mobile Hamburger Menu Drawer
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileDrawer = document.getElementById("mobile-drawer");

function closeMobileDrawer() {
  if (!mobileMenuBtn || !mobileDrawer) return;
  mobileDrawer.classList.remove("open");
  mobileDrawer.setAttribute("aria-hidden", "true");
  mobileMenuBtn.setAttribute("aria-expanded", "false");
}

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

// 2. Hero 3D Spiral-Bound Flip-Card Notebook
const roles = [
  "Web & 3D Developer",
  "App & Software Builder",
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
  }, 760);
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

// 3. Complete Real Projects Catalog Across All 4 Doors (Zero External Redirects — On-Site Case Studies)
const doorCatalog = {
  web: {
    kicker: "01 / WEB, 3D & E-COMMERCE DEVELOPMENT",
    title: "Web, 3D & E-Commerce Development",
    desc: "Production WordPress, Shopify, WooCommerce, bilingual RTL, and custom dynamic/3D websites delivered for clients across the UAE, UK, USA, Canada, Australia & Pakistan.",
    bullets: [
      { icon: "✦", text: "Custom websites, WordPress, Elementor, speed optimization & dynamic 3D UI" },
      { icon: "◈", text: "Shopify & WooCommerce stores (360° galleries, delivery slots, Amazon & E-com SEO)" },
      { icon: "▣", text: "Global client builds: UAE fintech & logistics, US med spas, UK & Canadian firms" },
      { icon: "⚡", text: "Bilingual English/Arabic (RTL), online donations, zakat & Excel timetable sync" },
      { icon: "∞", text: "Full technical SEO, Google Business Profile & ongoing site management" },
    ],
    projects: [
      {
        eyebrow: "FLAGSHIP PRODUCT WEBSITE · INTERACTIVE DEMO",
        name: "PinPop — Virtual GPS Web Experience",
        sub: "pinpop.lol · Interactive World Map, Live Teleport Demo & Product Site",
        desc: "Product website for PinPop ('Ghost your GPS. Be anywhere.') featuring an interactive dotted world map with WGS 84 live coordinates, 10 one-tap city teleports, iPhone & macOS previews, and seamless download/pricing flows.",
        deliverables: [
          "Dark obsidian & lime-accented product landing page with interactive iPhone mockup",
          "Live dotted world map demo with instant WGS 84 coordinate & city teleport switcher",
          "Clear 3-step setup guide, FAQ accordions, pricing cards & boarding-pass CTA",
        ],
        tags: ["Product Website", "Interactive Map", "PinPop", "UI/UX"],
        img: "assets/proj-pinpop-web.jpg",
        alt: "PinPop interactive dotted world map web showcase",
        url: "pinpop.lol",
      },
      {
        eyebrow: "FINTECH & PAYMENTS · UNITED ARAB EMIRATES",
        name: "PayNest Technologies",
        sub: "paynest.ae · Website Build, SEO & Paid Growth",
        desc: "Web platform for a UAE payments technology company building intelligent payment ecosystems, tourism & lifestyle platforms, and Web3 loyalty solutions.",
        deliverables: [
          "Modern fintech web architecture & interactive product storytelling",
          "Technical SEO foundation & keyword targeting across UAE markets",
          "Google Ads, Meta Ads & social media management integration",
        ],
        tags: ["Website Build", "Fintech UI", "SEO", "UAE"],
        img: "assets/proj-paynest.jpg",
        alt: "PayNest Technologies website homepage mockup",
        url: "paynest.ae",
      },
      {
        eyebrow: "LOGISTICS & TRANSPORT · DUBAI, UAE",
        name: "Rohians Cargo & Transport",
        sub: "Dubai, UAE · WordPress & Local SEO",
        desc: "A modern WordPress website built for a Dubai logistics operator offering water tanker supply, movers & packers, and chiller van transport across the UAE.",
        deliverables: [
          "Custom WordPress & Elementor service architecture built for fast quote inquiries",
          "Service-specific landing sections for tanker, chiller van & relocation lines",
          "On-page SEO & conversion-ready mobile enquiry flow",
        ],
        tags: ["WordPress", "Dubai Logistics", "SEO & Marketing"],
        img: "assets/tz-rohians.jpg",
        alt: "Rohians Cargo and Transport Dubai WordPress website",
        url: "rohians-cargo.ae",
      },
      {
        eyebrow: "BILINGUAL EN / AR (RTL) · PAKISTAN & GCC",
        name: "Al Abbasi Enterprises",
        sub: "alabbasienterprises.com · Bilingual WordPress & Technical SEO",
        desc: "Licensed overseas employment platform connecting Pakistani talent with employers across Saudi Arabia & the GCC—rebuilt as a fully bilingual English and Arabic (RTL) property.",
        deliverables: [
          "Full WordPress rebuild with seamless English & Arabic (RTL) switching",
          "Country & industry hubs plus structured bilingual blog programme",
          "Technical SEO & Google Business Profile optimization",
        ],
        tags: ["WordPress", "Bilingual RTL", "Technical SEO", "GCC"],
        img: "assets/proj-alabbasi.jpg",
        alt: "Al Abbasi Enterprises bilingual recruitment website",
        url: "alabbasienterprises.com",
      },
      {
        eyebrow: "HEALTH & WELLNESS · PENNSYLVANIA, USA",
        name: "The Other 23 Wellness",
        sub: "other23wellness.com · 3-Location Web Redesign & Local SEO",
        desc: "Complete WordPress redesign, management, and Local SEO for a veteran-owned medical wellness & med spa operating across Camp Hill, Hanover, and Harrisburg, PA.",
        deliverables: [
          "Full multi-location WordPress redesign for recovery, TRT & medical wellness",
          "Local SEO & Google Business Profile optimization across 3 US cities",
          "Google Ads, Meta Ads & social media conversion alignment",
        ],
        tags: ["WordPress Redesign", "Local SEO", "USA", "Med Spa"],
        img: "assets/proj-other23.jpg",
        alt: "The Other 23 Wellness website mockup",
        url: "other23wellness.com",
      },
      {
        eyebrow: "E-COMMERCE · SHOPIFY · UNITED KINGDOM",
        name: "Handmade Studio LTD",
        sub: "United Kingdom · Custom Shopify Storefront",
        desc: "A Shopify e-commerce store for a UK handmade crochet brand, designed and built from scratch with clean catalog discovery and ongoing store management.",
        deliverables: [
          "End-to-end Shopify store setup, theme customization & mobile checkout tuning",
          "Category architecture, collection merchandising & Shopify SEO",
          "Ongoing catalog updates and store performance maintenance",
        ],
        tags: ["Shopify", "E-Commerce", "United Kingdom"],
        img: "assets/tz-handmade.jpg",
        alt: "Handmade Studio LTD UK Shopify store",
        url: "handmadestudio.uk",
      },
      {
        eyebrow: "CUSTOM WOOCOMMERCE · 360° GALLERIES · PAKISTAN",
        name: "The Metallica Home",
        sub: "Pakistan · Configurable WooCommerce Furniture Store",
        desc: "Custom WooCommerce furniture store featuring configurable product options, scheduled delivery slots, interactive 360° product galleries, and back-in-stock alerts.",
        deliverables: [
          "Custom WooCommerce engineering with configurable finishes & dimensions",
          "Interactive 360° product galleries & delivery slot selection",
          "Automated back-in-stock notifications & conversion UX",
        ],
        tags: ["WooCommerce", "360° Galleries", "Custom Dev"],
        img: "assets/tz-metallica.jpg",
        alt: "The Metallica Home WooCommerce furniture store",
        url: "themetallicahome.pk",
      },
      {
        eyebrow: "CUSTOM WORDPRESS & EXCEL SYNC · UNITED KINGDOM",
        name: "Masjid-e-Bilaal",
        sub: "United Kingdom · Community Platform, Zakat & Excel Prayer Sync",
        desc: "Community website for a UK mosque featuring online donations, an interactive zakat calculator, and an automated prayer timetable imported directly from Excel.",
        deliverables: [
          "Custom WordPress build with secure online donation workflows",
          "Interactive Zakat calculator engineered for community donors",
          "Excel-to-web prayer timetable importer for effortless monthly updates",
        ],
        tags: ["WordPress", "Excel Import", "Zakat Tool", "UK"],
        img: "assets/tz-masjid.jpg",
        alt: "Masjid-e-Bilaal UK community website",
        url: "masjidebilaal.org.uk",
      },
      {
        eyebrow: "BEAUTY E-COMMERCE · SHOPIFY · PAKISTAN",
        name: "Radiance MD by DSK",
        sub: "Pakistan · Skincare & Makeup Shopify Store",
        desc: "A high-converting Shopify makeup and skincare storefront launched for a clinical skincare founder in Pakistan.",
        deliverables: [
          "Custom Shopify storefront design tailored for beauty & cosmetics",
          "Promotional campaign banners, bundle offers & streamlined mobile cart",
          "Product listing optimization & e-commerce SEO setup",
        ],
        tags: ["Shopify", "Beauty Brand", "E-Commerce"],
        img: "assets/tz-radiance.jpg",
        alt: "Radiance MD by DSK Shopify beauty store",
        url: "radiancemd.pk",
      },
      {
        eyebrow: "INDUSTRIAL B2B · WORDPRESS · CANADA",
        name: "YNC Pipe Insulation",
        sub: "Canada · Industrial Quote-Driven WordPress Build",
        desc: "Industrial WordPress website for a Canadian mechanical insulation contractor, engineered around fast commercial & residential quote requests.",
        deliverables: [
          "Clean B2B industrial positioning & service capability pages",
          "Quote-request conversion funnels for commercial contractors",
          "Fast, responsive WordPress build & speed optimization",
        ],
        tags: ["WordPress", "Industrial B2B", "Canada"],
        img: "assets/tz-ync.jpg",
        alt: "YNC Pipe Insulation Canada WordPress website",
        url: "yncinsulation.ca",
      },
      {
        eyebrow: "ARTIST PORTFOLIO & SHOP · MELBOURNE, AUSTRALIA",
        name: "Wenderland Tattoo",
        sub: "Melbourne, Australia · Portfolio & E-Commerce Build",
        desc: "Editorial portfolio and integrated online shop for a Melbourne tattoo artist specializing in fine-line black, grey, and red artwork.",
        deliverables: [
          "Visual gallery showcase highlighting fine-line portfolio collections",
          "Integrated WordPress e-commerce storefront & booking inquiries",
          "Mobile-first dark editorial UI and responsive layout",
        ],
        tags: ["WordPress", "Portfolio & Shop", "Australia"],
        img: "assets/tz-wenderland.jpg",
        alt: "Wenderland Tattoo Melbourne portfolio and shop",
        url: "wenderlandtattoo.com.au",
      },
    ],
  },
  app: {
    kicker: "02 / APP & SOFTWARE DEVELOPMENT",
    title: "App & Software Development",
    desc: "Cross-platform Flutter apps running on Android, iOS (iPhone), macOS, Windows PC & Web—alongside intelligent desktop assistants, 24/7 bilingual voice agents, and custom software.",
    bullets: [
      { icon: "✦", text: "PinPop (pinpop.lol) — Cross-platform Flutter app for Android, iOS, Mac, PC & Web" },
      { icon: "◎", text: "SparkMind — Context-aware desktop assistant & multi-app automation" },
      { icon: "☎", text: "24/7 Bilingual English/Arabic automated Call Center & Booking Agents with CRM" },
      { icon: "▣", text: "Unified Flutter codebase, native UI/UX, USB/Wi-Fi sync & device licensing" },
      { icon: "⚙", text: "Custom software, Python tools, API integrations & workflow automation" },
    ],
    projects: [
      {
        eyebrow: "FLAGSHIP FLUTTER APP · ANDROID · iOS · MAC · WINDOWS · WEB",
        name: "PinPop — Cross-Platform Flutter GPS App",
        sub: "pinpop.lol · Built with Flutter for Mobile, Desktop & Web",
        desc: "A cross-platform virtual GPS application built in Flutter that runs seamlessly across Android, iOS (iPhone), macOS (Mac), Windows PC, and Web—allowing users to teleport system-wide GPS without root or jailbreak, simulate walk/bike/drive routes, and restore real GPS in one click.",
        deliverables: [
          "Engineered in Flutter for true cross-platform reach: Android, iOS, macOS, Windows PC & Web",
          "No-root / no-jailbreak system-wide GPS teleportation with 1-click real location restore",
          "Multi-stop route simulation (walk, bike, drive speeds) & Wi-Fi remote control",
          "Privacy-first architecture: saved places & routes stored locally with zero server tracking",
        ],
        tags: ["Flutter", "Android & iOS", "macOS & Windows", "Cross-Platform"],
        img: "assets/proj-pinpop-app.jpg",
        alt: "PinPop cross-platform Flutter app on iPhone and mobile",
        url: "pinpop.lol · Flutter Mobile",
      },
      {
        eyebrow: "FLUTTER DESKTOP SUITE · MACOS & WINDOWS PC",
        name: "PinPop Desktop — Search. Set. Done.",
        sub: "macOS & Windows PC Host App · Saved Places, Routes & USB/Wi-Fi Control",
        desc: "Companion desktop experience for Mac and Windows PC built with Flutter—manage saved locations, multi-stop routes, connected iPhone/Android devices, and instant location restore from one clean dark UI.",
        deliverables: [
          "Cross-platform macOS & Windows desktop interface with interactive map canvas",
          "Saved Places library, custom multi-stop routes & connected device manager",
          "Device-bound licensing & 2-minute plug-and-play USB + Wi-Fi setup",
        ],
        tags: ["Flutter Desktop", "macOS & PC", "USB & Wi-Fi Sync", "UI Design"],
        img: "assets/proj-pinpop-desktop.jpg",
        alt: "PinPop Flutter desktop app for Mac and Windows showing saved places and connected iPhone",
        url: "pinpop.lol · Flutter Desktop",
      },
      {
        eyebrow: "DESKTOP APPLICATION",
        name: "SparkMind — Intelligent Desktop Assistant",
        sub: "Observe → Interpret → Delegate → Act",
        desc: "Context-aware desktop digital assistant combining natural language processing, real-time screen and system monitoring, multi-app automation, and role-scoped multi-agent orchestration.",
        deliverables: [
          "Context-aware NLP engine & real-time screen/system workflow monitoring",
          "Role-scoped multi-agent task delegation across desktop apps",
          "Analytics dashboard tracking automation performance & quality scores",
        ],
        tags: ["Desktop App", "Multi-Agent", "Python & NLP", "Automation"],
        img: "assets/proj-sparkmind.jpg",
        alt: "SparkMind intelligent desktop assistant dashboard",
        url: "sparkmind.app",
      },
      {
        eyebrow: "AGENTIC VOICE & CRM · ENGLISH & ARABIC",
        name: "24/7 Automated Call Center & Booking Agent",
        sub: "Automated Phone Agents · Appointments · Built-In CRM",
        desc: "Dual automated phone agents (Booking Agent & Call Center Agent) operating 24/7 in English and Arabic—answering calls, booking or rescheduling appointments, warm-transferring, and saving logs directly to CRM.",
        deliverables: [
          "24/7 English & Arabic automated voice agent handling inbound calls and bookings",
          "Automated appointment rescheduling & warm transfer to human teams",
          "Built-in CRM saving call recordings, transcripts & booking history",
        ],
        tags: ["Automated Voice App", "EN / AR Bilingual", "Booking CRM", "24/7"],
        img: "assets/proj-callcenter.jpg",
        alt: "Automated Call Center and Booking Agent system",
        url: "ai-callcenter.app",
      },
      {
        eyebrow: "STRATEGY & REBRANDING PLATFORM",
        name: "ElevateX — CXO Rebranding & SWOT Suite",
        sub: "Gather → Analyse → Position → Deliver",
        desc: "Structured corporate and CXO-level rebranding system backed by SWOT intelligence, brand architecture frameworks, and digital rollout workflows.",
        deliverables: [
          "Structured SWOT analysis & executive positioning architecture",
          "End-to-end corporate rebranding blueprint & digital rollout kit",
          "Cross-functional strategy & product delivery tracking",
        ],
        tags: ["Product Strategy", "SWOT Systems", "CXO Branding"],
        img: "assets/proj-elevatex.jpg",
        alt: "ElevateX architecture and SWOT strategy platform",
        url: "elevatex.app",
      },
      {
        eyebrow: "CREATIVE AGENCY PLATFORM · UNITED KINGDOM",
        name: "Vimso LTD — Digital Agency Platform",
        sub: "United Kingdom · Web App UI, Design & GBP Setup",
        desc: "Modern dark-mode agency website and conversion system for a UK creative digital studio offering web, podcast, design, and video production.",
        deliverables: [
          "Custom UI/UX & dark editorial agency web build",
          "Service discovery architecture & free consultation booking funnel",
          "Google Business Profile setup & local UK search optimization",
        ],
        tags: ["Agency UI", "WordPress", "GBP Setup", "UK"],
        img: "assets/tz-vimso.jpg",
        alt: "Vimso LTD UK creative agency platform",
        url: "vimso.co.uk",
      },
    ],
  },
  design: {
    kicker: "03 / BRANDS, GRAPHIC DESIGN & VIDEO",
    title: "Design, Video & Brand Building",
    desc: "Full creative direction for Scents Enclave (@scentsenclavepk — 223+ posts), multi-part Urdu/English identity packages, viral campaign posters, video editing, reels, and hospitality visuals.",
    bullets: [
      { icon: "✦", text: "Scents Enclave — Luxury fragrance house storefront, packaging & 223+ Instagram posts" },
      { icon: "▶", text: "Viral graphic campaigns (Scent City VI), Perfume Trio ads & short-form product reels" },
      { icon: "✎", text: "Dervaish ki Baithak (NY) — 6-part brand kit, Nastaliq Urdu typography & video editing" },
      { icon: "◐", text: "High-CTR YouTube/TikTok thumbnails, color-graded reels & beat-synced pacing" },
      { icon: "◈", text: "Clay Handi (Buffalo, NY) — Restaurant visual direction & social media design" },
    ],
    projects: [
      {
        eyebrow: "SCENTS ENCLAVE · VIRAL GRAPHIC CAMPAIGN",
        name: "Scent City VI — 3-Panel Poster Series",
        sub: "@scentsenclavepk · Raw Elegance & Aqua Vitality Visual Campaign",
        desc: "High-impact GTA-inspired 3-panel graphic design campaign created for Scents Enclave's Instagram feed—blending bold editorial typography, product compositing, and luxury bottle staging.",
        deliverables: [
          "3-part interconnected Instagram grid campaign (Raw Elegance & Aqua Vitality)",
          "Custom bottle compositing, typography direction & high-contrast art direction",
          "Built for organic shares, saves, and Meta Ads creative testing",
        ],
        tags: ["Graphic Design", "Campaign Posters", "@scentsenclavepk"],
        img: "assets/scents-campaign-posters.jpg",
        alt: "Scents Enclave Scent City VI 3-panel graphic design campaign posters",
        url: "@scentsenclavepk · Campaign",
      },
      {
        eyebrow: "SCENTS ENCLAVE · PRODUCT REELS & UGC COLLABS",
        name: "Fragrance Reels, Packaging & Barter Collab",
        sub: "@scentsenclavepk · 223+ Posts · 2.8K+ Followers",
        desc: "End-to-end creative direction for Scents Enclave's Instagram—including the viral Barter Collab design (394 likes / 369 comments), purple floral-embossed gift boxes, 7-bottle flat-lays, and Imperial Musk product reels.",
        deliverables: [
          "Barter Collab creator recruitment graphic & UGC campaign templates",
          "Short-form product video reels (Imperial Musk, Roshana Gulana, flat-lays)",
          "Luxury purple & gold packaging presentation & storytelling hooks",
        ],
        tags: ["Video Reels", "Product Photography", "Packaging", "UGC"],
        img: "assets/scents-ig-showcase.jpg",
        alt: "Scents Enclave Instagram creative showcase featuring Barter Collab design, gift box, flat-lay, and Imperial Musk reel",
        url: "@scentsenclavepk · Reels",
      },
      {
        eyebrow: "SCENTS ENCLAVE · PERFORMANCE AD CREATIVES",
        name: "Perfume Trio, Studio Posters & 11.11 Sale",
        sub: "Conversion Ad Creatives · Meta Ads & Social Media Design",
        desc: "Sales-focused static and video ad creatives designed for Scents Enclave—featuring Perfume Trio bundle offers, 'I Need Vitamin Perfumes' studio visuals, and 11.11 50K Cash Prize promo designs.",
        deliverables: [
          "Offer-driven e-commerce bundle posters (Perfume Trio pricing hierarchy)",
          "Studio lifestyle brand posters & seasonal 11.11 sale promotional graphics",
          "Creative variants built specifically for high-CTR Meta Ads funnels",
        ],
        tags: ["Ad Creatives", "Social Media Design", "Conversion Graphics"],
        img: "assets/scents-ads-packaging.jpg",
        alt: "Scents Enclave Perfume Trio bundle ad, Vitamin Perfumes studio poster, and 11.11 sale creative",
        url: "@scentsenclavepk · Ads",
      },
      {
        eyebrow: "SCENTS ENCLAVE · SHOPIFY UI & BRAND",
        name: "Scents Enclave — Luxury Perfume Storefront",
        sub: "scentsenclave.com · 29 Long-Wear Perfumes · Signature 30% & Royal 50%",
        desc: "Direct-to-consumer Pakistani fragrance house selling 29 Men's, Women's, Unisex, Gift Bundle & Tester SKUs through a custom luxury Shopify storefront.",
        deliverables: [
          "Custom Shopify storefront UI design & luxury gold/cream brand identity",
          "Full 29-SKU catalog merchandising across Signature 30% & Royal 50% tiers",
          "Integrated Meta Ads acquisition, Instagram content & technical SEO",
        ],
        tags: ["Shopify UI", "Fragrance Brand", "E-Commerce"],
        img: "assets/proj-scents-enclave.jpg",
        alt: "Scents Enclave Shopify fragrance storefront",
        url: "scentsenclave.com",
      },
      {
        eyebrow: "URDU MEDIA & PUBLISHING · BROOKLYN, NEW YORK",
        name: "Dervaish ki Baithak",
        sub: "6-Part Brand Package · Video Editing · YouTube & TikTok",
        desc: "Built a complete 6-part brand package (logo suite, parchment/walnut/bronze palette, Nastaliq Urdu & classic serif typography) and manage ongoing video editing, thumbnails, captions, and YouTube/TikTok publishing.",
        deliverables: [
          "Complete 6-part Urdu & English visual brand identity & typography system",
          "Short-form & long-form video editing, pacing & subtitle design",
          "YouTube & TikTok covers, thumbnails, titles, captions & publishing",
        ],
        tags: ["Video Editing", "Brand Package", "YouTube & TikTok"],
        img: "assets/proj-dervaish.jpg",
        alt: "Dervaish ki Baithak video editing and brand identity",
        url: "dervaish-ki-baithak",
      },
      {
        eyebrow: "RESTAURANT & HOSPITALITY · BUFFALO, NEW YORK",
        name: "Clay Handi",
        sub: "clayhandi.com · Visual Content & Social Media Direction",
        desc: "Visual content planning, hospitality branding graphics, and social media channel management for Buffalo's iconic open-fire Pakistani clay-pot restaurant.",
        deliverables: [
          "Warm culinary art direction & social media post templates",
          "Monthly content planning, scheduling & brand storytelling",
          "Consistent cross-platform visual presence for US diners",
        ],
        tags: ["Graphic Design", "Social Content", "Hospitality"],
        img: "assets/proj-clayhandi.jpg",
        alt: "Clay Handi restaurant website and visual design",
        url: "clayhandi.com",
      },
    ],
  },
  growth: {
    kicker: "04 / SEO, META ADS, GOOGLE ADS & EXCEL M365",
    title: "Growth Marketing & Confidential Excel Systems",
    desc: "Real SEO, Local SEO, Paid SEO, Google Ads, Meta Ads & Lead Generation paired with executive Microsoft Excel & 365 dashboards (confidential client figures blurred).",
    bullets: [
      { icon: "⌕", text: "Technical SEO, Local SEO (Google Map Pack), On-Page & Off-Page SEO" },
      { icon: "⌖", text: "Meta Ads, Google Ads / PPC, Lead Generation & Social Media Marketing" },
      { icon: "▦", text: "Executive P&L, financial models & multi-region revenue Excel dashboards" },
      { icon: "⊞", text: "Automated ROAS / CPL attribution workbooks (SUMIFS, INDEX/MATCH)" },
      { icon: "🔒", text: "Inventory, SKU valuation & Microsoft 365 operations trackers (XLOOKUP)" },
    ],
    projects: [
      {
        eyebrow: "META ADS · SEARCH CONSOLE · LOCAL SEO",
        name: "Multi-Client SEO, Lead Gen & Meta Ads Dashboard",
        sub: "Meta Ads Manager · Search Console · Local Map Pack (Spend Blurred)",
        desc: "Real multi-region growth execution spanning Local Map Pack #1–#3 rankings in Pennsylvania & Pakistan, Paid SEO in the UAE, and high-ROAS Meta Ads for e-commerce & service brands.",
        deliverables: [
          "Meta Ads ABO/CBO campaign architecture, creative testing & ROAS scaling",
          "Local SEO & Google Business Profile ranking into Top 3 Map Packs",
          "Technical SEO, Paid Search capture & unified 90-day lead reporting",
        ],
        tags: ["Meta Ads Expert", "Local & Paid SEO", "Lead Generation", "SMM"],
        img: "assets/seo-meta-dashboard.png",
        alt: "Meta Ads Manager and Search Console Local SEO analytics dashboard with confidential spend blurred",
        url: "Meta Ads · Search Console",
      },
      {
        eyebrow: "GOOGLE ADS LEAD GENERATION · DUBAI, UAE",
        name: "Bahawalpur Water Transport",
        sub: "Dubai, UAE · High-Speed Google Ads Lead-Gen Landing Site",
        desc: "A lean, ultra-fast lead-generation landing website for a Dubai water tanker service, engineered specifically to maximize Google Ads Quality Score and instant call/WhatsApp inquiries.",
        deliverables: [
          "Conversion-engineered landing page built specifically for Google Ads PPC",
          "Mobile click-to-call & WhatsApp lead capture above the fold",
          "Fast load performance & clean local UAE search relevance",
        ],
        tags: ["Google Ads PPC", "Lead Generation", "Landing Page", "Dubai"],
        img: "assets/tz-bahawalpur.jpg",
        alt: "Bahawalpur Water Transport Dubai lead generation landing website",
        url: "dubai-water-tanker.ae",
      },
      {
        eyebrow: "EXCEL & M365 · CONFIDENTIAL DATA BLURRED",
        name: "Executive Financial & P&L Dashboard",
        sub: "Q4_Executive_Financial_Model.xlsx · SUMIFS & Auto-Synced KPIs",
        desc: "Multi-sheet financial workbook tracking quarterly actuals, gross margins, net operating profit, and monthly revenue-vs-target charts. Client names and figures are blurred for NDA confidentiality.",
        deliverables: [
          "Automated SUMIFS multi-region P&L & quarterly variance tracking",
          "Executive KPI summary cards & monthly revenue-vs-target visuals",
          "Audit-ready Microsoft 365 workbook structure with clean tabs",
        ],
        tags: ["Excel Expert", "P&L Model", "SUMIFS", "NDA Redacted"],
        img: "assets/excel-financial-model.png",
        alt: "Microsoft Excel Executive Financial and P&L Dashboard with confidential data blurred",
        url: "Q4_Executive_Financial_Model.xlsx",
      },
      {
        eyebrow: "META ADS & SEO · CONFIDENTIAL DATA BLURRED",
        name: "Meta Ads, Local SEO & Paid SEO Attribution Sheet",
        sub: "Growth_ROAS_Attribution_M365.xlsx · INDEX/MATCH · Blended ROAS",
        desc: "Full-funnel marketing attribution workbook uniting Meta Ads spend, Local SEO calls, Paid SEO clicks, and Lead Generation CPL into formula-driven ROAS dashboards.",
        deliverables: [
          "Dynamic INDEX/MATCH & IFERROR attribution across all paid & organic channels",
          "Automated CPL, CTR, and blended ROAS benchmarking",
          "Client-safe reporting views with redacted sensitive ad budgets",
        ],
        tags: ["ROAS Workbook", "INDEX/MATCH", "Microsoft 365", "NDA Redacted"],
        img: "assets/excel-marketing-tracker.png",
        alt: "Microsoft Excel Meta Ads and SEO ROAS attribution tracker with blurred confidential metrics",
        url: "Growth_ROAS_Attribution_M365.xlsx",
      },
      {
        eyebrow: "OPERATIONS & M365 · CONFIDENTIAL DATA BLURRED",
        name: "Inventory Control & M365 Operations Master",
        sub: "Operations_Inventory_M365.xlsx · XLOOKUP · Reorder Alerts",
        desc: "Structured SKU valuation and automated reorder-flag workbook engineered for retail & fragrance supply-chain operations, with confidential supplier pricing and stock counts blurred.",
        deliverables: [
          "XLOOKUP unit-cost valuation & automated low-stock reorder flags",
          "Multi-tab operations master (Inventory, Supplier POs, Payroll, Automate Log)",
          "Built for Microsoft 365 team collaboration & executive oversight",
        ],
        tags: ["Microsoft 365", "XLOOKUP", "Inventory Control", "NDA Redacted"],
        img: "assets/excel-inventory-operations.png",
        alt: "Microsoft Excel inventory control and operations master workbook with confidential supplier data blurred",
        url: "Operations_Inventory_M365.xlsx",
      },
    ],
  },
  flow: {
    kicker: "05 / AUTOMATED WORKFLOWS",
    title: "Automated Workflows",
    desc: "End-to-end workflows that take repetitive data and ad operations off people's plates: Excel data pipelines, portal submissions, and ad-account automation.",
    bullets: [
      { icon: "⇄", text: "Excel data pipelines that auto-sort and route weekly files" },
      { icon: "⇪", text: "Portal submission flow: RTO Abbottabad portal, then the FBR portal" },
      { icon: "⌖", text: "Meta Ads autopilot: rule-based budget and creative decisions (in testing)" },
      { icon: "▦", text: "Excel & Microsoft 365 automation: lookups, reorder alerts, ROAS ledgers" },
      { icon: "✓", text: "Scheduled digests and notifications over WhatsApp or email" },
    ],
    projects: [
      {
        eyebrow: "FBR PROJECT · RTO ABBOTTABAD",
        name: "FBR Weekly Excel Segregation Workflow",
        sub: "fbr-invoice-pro.tech · Automated data routing to RTO Abbottabad and FBR portals",
        desc: "Automated workflow for the RTO Abbottabad FBR project. Six Excel files arrive every week; the workflow segregates the incoming data automatically and submits it to the RTO Abbottabad portal first, then on to the original FBR portal.",
        deliverables: [
          "Automatic segregation of the six weekly Excel files, with no manual sorting",
          "Two-stage submission: RTO Abbottabad portal first, then the FBR portal",
          "Built to work alongside the FBR Invoice Pro invoicing platform",
        ],
        tags: ["Excel Automation", "FBR", "RTO Abbottabad", "Portal Workflow"],
        img: "assets/fbr-hero.jpg",
        alt: "FBR Invoice Pro platform homepage",
        url: "fbr-invoice-pro.tech",
      },
      {
        eyebrow: "FBR INVOICE PRO · PLATFORM",
        name: "FBR Invoice Pro — Submission Flow",
        sub: "Create account, set up invoices, send and track",
        desc: "The platform this workflow connects to: an FBR-compliant invoicing service with Excel import and export, bulk send to FBR, purchase and sales invoices, supplier management, and reports.",
        deliverables: [
          "Three-step flow: create account, create invoices, send to FBR and track",
          "Excel import and export plus bulk send to FBR on higher plans",
          "Automated tax calculations and submission tracking",
        ],
        tags: ["FBR Compliance", "Excel Import", "Bulk Send", "Invoicing"],
        img: "assets/fbr-process.jpg",
        alt: "FBR Invoice Pro how it works: create account, set up, send and track",
        url: "fbr-invoice-pro.tech",
      },
      {
        eyebrow: "META ADS · WORKFLOW IN TESTING",
        name: "Meta Ads Autopilot Workflow",
        sub: "Graph API · Rule-based decisions · Excel ROAS ledger · Scheduled digest",
        desc: "A five-step workflow that pulls ad-set performance from the Meta Graph API, applies budget and creative rules, logs results to an Excel ROAS ledger, and sends a scheduled summary. Currently in testing; the preview shows the architecture with sample data.",
        deliverables: [
          "Scheduled pull of ad-set metrics from the Meta Graph API",
          "Rule-based pause, scale and creative-rotation decisions",
          "Automatic Excel ROAS ledger updates and a summary digest",
        ],
        tags: ["Meta Ads", "Workflow Automation", "Excel Ledger", "In Testing"],
        img: "assets/workflow-meta-autopilot.png",
        alt: "Meta Ads autopilot workflow diagram with sample data",
        url: "Meta Ads Autopilot · Preview",
      },
      {
        eyebrow: "EXCEL & MICROSOFT 365 · SAMPLE DATA BLURRED",
        name: "Excel Workflow Automation",
        sub: "XLOOKUP · SUMIFS · Conditional reorder flags · M365 sync",
        desc: "Excel workbooks that run on formulas instead of manual updates: lookups for unit cost, automatic reorder flags, and ROAS attribution that refreshes as new data is pasted in.",
        deliverables: [
          "XLOOKUP valuation and automatic low-stock reorder flags",
          "SUMIFS and INDEX/MATCH reporting that refreshes with new data",
          "Shared through Microsoft 365 for team access",
        ],
        tags: ["Excel", "Microsoft 365", "XLOOKUP", "Automation"],
        img: "assets/excel-inventory-operations.png",
        alt: "Excel inventory workflow workbook with sample data blurred",
        url: "Operations_Inventory_M365.xlsx",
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

  const panel = document.getElementById("door-detail-panel");
  if (panel) {
    panel.classList.remove("flip-in");
    void panel.offsetWidth;
    panel.classList.add("flip-in");
  }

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

function openDoorShowcase(key) {
  const data = doorCatalog[key];
  if (!data || !mainView || !showcaseView || !stackingCards) return;

  closeMobileDrawer();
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
            <div class="stack-cta-row">
              <button type="button" class="pill-btn pill-primary open-case-study" data-door-key="${key}" data-proj-idx="${idx}">
                <span>View case study</span>
                <span class="btn-arrow-circle" aria-hidden="true">→</span>
              </button>
              <button type="button" class="pill-btn pill-outline open-project-modal">Request similar</button>
            </div>
          </div>
          <div class="stack-media">
            <div class="display-mockup">
              <div class="display-bar">
                <span class="win-dots"><i></i><i></i><i></i></span>
                <span>${proj.url}</span>
                <span>Tap to zoom</span>
              </div>
              <div class="display-screen">
                <img src="${proj.img}" alt="${proj.alt}" class="zoomable-img" />
              </div>
            </div>
          </div>
        </article>
      `)
      .join("");

    mainView.classList.add("is-hidden");
    showcaseView.classList.add("active");
    showcaseView.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    bindShowcaseInteractions();
  }, 420);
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
    closeMobileDrawer();
    if (showcaseView && showcaseView.classList.contains("active")) {
      showcaseView.classList.remove("active");
      showcaseView.setAttribute("aria-hidden", "true");
      mainView.classList.remove("is-hidden");
    }
  });
});

// 4. On-Site Case Study Modal (Zero External Redirects)
const csModal = document.getElementById("case-study-modal");
const closeCsBtn = document.getElementById("close-case-study");
const csEyebrow = document.getElementById("cs-eyebrow");
const csTitle = document.getElementById("cs-title");
const csSub = document.getElementById("cs-sub");
const csImg = document.getElementById("cs-img");
const csDesc = document.getElementById("cs-desc");
const csBullets = document.getElementById("cs-bullets");
const csTags = document.getElementById("cs-tags");
const csInquireBtn = document.getElementById("cs-inquire-btn");

function closeCaseStudyModal() {
  if (!csModal) return;
  csModal.classList.remove("open");
  csModal.setAttribute("aria-hidden", "true");
}

function openCaseStudyModal(doorKey, idx) {
  const door = doorCatalog[doorKey];
  const proj = door && door.projects[idx];
  if (!proj || !csModal) return;

  if (csEyebrow) csEyebrow.textContent = proj.eyebrow;
  if (csTitle) csTitle.textContent = proj.name;
  if (csSub) csSub.textContent = proj.sub;
  if (csImg) {
    csImg.src = proj.img;
    csImg.alt = proj.alt;
  }
  if (csDesc) csDesc.textContent = proj.desc;
  if (csBullets) {
    csBullets.innerHTML = (proj.deliverables || [])
      .map((item) => `<li>${item}</li>`)
      .join("");
  }
  if (csTags) {
    csTags.innerHTML = proj.tags.map((t) => `<span>${t}</span>`).join("");
  }
  csModal.classList.add("open");
  csModal.setAttribute("aria-hidden", "false");
}

if (closeCsBtn && csModal) {
  closeCsBtn.addEventListener("click", closeCaseStudyModal);
  csModal.addEventListener("click", (e) => {
    if (e.target === csModal) closeCaseStudyModal();
  });
}

if (csInquireBtn) {
  csInquireBtn.addEventListener("click", () => {
    closeCaseStudyModal();
  });
}

function bindShowcaseInteractions() {
  document.querySelectorAll(".open-case-study").forEach((btn) => {
    btn.onclick = () => {
      openCaseStudyModal(btn.dataset.doorKey, Number(btn.dataset.projIdx));
    };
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

// 6. Contact Modal & Lightbox
const projectModal = document.getElementById("project-modal");
const closeModalBtn = document.getElementById("close-modal");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function bindModalTriggers() {
  document.querySelectorAll(".open-project-modal").forEach((btn) => {
    btn.onclick = () => {
      closeCaseStudyModal();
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
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const service = data.get("service") || "";
    const message = data.get("message") || "";
    const waText = encodeURIComponent(
      `Hi Umer! My name is ${name} (${email}).\nProject: ${service}\nBrief: ${message}`
    );
    window.open(`https://wa.me/923280954015?text=${waText}`, "_blank", "noopener,noreferrer");
    formStatus.textContent = `Opening WhatsApp (+92 328 0954015) with your "${service}" brief ready to send!`;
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

// 7. Reel-style door hover: spotlight hovered door, dim the rest, blinking pill follows the pointer
(function initDoorHover() {
  const pill = document.getElementById("door-cursor-pill");
  const row = document.getElementById("doors-row");
  if (!pill || !row || !window.matchMedia("(hover: hover)").matches) return;

  document.querySelectorAll(".door-slot").forEach((slot) => {
    slot.addEventListener("mouseenter", () => {
      row.classList.add("has-hover");
      slot.classList.add("is-hovered");
      pill.textContent = slot.classList.contains("is-selected") ? "Step inside" : "Open the door";
      pill.classList.add("visible");
    });
    slot.addEventListener("mousemove", (e) => {
      pill.style.left = `${e.clientX}px`;
      pill.style.top = `${e.clientY}px`;
    });
    slot.addEventListener("mouseleave", () => {
      row.classList.remove("has-hover");
      slot.classList.remove("is-hovered");
      pill.classList.remove("visible");
    });
  });
})();
