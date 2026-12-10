/* Anandam Ranchi
 * All content is in the static HTML (crawlable without JavaScript).
 * This script only adds interactivity, so every module checks that its
 * elements exist - the same file runs on the home page and on sub-pages.
 */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const PROJECT = window.ANANDAM_PROJECT || {};
const UNITS = PROJECT.units || [];
const WHATSAPP = PROJECT.whatsapp || "919031811991";

/* Image helpers: plans/renders ship as WebP (see scripts/optimize-images.sh) */
const webp = (jpgPath) => "/" + jpgPath.replace(/^\//, "").replace(/\.jpg$/, ".webp");
const webpMid = (jpgPath) => webp(jpgPath).replace(/\.webp$/, "-1200.webp");

// Header scroll + progress
const siteHeader = $("#siteHeader");
const scrollProgress = $("#scrollProgress");
const solidHeader = siteHeader?.classList.contains("site-header--solid");

window.addEventListener("scroll", () => {
  if (siteHeader && !solidHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 60);
  if (scrollProgress) {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = (docH > 0 ? (window.scrollY / docH) * 100 : 0) + "%";
  }
}, { passive: true });

// Mobile menu
const menuToggle = $("#menuToggle");
const mobileMenu = $("#mobileMenu");

function setMobileMenuOpen(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  mobileMenu.classList.toggle("open", open);
  mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
  document.body.classList.toggle("menu-open", open);
  if (open) {
    document.body.style.overflow = "hidden";
  } else if (!document.body.classList.contains("concierge-open")) {
    document.body.style.overflow = "";
  }
}
const closeMobileMenu = () => setMobileMenuOpen(false);

menuToggle?.addEventListener("click", () => setMobileMenuOpen(!mobileMenu.classList.contains("open")));
$("#mobileMenuClose")?.addEventListener("click", closeMobileMenu);
mobileMenu && $$("a", mobileMenu).forEach((link) => link.addEventListener("click", closeMobileMenu));

// Scroll spy (home page)
const navLinks = $$(".header-nav a[data-section]");
const spyObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle("active", link.dataset.section === entry.target.id));
    }
  });
}, { threshold: 0.3, rootMargin: "-80px 0px -55% 0px" });
$$("section[id]").forEach((s) => spyObs.observe(s));

// Reveal on scroll
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.08 });
$$(".reveal").forEach((el) => revealObs.observe(el));

// Count-up facts (HTML holds the real numbers for crawlers / no-JS)
function formatCount(value, format) {
  if (format === "comma") return Math.floor(value).toLocaleString("en-IN");
  return String(Math.floor(value));
}
$$("[data-count]").forEach((el) => {
  const target = parseInt(el.dataset.count, 10);
  const format = el.dataset.format || "number";
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight) return; // already visible: leave the final number
  el.textContent = "0";
  const obs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 2200, 1);
      el.textContent = formatCount((1 - Math.pow(1 - p, 4)) * target, format);
      if (p < 1) requestAnimationFrame(tick);
      else { el.textContent = formatCount(target, format); el.classList.add("fact-counted"); }
    };
    requestAnimationFrame(tick);
    obs.unobserve(el);
  }, { threshold: 0.4 });
  obs.observe(el);
});

// Hero video: poster (WebP) paints first for a fast LCP; the film starts after load.
const heroVideo = $("#heroVideo");
if (heroVideo) {
  const saveData = navigator.connection?.saveData;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!saveData && !reduceMotion) {
    const startHero = () => {
      heroVideo.muted = true;
      heroVideo.preload = "auto";
      heroVideo.play().catch(() => {});
    };
    if (document.readyState === "complete") setTimeout(startHero, 300);
    else window.addEventListener("load", () => setTimeout(startHero, 300), { once: true });
  }
}

// Muted in-view videos (location film): only load/play while visible
$$(".autoplay-video").forEach((video) => {
  video.muted = true;
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.35 });
  obs.observe(video);
});

// Lightbox
const lightbox = $("#lightbox");
let lbImages = [];
let lbIndex = 0;

function updateLightbox() {
  const item = lbImages[lbIndex];
  const img = $("#lightboxImg");
  img.src = item.src;
  img.alt = item.label || "";
  $("#lightboxLabel").textContent = item.label || "";
  $("#lightboxCount").textContent = lbImages.length > 1 ? `${lbIndex + 1} / ${lbImages.length}` : "";
}
function openLightbox(src, label, images) {
  if (!lightbox) return;
  lbImages = images?.length ? images : [{ src, label }];
  lbIndex = Math.max(0, lbImages.findIndex((i) => i.src === src));
  updateLightbox();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}
