/* Anandam Ranchi - analytics + conversion tracking (GA4 via gtag.js)
 *
 * SETUP: paste your GA4 Measurement ID below (GA4 > Admin > Data streams > Web).
 * While it is empty, nothing is loaded and no data leaves the browser.
 *
 * Events sent (mark the starred ones as "Key events" in GA4 > Admin > Events):
 *   click_call *        tel: links            (params: link_location, phone)
 *   click_whatsapp *    wa.me links           (params: link_location)
 *   brochure_download * brochure PDF link     (params: link_location, file_name)
 *   generate_lead *     enquiry form submit   (params: method, configuration)
 *   view_document       approval PDFs / certificates (params: file_name)
 *   click_directions    Google Maps links     (params: link_location)
 */
(function () {
  var GA_MEASUREMENT_ID = ""; // e.g. "G-ABC123XYZ9"

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  var enabled = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID);
  if (enabled) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID);
  }

  function track(name, params) {
    if (enabled) gtag("event", name, params || {});
    if (window.ANANDAM_DEBUG_ANALYTICS) console.info("[analytics]", name, params);
  }

  function classify(url) {
    if (!url) return null;
    if (url.indexOf("tel:") === 0) return "click_call";
    if (/wa\.me|whatsapp\.com/.test(url)) return "click_whatsapp";
    if (/Brochure\.pdf/i.test(url)) return "brochure_download";
    if (/\.pdf($|\?)|\/documents\//i.test(url)) return "view_document";
    if (/maps\.google|google\.[a-z.]+\/maps|goo\.gl\/maps/.test(url)) return "click_directions";
    return null;
  }

  function trackLink(url, location) {
    var name = classify(url);
    if (!name) return;
    var params = { link_location: location || "page" };
    if (name === "click_call") params.phone = url.replace("tel:", "");
    if (name === "brochure_download" || name === "view_document") params.file_name = url.split("/").pop().split("?")[0];
    track(name, params);
  }

  function locationOf(el) {
    var zone = el.closest("[data-track-zone], header, footer, section[id], .mobile-menu, .whatsapp-float, .call-float");
    if (!zone) return "page";
    return zone.getAttribute("data-track-zone") || zone.id || zone.className.split(" ")[0] || zone.tagName.toLowerCase();
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (a) trackLink(a.getAttribute("href"), locationOf(a));
  }, true);

  window.anandamTrack = track;
  window.anandamTrackLink = trackLink;
})();
