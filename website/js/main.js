/* Anandam Ranchi */

const AMENITIES = [
  { name: "Swimming Pool", image: "assets/images/swimming-pool.jpg", desc: "Calm pool spaces designed for refreshment, relaxation, and everyday balance." },
  { name: "Kids Play Area", image: "assets/images/kids-play.jpg", desc: "Safe outdoor play zones where children can learn, explore, and grow joyfully." },
  { name: "Gymnasium", image: "assets/images/gymnasium.jpg", desc: "A well-equipped fitness space to keep you active, motivated, and focused on wellness." },
  { name: "Yoga Room", image: "assets/images/yoga-room.jpg", desc: "A dedicated wellness area for inner balance, calm, and mindful living." },
  { name: "Community Hall", image: "assets/images/community-hall.jpg", desc: "A generous gathering space for celebrations, meetings, and shared moments." },
  { name: "Indoor Games", image: "assets/images/indoor-games.jpg", desc: "Engaging indoor recreation for fun, relaxation, and quality family time." },
  { name: "Badminton Court", image: "assets/images/badminton-court.jpg", desc: "A dedicated court to stay active, competitive, and energized every day." },
  { name: "Temple and Garden", image: "assets/images/fountain-evening.jpg", desc: "A serene temple setting surrounded by landscaped greens and evening calm." },
  { name: "Open Air Theatre", image: "assets/images/podium-day.jpg", desc: "An outdoor amphitheatre for community events, performances, and gatherings." },
  { name: "Green Landscape", image: "assets/images/east-landscape.jpg", desc: "Open lawns and landscaped areas that bring nature into everyday living." },
];

const ESSENTIALS = [
  "CCTV Surveillance", "Boom Barrier", "Visitor Parking", "Vastu Compliant",
  "3-Side Open Homes", "24x7 Security", "EV Charging", "Senior Citizen Area",
];

const GALLERY = [
  { src: "assets/images/aerial-evening.jpg", label: "Aerial Evening", cat: "exterior" },
  { src: "assets/images/entrance-gate.jpg", label: "Entrance Gate", cat: "exterior" },
  { src: "assets/images/east-landscape.jpg", label: "East Landscape", cat: "lifestyle" },
  { src: "assets/images/fountain-evening.jpg", label: "Fountain Evening", cat: "lifestyle" },
  { src: "assets/images/swimming-pool.jpg", label: "Swimming Pool", cat: "amenity" },
  { src: "assets/images/badminton-court.jpg", label: "Badminton Court", cat: "amenity" },
  { src: "assets/images/kids-play.jpg", label: "Kids Play Area", cat: "amenity" },
  { src: "assets/images/podium-day.jpg", label: "Podium View", cat: "lifestyle" },
  { src: "assets/images/side-evening.jpg", label: "Side Evening", cat: "exterior" },
  { src: "assets/images/driveway-day.jpg", label: "Driveway", cat: "exterior" },
  { src: "assets/images/east-elevation-night.jpg", label: "Night Elevation", cat: "exterior" },
  { src: "assets/images/gymnasium.jpg", label: "Gymnasium", cat: "amenity" },
  { src: "assets/images/community-hall.jpg", label: "Community Hall", cat: "amenity" },
];

const INTERIORS = [
  { img: "assets/images/entrance-lobby.jpg", label: "Entrance Lobby", desc: "A refined arrival experience." },
  { img: "assets/images/living-dining.jpg", label: "Living and Dining", desc: "Spacious rooms for everyday family life." },
  { img: "assets/images/master-bedroom.jpg", label: "Master Bedroom", desc: "Calm, private, and beautifully finished." },
  { img: "assets/images/kitchen.jpg", label: "Kitchen", desc: "Premium fittings and generous counter space." },
  { img: "assets/images/bathroom.jpg", label: "Bathroom", desc: "Quality fixtures and smart storage." },
];

const UNITS = window.ANANDAM_PROJECT.units;
const PROJECT_DISTANCES = window.ANANDAM_PROJECT.distances;
const PLAN_ASSET_VERSION = "3";