const lbStep = (d) => { lbIndex = (lbIndex + d + lbImages.length) % lbImages.length; updateLightbox(); };

if (lightbox) {
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => lbStep(-1));
  $("#lightboxNext").addEventListener("click", () => lbStep(1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbStep(-1);
    if (e.key === "ArrowRight") lbStep(1);
  });
}

/* Any element with data-src/data-label inside a [data-lightbox-group] container
   opens the lightbox with its siblings as the gallery. */
function bindLightboxGroup(container, itemSelector) {
  if (!container) return;
  container.addEventListener("click", (e) => {
    const item = e.target.closest(itemSelector);
    if (!item || !container.contains(item)) return;
    const items = $$(itemSelector, container).filter((el) => !el.classList.contains("is-hidden"));
    openLightbox(item.dataset.src, item.dataset.label, items.map((el) => ({ src: el.dataset.src, label: el.dataset.label })));
  });
}
bindLightboxGroup($("#amenityEditorial"), ".amenity-row");
bindLightboxGroup($("#interiorsRow"), ".interior-tile");
bindLightboxGroup($("#galleryGrid"), ".gallery-item");
$$("[data-lightbox-group]").forEach((group) => bindLightboxGroup(group, "[data-src]"));

// Gallery filter (items are static; re-apply the editorial layout rhythm to visible ones)
const galleryGrid = $("#galleryGrid");
if (galleryGrid) {
  const layoutCycle = ["gallery-item--wide", "", "gallery-item--tall", "", "gallery-item--wide", ""];
  const applyGalleryFilter = (filter) => {
    let n = 0;
    $$(".gallery-item", galleryGrid).forEach((item) => {
      const show = filter === "all" || item.dataset.cat === filter;
      item.classList.toggle("is-hidden", !show);
      item.classList.remove("gallery-item--wide", "gallery-item--tall");
      if (show) {
        const cls = layoutCycle[n % layoutCycle.length];
        if (cls) item.classList.add(cls);
        n += 1;
      }
    });
  };
  $$("#galleryChips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$("#galleryChips .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      applyGalleryFilter(chip.dataset.filter);
    });
  });
}

// Homes explorer
const homePicker = $("#homePicker");
const homeDetailInfo = $("#homeDetailInfo");
const homePlanImg = $("#homePlanImg");
const homeIsoImg = $("#homeIsoImg");
let activeHome = 0;

function roomScheduleHtml(rooms) {
  if (!rooms?.length) return "";
  const rows = rooms.map((r) => `
    <li>
      <span class="room-schedule-name">${r.name}</span>
      <span class="room-schedule-leader" aria-hidden="true"></span>
      <span class="room-schedule-dim">${r.size.replace(/\s*x\s*/gi, " x ")}</span>
    </li>`).join("");
  return `
    <div class="room-schedule">
      <div class="room-schedule-head"><span>Room schedule</span><span>Approx. dimensions</span></div>
      <ul class="room-schedule-list">${rows}</ul>
    </div>`;
}

function selectHome(index) {
  const u = UNITS[index];
  if (!u || !homeDetailInfo) return;
  activeHome = index;
  homeDetailInfo.innerHTML = `
    <div class="home-detail-head">
      <div class="home-detail-identity">
        <span class="home-detail-num">Home ${u.id}</span>
        <h3>${u.bhk}</h3>
        <p class="home-floors">${u.floors}</p>
      </div>
      <div class="home-area-tiles">
        <div class="area-tile"><strong>${u.builtUp.toLocaleString("en-IN")}</strong><span>Built Up sq.ft.</span></div>
        <div class="area-tile area-tile--accent"><strong>${u.superBuiltUp.toLocaleString("en-IN")}</strong><span>Super Built Up sq.ft.</span></div>
      </div>
    </div>
    ${roomScheduleHtml(u.rooms)}`;
  homePlanImg.alt = `Floor plan of Anandam Home ${u.id}, a ${u.bhk} apartment of ${u.superBuiltUp.toLocaleString("en-IN")} sq.ft. super built-up`;
  homeIsoImg.alt = `Isometric 3D view of Anandam Home ${u.id}, a ${u.bhk} apartment`;
  [homePlanImg, homeIsoImg].forEach((img) => { img.style.opacity = "0"; });
  let loaded = 0;
  const reveal = () => {
    loaded += 1;
    if (loaded === 2) [homePlanImg, homeIsoImg].forEach((img) => { img.style.opacity = "1"; });
  };
  homePlanImg.onload = reveal;
  homeIsoImg.onload = reveal;
  homePlanImg.src = webpMid(u.plan);
  homeIsoImg.src = webpMid(u.iso);
  $$(".home-pick", homePicker).forEach((b, i) => {
    b.classList.toggle("active", i === index);
    b.setAttribute("aria-pressed", i === index ? "true" : "false");
  });
}