function planAssetUrl(path) {
  return `${path}?v=${PLAN_ASSET_VERSION}`;
}

const SPECS = [
  { title: "Structure", content: "RCC framed structure with AAC block infill walls, seismic zone compliant." },
  { title: "Elevator", content: "2 elevators per block - Kone, Otis, or Johnson equivalent (15 PAX and 8 PAX)." },
  { title: "Doors", content: "Flush doors with WPC frames. UPVC sliding balcony doors. Ultra lock on main door." },
  { title: "Flooring", content: "Vitrified tiles 600x1200mm in living, bedrooms, kitchen. Anti-skid in toilets." },
  { title: "Toilets", content: "Glazed wall tiles. Jaquar sanitary fittings and CP fittings. Geyser and exhaust provision." },
  { title: "Wall Finish", content: "External waterproof paint. Internal putty and primer." },
  { title: "Fire Fighting", content: "Fire fighting devices per Jharkhand fire safety norms." },
  { title: "Other Services", content: "Generator backup, rooftop solar, lightning arrestor, STP, rainwater harvesting, organic waste composter." },
  { title: "Water Supply", content: "Underground and overhead tanks. Recycled STP water for flushing." },
  { title: "Electrical", content: "Concealed copper wiring. L and T, Polycab, or Havells MCB. Schneider or Phillips switches." },
  { title: "Windows", content: "UPVC or aluminum framed windows with 2.5 track." },
  { title: "Kitchen", content: "Granite or quartz counter, ceramic wall tiles, SS sink, chimney, geyser, and RO provision." },
];

// Header scroll
const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 60);
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = (docH > 0 ? (window.scrollY / docH) * 100 : 0) + "%";
});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuClose = document.getElementById("mobileMenuClose");

function setMobileMenuOpen(open) {
  menuToggle.classList.toggle("open", open);
  mobileMenu.classList.toggle("open", open);
  mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
  document.body.classList.toggle("menu-open", open);
  if (open) {
    document.body.style.overflow = "hidden";
  } else if (!document.body.classList.contains("concierge-open")) {
    document.body.style.overflow = "";
  }
}

function closeMobileMenu() {
  setMobileMenuOpen(false);
}

menuToggle.addEventListener("click", () => {
  setMobileMenuOpen(!mobileMenu.classList.contains("open"));
});

mobileMenuClose?.addEventListener("click", closeMobileMenu);

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Scroll spy
const navLinks = document.querySelectorAll(".header-nav a");
const sections = document.querySelectorAll("section[id]");

const spyObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === entry.target.id);
      });
    }
  });
}, { threshold: 0.3, rootMargin: "-80px 0px -55% 0px" });

sections.forEach((s) => spyObs.observe(s));

// Reveal
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

// Countdown counters
function formatCount(value, format) {
  if (format === "comma") return Math.floor(value).toLocaleString();
  return String(Math.floor(value));
}

document.querySelectorAll("[data-count]").forEach((el) => {
  const obs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    const target = parseInt(el.dataset.count, 10);
    const format = el.dataset.format || "number";
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 2200, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = formatCount(eased * target, format);
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        el.classList.add("fact-counted");
      }
    };
    requestAnimationFrame(tick);
    obs.unobserve(el);
  }, { threshold: 0.4 });
  obs.observe(el);
});

// Autoplay muted videos when in view (mobile-friendly)
document.querySelectorAll(".autoplay-video").forEach((video) => {
  video.muted = true;
  const playVideo = () => video.play().catch(() => {});
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) playVideo();
    else video.pause();
  }, { threshold: 0.35 });
  obs.observe(video);
  if (video.autoplay) playVideo();
});

// Location distances beside the location film
document.getElementById("locationDistanceList").innerHTML = `
  <div class="location-distance-head">
    <span class="address-label">Key Distances</span>
    <h3>Everything you need, close by.</h3>
    <p>Same landmarks shown in the location film - schools, healthcare, transit, and city hubs.</p>
  </div>
  <ul class="location-distance-list">
    ${PROJECT_DISTANCES.map((d, i) => `
      <li class="location-distance-item ${i < 4 ? "location-distance-item--near" : ""}">
        <span class="location-distance-km">${d.km}</span>
        <span class="location-distance-name">${d.name}</span>
      </li>`).join("")}
  </ul>`;

// Homes explorer
const homePicker = document.getElementById("homePicker");
const homeDetailInfo = document.getElementById("homeDetailInfo");
const homePlanImg = document.getElementById("homePlanImg");
const homeIsoImg = document.getElementById("homeIsoImg");
let activeHome = 0;
let homeFilter = "all";

function formatRoomDim(size) {
  return size.replace(/\s*x\s*/gi, " x ");
}

function roomScheduleHtml(rooms) {
  if (!rooms?.length) return "";
  const rows = rooms.map((r) => `
    <li>
      <span class="room-schedule-name">${r.name}</span>
      <span class="room-schedule-leader" aria-hidden="true"></span>
      <span class="room-schedule-dim">${formatRoomDim(r.size)}</span>
    </li>`).join("");
  return `
    <div class="room-schedule">
      <div class="room-schedule-head">
        <span>Room schedule</span>
        <span>Approx. dimensions</span>
      </div>
      <ul class="room-schedule-list">${rows}</ul>
    </div>`;
}

function renderHomePicker() {
  homePicker.innerHTML = UNITS.map((u, i) => {
    const hidden = homeFilter !== "all" && u.bhkNum !== parseInt(homeFilter, 10);
    return `<button class="home-pick ${u.bhkNum === 4 ? "pick-four" : ""} ${i === activeHome ? "active" : ""} ${hidden ? "hidden" : ""}" data-index="${i}" type="button">
      <div class="home-pick-top">
        <span class="home-pick-num">Home ${u.id}</span>
        <span class="home-pick-bhk">${u.bhk}</span>
      </div>
      <span class="home-pick-area">${u.superBuiltUp.toLocaleString()}</span>
      <span class="home-pick-unit">sq.ft. super built-up</span>
    </button>`;
  }).join("");

  homePicker.querySelectorAll(".home-pick").forEach((btn) => {
    btn.addEventListener("click", () => selectHome(parseInt(btn.dataset.index, 10)));
  });
}

function selectHome(index) {
  const u = UNITS[index];
  activeHome = index;
  homeDetailInfo.innerHTML = `
    <div class="home-detail-head">
      <div class="home-detail-identity">
        <span class="home-detail-num">Home ${u.id}</span>
        <h3>${u.bhk}</h3>
        <p class="home-floors">${u.floors}</p>
      </div>
      <div class="home-area-tiles">
        <div class="area-tile">
          <strong>${u.builtUp.toLocaleString()}</strong>
          <span>Built Up sq.ft.</span>
        </div>
        <div class="area-tile area-tile--accent">
          <strong>${u.superBuiltUp.toLocaleString()}</strong>
          <span>Super Built Up sq.ft.</span>
        </div>
      </div>
    </div>
    ${roomScheduleHtml(u.rooms)}`;
  const planSrc = planAssetUrl(u.plan);
  const isoSrc = planAssetUrl(u.iso);
  homePlanImg.alt = `Home ${u.id} floor plan (top-down layout)`;
  homeIsoImg.alt = `Home ${u.id} isometric view (3D perspective)`;
  [homePlanImg, homeIsoImg].forEach((img) => { img.style.opacity = "0"; });
  let loaded = 0;
  const reveal = () => {
    loaded += 1;
    if (loaded === 2) [homePlanImg, homeIsoImg].forEach((img) => { img.style.opacity = "1"; });
  };
  homePlanImg.onload = reveal;
  homeIsoImg.onload = reveal;
  homePlanImg.src = planSrc;
  homeIsoImg.src = isoSrc;
  homePicker.querySelectorAll(".home-pick").forEach((b, i) => b.classList.toggle("active", i === index));
}

document.querySelectorAll("#homeFilters .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#homeFilters .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    homeFilter = chip.dataset.filter;
    renderHomePicker();
    const idx = UNITS.findIndex((u) => homeFilter === "all" || u.bhkNum === parseInt(homeFilter, 10));
    if (idx >= 0) selectHome(idx);
  });
});