if (homePicker && UNITS.length) {
  $$(".home-pick", homePicker).forEach((btn) => {
    btn.addEventListener("click", () => selectHome(parseInt(btn.dataset.index, 10)));
  });
  $$("#homeFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$("#homeFilters .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const f = chip.dataset.filter;
      $$(".home-pick", homePicker).forEach((btn) => {
        const u = UNITS[parseInt(btn.dataset.index, 10)];
        btn.classList.toggle("hidden", f !== "all" && u.bhkNum !== parseInt(f, 10));
      });
      const idx = UNITS.findIndex((u) => f === "all" || u.bhkNum === parseInt(f, 10));
      if (idx >= 0) selectHome(idx);
    });
  });

  const planGallery = (u) => [
    { src: webp(u.plan), label: `Home ${u.id} Floor Plan` },
    { src: webp(u.iso), label: `Home ${u.id} Isometric View` },
  ];
  $("#planZoomBtn")?.addEventListener("click", () => {
    const u = UNITS[activeHome];
    openLightbox(webp(u.plan), `Home ${u.id} Floor Plan`, planGallery(u));
  });
  $("#isoZoomBtn")?.addEventListener("click", () => {
    const u = UNITS[activeHome];
    openLightbox(webp(u.iso), `Home ${u.id} Isometric View`, planGallery(u));
  });
}

$("#sitePlanFrame")?.addEventListener("click", () => openLightbox("/assets/plans/site-plan.webp", "Master Site Plan"));

// Film blocks: aerial + walkthroughs (click to play with sound)
$$(".aerial-block").forEach((block) => {
  const video = $("video", block);
  const overlay = $(".aerial-overlay", block);
  const playBtn = $(".aerial-play", block);
  if (!video || !overlay || !playBtn) return;

  playBtn.addEventListener("click", () => {
    $$(".aerial-block.playing video").forEach((other) => {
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
    video.play().catch(() => { video.muted = true; video.play(); });
    window.anandamTrack?.("video_start", { video_title: playBtn.textContent.trim() });
  });

  video.addEventListener("ended", () => {
    block.classList.remove("playing");
    video.controls = false;
    video.currentTime = 0;
  });

  overlay.addEventListener("click", (e) => { if (e.target === overlay) playBtn.click(); });
});

// WhatsApp float: pre-filled intro (page-aware)
const whatsappFloat = $("#whatsappFloat");
if (whatsappFloat && PROJECT.whatsappIntro) {
  whatsappFloat.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(PROJECT.whatsappIntro)}`;
}

// Enquiry form -> WhatsApp (with visible fallbacks if WhatsApp does not open)
function buildWhatsAppEnquiry({ name, phone, unit, message }) {
  let text = `Hello Level Up Buildcon,\n\nMy name is ${name}. I am interested in Anandam Ranchi at Kathal More.\n\nPhone: ${phone}\nConfiguration: ${unit}`;
  if (message) text += `\n\n${message}`;
  text += `\n\nI would like to schedule a site visit at a convenient time.\n\nThank you!`;
  return text;
}

const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

$("#enquireForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const unit = form.unit.value;
  const msg = form.message.value.trim();
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildWhatsAppEnquiry({ name, phone, unit, message: msg }))}`;

  window.anandamTrack?.("generate_lead", { method: "whatsapp_form", configuration: unit, page_path: location.pathname });
  const win = window.open(url, "_blank");

  form.innerHTML = `
    <div class="form-done" role="status">
      <h3>Almost done, ${escapeHtml(name.split(" ")[0] || "there")}</h3>
      <p>WhatsApp should open with your enquiry ready to send. Tap <strong>Send</strong> and our team at +91 90318 11991 will get back to you shortly.</p>
      <div class="form-done-actions">
        <a class="btn btn-gold" href="${url}" target="_blank" rel="noopener">${win ? "Open WhatsApp again" : "Open WhatsApp"}</a>
        <a class="btn btn-dark" href="tel:+919031811991">Call +91 90318 11991</a>
      </div>
    </div>`;
});

// Concierge from mobile menu
$("#openChatMobile")?.addEventListener("click", () => {
  closeMobileMenu();
  window.setTimeout(() => window.openAnandamChat?.(), 250);
});

window.ANANDAM_DATA = PROJECT;