renderHomePicker();
selectHome(0);

document.getElementById("planZoomBtn").addEventListener("click", () => {
  const u = UNITS[activeHome];
  openLightbox(planAssetUrl(u.plan), `Home ${u.id} - ${u.bhk} Floor Plan`, [
    { src: planAssetUrl(u.plan), label: `Home ${u.id} Floor Plan` },
    { src: planAssetUrl(u.iso), label: `Home ${u.id} Isometric View` },
  ]);
});

document.getElementById("isoZoomBtn").addEventListener("click", () => {
  const u = UNITS[activeHome];
  openLightbox(planAssetUrl(u.iso), `Home ${u.id} - ${u.bhk} Isometric View`, [
    { src: planAssetUrl(u.plan), label: `Home ${u.id} Floor Plan` },
    { src: planAssetUrl(u.iso), label: `Home ${u.id} Isometric View` },
  ]);
});

document.getElementById("sitePlanFrame").addEventListener("click", () => {
  openLightbox("assets/plans/site-plan.jpg", "Master Site Plan");
});

// Enquire form unit options — 3 / 4 BHK only (set in HTML)

function buildWhatsAppEnquiry({ name, phone, unit, message }) {
  let text = `Hello Level Up Buildcon,

My name is ${name}. I am interested in Anandam Ranchi at Kathal More.

Phone: ${phone}
Configuration: ${unit}`;

  if (message) {
    text += `

${message}`;
  }

  text += `

I would like to schedule a site visit at a convenient time.

Thank you!`;

  return text;
}

// WhatsApp float — intro message from project data
const whatsappFloat = document.getElementById("whatsappFloat");
if (whatsappFloat && window.ANANDAM_PROJECT?.whatsappIntro) {
  const intro = encodeURIComponent(window.ANANDAM_PROJECT.whatsappIntro);
  whatsappFloat.href = `https://wa.me/${window.ANANDAM_PROJECT.whatsapp}?text=${intro}`;
}

// Enquire form — sends enquiry via WhatsApp to sales
document.getElementById("enquireForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const unit = form.unit.value;
  const msg = form.message.value.trim();
  const whatsapp = window.ANANDAM_PROJECT?.whatsapp || "919031811991";
  const text = encodeURIComponent(buildWhatsAppEnquiry({ name, phone, unit, message: msg }));
  window.open(`https://wa.me/${whatsapp}?text=${text}`, "_blank");
  form.innerHTML = `<div class="form-done"><h3>Almost done, ${name.split(" ")[0]}</h3><p>WhatsApp should open with your enquiry ready to send. Tap <strong>Send</strong> and our team at +91 90318 11991 will get back to you shortly.</p></div>`;
});
const amenityEditorial = document.getElementById("amenityEditorial");
amenityEditorial.innerHTML = AMENITIES.map((a, i) => `
  <article class="amenity-row" data-src="${a.image}" data-label="${a.name}">
    <div class="amenity-row-img">
      <img src="${a.image}" alt="${a.name}" loading="${i < 2 ? "eager" : "lazy"}">
    </div>
    <div class="amenity-row-copy">
      <h3>${a.name}</h3>
      <p>${a.desc}</p>
    </div>
  </article>`).join("");

amenityEditorial.querySelectorAll(".amenity-row").forEach((row) => {
  row.addEventListener("click", () => openLightbox(
    row.dataset.src,
    row.dataset.label,
    AMENITIES.map((a) => ({ src: a.image, label: a.name }))
  ));
});

document.getElementById("essentialsGrid").innerHTML = ESSENTIALS.map((e) => {
  const span = e.length > 22 ? "essential-item--wide" : e.length > 16 ? "essential-item--mid" : "";
  return `<div class="essential-item ${span}"><span class="essential-dot"></span>${e}</div>`;
}).join("");

// Interiors
const interiorsRow = document.getElementById("interiorsRow");
interiorsRow.innerHTML = INTERIORS.map((item, i) => `
  <article class="interior-tile ${i === 0 ? "interior-tile--feature" : ""}" data-src="${item.img}" data-label="${item.label}">
    <div class="interior-tile-img"><img src="${item.img}" alt="${item.label}" loading="lazy"></div>
    <div class="interior-tile-body">
      <h4>${item.label}</h4>
      <p>${item.desc}</p>
    </div>
  </article>`).join("");

interiorsRow.querySelectorAll(".interior-tile").forEach((tile) => {
  tile.addEventListener("click", () => openLightbox(
    tile.dataset.src,
    tile.dataset.label,
    INTERIORS.map((i) => ({ src: i.img, label: i.label }))
  ));
});

// Gallery
const galleryGrid = document.getElementById("galleryGrid");
let galleryFilter = "all";

function renderGallery() {
  const items = galleryFilter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === galleryFilter);
  const layoutCycle = ["gallery-item--wide", "", "gallery-item--tall", "", "gallery-item--wide", ""];
  galleryGrid.innerHTML = items.map((item, i) => `
    <div class="gallery-item ${layoutCycle[i % layoutCycle.length]}" data-src="${item.src}" data-label="${item.label}">
      <img src="${item.src}" alt="${item.label}" loading="lazy">
      <span>${item.label}</span>
    </div>`).join("");

  galleryGrid.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => openLightbox(
      item.dataset.src,
      item.dataset.label,
      items.map((g) => ({ src: g.src, label: g.label }))
    ));
  });
}

document.querySelectorAll("#galleryChips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#galleryChips .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    galleryFilter = chip.dataset.filter;
    renderGallery();
  });
});
renderGallery();

// Film blocks — aerial + home walkthroughs (click to play with sound)
document.querySelectorAll(".aerial-block").forEach((block) => {
  const video = block.querySelector("video");
  const overlay = block.querySelector(".aerial-overlay");
  const playBtn = block.querySelector(".aerial-play");
  if (!video || !overlay || !playBtn) return;

  playBtn.addEventListener("click", () => {
    document.querySelectorAll(".aerial-block.playing video").forEach((other) => {
      if (other !== video) {
        other.pause();
        other.controls = false;
        other.currentTime = 0;
        other.closest(".aerial-block")?.classList.remove("playing");
      }
    });
    video.muted = false;
    video.controls = true;
    block.classList.add("playing");
    video.play().catch(() => {
      video.muted = true;
      video.play();
    });
  });

  video.addEventListener("ended", () => {
    block.classList.remove("playing");
    video.controls = false;
    video.currentTime = 0;
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) playBtn.click();
  });
});

// Specs — compact grid (all visible, no accordion)
const specGrid = document.getElementById("specGrid");
specGrid.innerHTML = SPECS.map((spec) => `
  <article class="spec-tile">
    <strong>${spec.title}</strong>
    <p>${spec.content}</p>
  </article>`).join("");

// Lightbox
const lightbox = document.getElementById("lightbox");
let lbImages = [], lbIndex = 0;

function openLightbox(src, label, images) {
  lbImages = images?.length ? images : [{ src, label }];
  lbIndex = Math.max(0, lbImages.findIndex((i) => i.src === src));
  updateLightbox();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const item = lbImages[lbIndex];
  document.getElementById("lightboxImg").src = item.src;
  document.getElementById("lightboxLabel").textContent = item.label || "";
  document.getElementById("lightboxCount").textContent = lbImages.length > 1 ? `${lbIndex + 1} / ${lbImages.length}` : "";
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => { lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length; updateLightbox(); });
document.getElementById("lightboxNext").addEventListener("click", () => { lbIndex = (lbIndex + 1) % lbImages.length; updateLightbox(); });
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length; updateLightbox(); }
  if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % lbImages.length; updateLightbox(); }
});

function openConcierge() {
  closeMobileMenu();
  window.setTimeout(() => window.openAnandamChat?.(), 250);
}

document.getElementById("openChatMobile")?.addEventListener("click", openConcierge);

window.ANANDAM_DATA = window.ANANDAM_PROJECT;
