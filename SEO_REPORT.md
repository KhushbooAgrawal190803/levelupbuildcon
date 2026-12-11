# Anandam Ranchi: SEO Report

**Site:** https://levelupbuildcon.com/ (static HTML on GitHub Pages, deployed from `website/` on push to `main`)
**Project:** Anandam by Level Up Buildcon. 70 apartments (3 BHK and 4 BHK) at Kathal More–Daladali Road, Gutuwa, Ranchi.
**Prepared:** 10 December 2026

**How to read this report:**
- **Verified** means checked directly against the live site, the code, the project brochure or the approval documents in the repo.
- **Observed** means seen in a third-party tool (Google autocomplete, a non-localized web search). It shows that a query exists, not how often people search it.
- **Estimate** means professional judgement.
- No search volumes, difficulty scores or rankings were available, so none are quoted.

---

## Contents

1. [Original SEO audit findings](#1-original-seo-audit-findings)
2. [Changes implemented](#2-changes-implemented)
3. [Target keywords by priority and page](#3-target-keywords-by-priority-and-page)
4. [Competitor analysis](#4-competitor-analysis)
5. [Remaining SEO opportunities](#5-remaining-seo-opportunities)
6. [Google Search Console setup](#6-google-search-console-setup)
7. [Google Analytics 4 setup](#7-google-analytics-4-setup)
8. [Sitemap URL](#8-sitemap-url)
9. [Pages to submit for indexing](#9-pages-to-submit-for-indexing)
10. [30 / 60 / 90-day organic SEO strategy](#10-30--60--90-day-organic-seo-strategy)
11. [Weekly SEO monitoring checklist](#11-weekly-seo-monitoring-checklist)
12. [Information and approvals needed from you](#12-information-and-approvals-needed-from-you)

---

## 1. Original SEO audit findings

The original site was a single, well-designed page with good sales copy. Most of its SEO problems were structural.

### Indexability and crawling

| Issue | Severity | Status before |
|---|---|---|
| No `robots.txt` | High | Returned 404 (verified on live site) |
| No `sitemap.xml` | High | Returned 404 (verified) |
| HTTP not redirected to HTTPS | High | `http://levelupbuildcon.com/` served 200. "Enforce HTTPS" is off in GitHub Pages. The github.io URL redirects to the **http** version. |
| No canonical tag | Medium | `www` correctly 301s to the apex domain, but no page declared a canonical URL |
| Key content rendered only by JavaScript | High | Amenities, specifications, key distances, gallery, interiors, the home picker and room sizes were injected by `main.js`. Without JS, crawlers and link previews saw empty containers. The counters showed "0 Residences". |
| Only one indexable URL | High | The site could only compete for one query cluster. There was no page for "3 BHK flats in Ranchi", "4 BHK flats in Ranchi" or location searches. |
| No custom 404 page | Low | GitHub default 404 |

### On-page

| Issue | Status before |
|---|---|
| Title | "Anandam Ranchi \| Level Up Buildcon". No property type or location keyword. |
| H1 | "Where thoughtful design meets everyday elegance." No mention of the project, flats, BHK or Ranchi. |
| Meta description | Present but short (102 chars) and missing sizes and a CTA |
| Open Graph image | Relative path (`assets/images/...`). WhatsApp and Facebook need an absolute URL, so share previews had no image. No `og:url`, no Twitter card. |
| Structured data | None |
| FAQ content | None (only inside the chatbot, which is invisible to search engines) |
| Image alt text | Generic ("Swimming Pool", "Master site plan"). JS-injected images had no location context. |
| Favicon / web manifest | None |
| Heading hierarchy | Mostly fine (H2 per section, H3/H4 within). Footer used H4 directly under H2 sections. |

### Performance (Core Web Vitals risk)

| Issue | Detail |
|---|---|
| Hero poster | `aerial-evening.jpg`, **1.1 MB** JPEG, likely the LCP element |
| All images JPEG | 9.7 MB of renders and 12 MB of plans, no WebP, no `srcset`, no width/height (CLS risk) |
| Location film | `key-distances.mp4` (**40 MB**) set to `autoplay` + `preload="auto"`, so it started downloading on page load |
| Walkthrough films | Two 64 MB films with `preload="metadata"`, which fetched on load (verified in a headless browser) |
| Floor-plan images | Two 700 KB JPEG plans loaded eagerly above the fold of the Homes section |
| Scripts | Three render-blocking scripts at the end of `<body>` (no `defer`) |
| Brochure | 32 MB PDF. A slow download on mobile, which hurts brochure conversions. |
| Fonts | Google Fonts with `display=swap` (good). One unused weight (Outfit 300) was loaded. |

### Local SEO, trust and compliance

| Item | Finding |
|---|---|
| NAP consistency | **Conflict.** The site says *Plot 1089, PIN 835303*. The GEM certificate in the repo says *Plot No. 1098 … Nagri, Ranchi – 834005*. A RERA data mirror (aurumproptech.in, secondary source) lists *Plot 1089 … Gutuwa, Nagri, PIN 834005*. **Needs your confirmation** (see section 12). |
| RERA display | Number shown in the credentials section and footer, but without the JHARERA website address. Jharkhand RERA guidance asks ads to show both. |
| RERA document | `assets/documents/rera-registration.pdf` is actually the **RRDA building permit**, not a RERA certificate. It is not linked anywhere. |
| Artist's impression disclaimer | Missing. Every image is a 3D render. |
| Google Business Profile | None exists (confirmed by you; none found in research) |
| Name collision | A **different RERA-registered "Anandam"** exists in Ranchi (Premford Nouveau LLP, villas at Kanke–Pithoria Road, Bukru, JHARERA/PROJECT/142/2025), and Google already suggests "premford anandam ranchi". Other "Anandam" projects exist elsewhere in India (Godrej Anandam Nagpur and others). The bare name "Anandam Ranchi" is ambiguous. |

### Conversion

| Item | Finding |
|---|---|
| Enquiry form | Opens WhatsApp. If the popup is blocked or WhatsApp doesn't open (common on desktop), the form was replaced by a message with **no fallback link**. The visitor's name was inserted as raw HTML. |
| Click-to-call | Phone links existed but there was no persistent call button on mobile. Mobile buyers prefer calling. |
| Tracking | No analytics of any kind. Calls, WhatsApp clicks, brochure downloads and form submits were invisible. |

---

## 2. Changes implemented

The look of the site is unchanged. All new content uses the existing design system (fonts, colours, buttons, section styles).

### Technical SEO

- **`robots.txt`**: allows everything and points to the sitemap.
- **`sitemap.xml`**: the five indexable canonical URLs with `lastmod`, plus image-sitemap entries for the key renders and floor plans. Validated as well-formed XML.
- **Canonical tags** on every indexable page (absolute `https://levelupbuildcon.com/...`).
- **Custom `404.html`** with `noindex, follow` and links back to key pages. GitHub Pages serves it with a real 404 status.
- **All content is in static HTML.** Amenities, essentials, interiors, gallery (13 images), specifications (12), key distances (11), the home picker (8 homes) and Home 1's details and room schedule are now written in the HTML. `main.js` was rewritten to *enhance* that markup instead of generating it, so the page reads completely with JavaScript off. Counters ship with their real numbers (70 / 19,000 / 8) and only animate if they start off-screen.
- **Clean, keyword-relevant URLs** using folder-style paths (`/location/`) served by GitHub Pages.
- **Absolute, root-relative asset paths** (`/assets/...`) so sub-pages work.
- **`main.js` is null-safe** and runs on every page. `chatbot.js` now links to `/#section` when the section isn't on the current page.
- **Accessibility and semantics:**
  - skip link, `<main>`, `<address>`, `<figure>/<figcaption>` in the gallery, `aria-expanded` on the menu, `aria-pressed` on home buttons
  - `type="button"` on all buttons, labelled dialogs, and `prefers-reduced-motion` support
  - footer headings are styled H2s

### On-page

| Page | Title | H1 |
|---|---|---|
| `/` | Anandam Ranchi \| 3 & 4 BHK Flats for Sale at Kathal More, Ranchi | Anandam by Level Up Buildcon · 3 & 4 BHK Flats at Kathal More, Ranchi |
| `/3-bhk-flats-ranchi/` | 3 BHK Flats for Sale in Ranchi \| Anandam, Kathal More | 3 BHK flats for sale at Kathal More, Ranchi |
| `/4-bhk-flats-ranchi/` | 4 BHK Flats for Sale in Ranchi \| Anandam, Kathal More | 4 BHK flats for sale at Kathal More, Ranchi |
| `/location/` | Anandam Location: Kathal More, Ranchi \| Distances & Directions | Location and connectivity: Anandam at Kathal More, Ranchi |
| `/guides/buying-a-flat-in-ranchi/` | Buying a Flat in Ranchi: A Practical Checklist (2026) | Buying a flat in Ranchi: a practical checklist |

- **Homepage H1:** the small gold eyebrow line above the headline ("Level Up Buildcon presents") is now the H1. The large poetic headline is unchanged visually but is now a `<p>`, so the page's main heading carries the project, developer, configuration and locality.
- **Name disambiguation:** titles and H1s pair "Anandam" with "Level Up Buildcon" and "Kathal More", to separate it from the other Anandam projects.
- **Unique meta descriptions** (150–167 characters) on every page, each with sizes or a CTA.
- **Open Graph and Twitter cards** on every page: absolute URLs, a purpose-made 1200×630 share image (`og-anandam-ranchi.jpg`), `og:locale en_IN` and image alt text. WhatsApp and Facebook link previews now show the aerial render.
- **Descriptive alt text** on every image, naming the space, the project and Ranchi, and marked as an artist's impression where relevant. Floor-plan alt text updates as you switch homes.
- **Favicon set:** `favicon.ico`, SVG icon, Apple touch icon, 192/512 PNGs and `site.webmanifest`.

### New pages (approved by you)

1. **`/3-bhk-flats-ranchi/`**
   - comparison table of all six 3 BHK layouts (built-up, super built-up, floors)
   - per-layout floor plan and isometric view (click to enlarge), room-size table and a one-line highlight
   - "what every 3 BHK includes" (from the brochure), a Kathal More section and a CTA band
2. **`/4-bhk-flats-ranchi/`**: Homes 4 and 8 (2,000 sq.ft.) with plans, room schedule, specifications and "who it suits".
3. **`/location/`**
   - verified address with directions landmarks, an embedded map and a Google Maps link
   - the 11 brochure distances, grouped into essentials, education, travel and city
   - why Kathal More works for families
4. **`/guides/buying-a-flat-in-ranchi/`**
   - a practical, non-promotional buyer checklist covering JHARERA registration, RRDA plan approval, carpet vs built-up vs super built-up area, the RERA 10% advance rule (Section 13), costs beyond the price, site-visit checks, documents and home loans
   - ends with how Anandam meets each point, carries a "not legal advice" disclaimer, and uses `Article` schema

**Content rules followed:**
- Every fact comes from the brochure, `project-data.js` or the RRDA documents.
- No prices, possession dates or carpet areas were invented.
- Statutory references are limited to well-established RERA Act provisions.
- Stamp duty and GST *rates* are deliberately not stated; the guide tells buyers to confirm current rates.

### Local SEO and structured data (JSON-LD, all parse-validated)

- **Homepage** `@graph`:
  - `Organization` (Level Up Buildcon: phone, email, sales `ContactPoint`)
  - `WebSite`
  - `ApartmentComplex` (Anandam: address, geo coordinates, map link, 70 units, tour-booking page, 12 amenity features, images)
  - `WebPage`
- **Homepage `FAQPage`** matching the eight visible FAQ answers word for word. (Note: since 2023 Google only shows FAQ rich results for government and health sites, so this won't produce a rich snippet. It is still valid and helps machines understand the page.)
- **Every sub-page:** `WebPage` + `BreadcrumbList` (a visible breadcrumb is shown too). The location page adds a `Place` and the guide adds an `Article`.
- **Deliberately not added:**
  - `LocalBusiness`, because there is no verified staffed office or opening hours
  - `Product`/`Offer` with prices, because there is no verified price
  - any `Review`/`AggregateRating`
- **RERA compliance in the footer** on every page:
  - the RERA number plus "Available at jharera.jharkhand.gov.in", and the RRDA permit memo
  - an artist's-impression and indicative-specifications disclaimer
  - the credentials section also links to the JHARERA site
- **Internal linking:**
  - 3 BHK and 4 BHK cards on the homepage link to their pages
  - the location section links to `/location/`, and the FAQ links to the guide
  - a new footer column, "Homes & Guides", links to every page
  - each sub-page ends with three related-page cards

### Performance

- **WebP everywhere**, generated by the new `scripts/optimize-images.sh` (uses the repo's bundled ffmpeg; originals kept):

  | Asset | Before (JPEG) | After (WebP) |
  |---|---|---|
  | Hero poster (LCP) | 1.1 MB | 112 KB (1280w) |
  | Typical render | 250–600 KB | 20–80 KB (800w), full-size 76–350 KB |
  | Floor plan, as displayed | 700–1,100 KB | 76–132 KB (1200w); full 2400w used only in the lightbox |

- **Responsive images:** `srcset`/`sizes` plus explicit `width`/`height` on content images. CLS measured at 0.000 in a headless test.
- **LCP:** the hero poster is preloaded with `fetchpriority="high"`. The hero video (`preload="none"`) starts only after the `load` event, and is skipped when Data Saver or reduced-motion is on.
- **No more video downloads on page load:**
  - the 40 MB location film now loads only when scrolled into view
  - the walkthrough and aerial films use `preload="none"` and load only when Play is pressed
  - posters are WebP
- **Scripts** are `defer`red. Analytics loads asynchronously and only if an ID is set.
- **Removed** the unused Outfit 300 font weight.
- **Before/after:** in a throttled mobile test the old page requested the 1 MB poster, both 64 MB walkthrough films and two 0.7 MB plan JPEGs during load. The new page requests only the 112 KB poster before the hero film starts.

### Lead generation

- **Mobile click-to-call button** (gold, above the WhatsApp button, mobile only). It hides when the menu or chat is open.
- **Enquiry form:**
  - the button now reads "Book Site Visit on WhatsApp"
  - `autocomplete`, `inputmode`, and a 10-digit-number pattern on the phone field
  - a "Prefer to talk? Call us" link
- **After the form is submitted**, the confirmation shows **Open WhatsApp** and **Call** buttons in case WhatsApp didn't open. The visitor's name is now HTML-escaped.
- **Contact block:** WhatsApp added alongside Call, Alt. and Email.
- **Brochure links** are marked "PDF".
- **Every sub-page has** Schedule a Site Visit and Brochure buttons in the hero, plus a Site Visit / WhatsApp / Call band at the bottom.

### Analytics readiness

`website/js/analytics.js` sets up GA4 via gtag.js. It is **inactive until you paste a Measurement ID**. It tracks, through one delegated listener (so new links are covered automatically):

| Event | Trigger | Mark as key event? |
|---|---|---|
| `generate_lead` | Enquiry form submitted (params: `method`, `configuration`, `page_path`) | **Yes** |
| `click_call` | Any `tel:` link (params: `link_location`, `phone`) | **Yes** |
| `click_whatsapp` | Any WhatsApp link, including the float button and concierge "Talk to Sales" | **Yes** |
| `brochure_download` | Brochure PDF, including from the concierge | **Yes** |
| `view_document` | RRDA approvals and GEM certificate | No |
| `click_directions` | Google Maps links | Optional |
| `video_start` | Walkthrough or aerial film played | No |

`link_location` tells you which part of the page drove the action (header, hero, `call-float`, `whatsappFloat`, enquire, footer and so on).

### Verification performed

- **Headless Chromium** (desktop 1440×900 and mobile 390×844) on all six pages:
  - 0 JS errors, 0 failed requests, 0 broken internal links, no horizontal overflow
  - exactly one H1 per page, every `<img>` has alt text, every JSON-LD block parses
- **Interactions tested:**
  - BHK filter and home switching
  - gallery filter and lightbox (home and sub-pages)
  - plan lightbox
  - enquiry form, which opens WhatsApp with the prefilled message and shows the fallback buttons
  - all six analytics events fire with the right parameters
- **Asset check:** all 221 asset references across HTML and JS resolve to files on disk.
- **There is no build, lint or test tooling** in this repo (plain static HTML/CSS/JS), so the browser checks above stand in for them.
- **Still to do after deploy:** run Google's Rich Results Test and PageSpeed Insights on the live URLs. Both need the site to be public.

---

## 3. Target keywords by priority and page

**Sources:**
- "Obs." means seen in Google autocomplete (gl=in) during research. Autocomplete shows that a query exists, not how many people search it.
- Priorities are **estimates**, based on purchase intent, relevance to what Anandam actually offers, and how weak the local competition looks.
- Validate everything with Search Console impressions once data arrives (in about 4–8 weeks).

### Homepage `/`

| Priority | Keyword | Intent | Notes |
|---|---|---|---|
| High | flats in kathal more ranchi (obs.) | Transactional / local | Best realistic win. SERP is portal-dominated with almost no project sites. |
| High | apartment in kathal more ranchi (obs.), flats for sale in kathal more ranchi (obs.) | Transactional / local | Shared with `/location/` |
| High | 3 and 4 BHK flats in Ranchi | Transactional | |
| High | Anandam by Level Up Buildcon / Anandam Kathal More / Anandam Gutuwa | Branded | Defends against the other Ranchi "Anandam" |
| High | level up buildcon ranchi (obs.) | Branded | No Ranchi entity currently ranks for it |
| Medium | new residential projects in ranchi (obs.), new apartment projects in ranchi (obs.) | Transactional | Portals dominate. Expect gains here through Google Business Profile and portal listings rather than the site alone. |
| Medium | new projects in ranchi ring road (obs.) | Transactional / local | |
| Medium | RERA approved flats in Ranchi, luxury flats in ranchi for sale (obs.) | Transactional | Use "premium" wording honestly |
| Low | under construction flats Ranchi | Transactional | Only once the possession date is confirmed |

### `/3-bhk-flats-ranchi/`

| Priority | Keyword |
|---|---|
| High | 3 bhk flat in ranchi for sale (obs.), 3 bhk apartment in ranchi (obs.), 3 BHK flats in Kathal More Ranchi |
| High | 3 bhk flat in ranchi price (obs.). This needs a "starting from" price to compete; see section 12. |
| Medium | 3 bhk flats in argora ranchi (obs.), 3 BHK near Ring Road Ranchi, 1500 to 1800 sq ft 3 BHK Ranchi |
| Low | 3 BHK flats Hehal / Pundag Ranchi |

### `/4-bhk-flats-ranchi/`

| Priority | Keyword |
|---|---|
| High | 4 bhk flats in ranchi for sale (obs.), 4 bhk apartment in ranchi |
| High | 4 bhk flats in ranchi price (obs.). Same price dependency as the 3 BHK page. |
| Medium | 2000 sq ft 4 BHK flat Ranchi, 4 BHK luxury flat Ranchi |
| Low | 4 BHK Kathal More / Argora |

### `/location/`

| Priority | Keyword |
|---|---|
| High | flats near Ring Road Ranchi, apartment in kathal more ranchi (obs.) |
| Medium | flats for sale in argora ranchi (obs.), flats in ranchi argora chowk (obs.), flats for sale in pundag ranchi (obs.) |
| Medium | flats near RINCHI Hospital / ICFAI University / DAV Hehal / IIM Ranchi |
| Low | Daladali road flats, Itki Road flats, Gutuwa flats, Hehal flats (no autocomplete seen, so long-tail) |

### `/guides/buying-a-flat-in-ranchi/` and FAQ

| Priority | Keyword |
|---|---|
| Medium | how to check RERA Jharkhand, rera jharkhand approved projects (obs.), rera jharkhand official website (obs.) |
| Medium | carpet area vs super built-up area, documents to check before buying a flat in Ranchi |
| Low | anandam ranchi RERA number, gutuwa ranchi pincode (obs.), possession date Anandam |

**Avoid** targeting "anandam villa ranchi" or "anandam bukru". Those belong to the other project.

---

## 4. Competitor analysis

**Caveats:**
- Research used a non-localized web search and direct fetches of competitor homepages. These are **not** google.co.in rankings.
- Competitor prices and sizes are from property portals and are indicative only.
- 99acres, MagicBricks and NoBroker did not appear in the research tool's index. I expect them to be prominent on real Google results, but **that has not been verified**.

### Who shows up for Ranchi flat searches (observed)

- **Portals dominate:** Housing.com, Houssed.com (dozens of locality "new projects" pages, including `/ranchi-kathalmore/`, `/ranchi-hehal/` and `/ranchi-argora/`), RealEstateIndia, SquareYards, Ghar.tv, CommonFloor and PropertyWala.
- **RERA pages:** JHARERA's own pages and mirrors (aurumproptech.in) rank for project and developer names.
- **"Anandam Ranchi" today:** returns Houssed's "Sri Aanandam" (Ratu), an unrelated IT firm and Wikipedia, **not this project**.
- **"Level Up Buildcon":** returns only unrelated firms abroad.

### Developer competitors

| Developer / project | Overlap with Anandam | Website SEO | Strengths | Weaknesses / opening |
|---|---|---|---|---|
| **Megaspace – Golden Green Enclave** | **Most direct**: 3 and 4 BHK, about 1,620–2,600 sq.ft., also on Kathal More–Daladali Road (portal data) | No official site found | Portal presence | Anandam can own the branded and local project SERP |
| **Ritvik Anand – Vardaan Opulence** (JHARERA/PROJECT/258/2023) | Same micro-market (Gutuwa / Kathal More), ready to move | JS-only single-page app, title "Ritvik Anand", no meta or H1 in the HTML | Ready-to-move | Practically invisible to search engines |
| **Prarthana Group** | 3 and 4 BHK in Bariatu, Morabadi, Kanke | WordPress, a page per project, filters. Homepage has no meta description and no H1. | Best project-page pattern seen (plans, location, amenities, RERA, WhatsApp, brochure, site visit) | Weak titles and meta, no content hub |
| **Panas Realtors – Griham 18** (Lalpur) | 1–5 BHK | **Strongest SEO seen**: keyword titles ("Luxury Apartments for Sale in Ranchi \| …"), a blog, and Organization / Article / Breadcrumb schema | Content and blog | **No RERA number** on the project page |
| **DKD Infotech – Ivy Towers** (Bariatu) | 3–6 BHK luxury | Keyword URLs (`/flats-in-ranchi`), keyword title | Keyword targeting | Thin site builder pages, no floor-plan page, no RERA on site |
| **Darling Housing – Floresta** (Itki Road, Hehal) | 2–4 BHK | GoDaddy builder, generic H1, project not named on the site | WhatsApp and call | Hehal and Itki Road searches are wide open |
| **Moti Infraheights – Pearl The Central Park** (Argora / Pundag) | 2–4 BHK | No official site found | Portals | Competes for Argora and Pundag terms |
| **Oceanik – Empire / Exotika** (Argora) | 2–5 BHK | No live site found | — | Messy portal listings |

**Takeaway (estimate):** none of the competitor sites checked combines:
- keyword-specific titles and H1s with the locality
- RERA number + JHARERA URL
- ApartmentComplex/Breadcrumb schema
- dedicated 3 BHK, 4 BHK and location pages
- a fast, crawlable static build

After these changes, Anandam's site does. The realistic path to "most discoverable":
1. Win **branded** and **Kathal More / Ring Road** searches on the site itself.
2. Win the **map pack** via a Google Business Profile.
3. Appear on the **portals** that dominate the broad "flats in Ranchi" results, through legitimate listings that link back.

---

## 5. Remaining SEO opportunities

Ordered by expected impact (estimate):

1. **Turn on "Enforce HTTPS"** in GitHub Pages (one click; see section 12).
2. **Google Business Profile**, if eligible (see section 10). This is likely the single biggest driver of local "near me" and map-pack visibility.
3. **Keep the name, address and phone identical everywhere.** The site uses the brochure address (PIN 835303). Use exactly the same details on Google Business Profile and the portals, and update the brochure's phone number (9031811992) to match the site.
4. **List the project on major portals** (99acres, MagicBricks, Housing.com, Houssed, SquareYards) with the RERA number and a link to the site. These rank for the broad searches and pass referral traffic and citations.
5. **Add a "starting from" price and RERA carpet area** per layout to the 3 and 4 BHK pages, if you are willing. "Price" searches were observed for both BHK types, and pages without prices tend to underperform for them.
6. **Construction progress page** (`/construction-updates/`) with dated, real site photos each month. It keeps the site fresh, builds trust, and is a reason for portals and local media to link.
7. **Real photography:** site, sample flat (when ready), neighbourhood and approach road. Everything on the site today is a render.
8. **YouTube:** upload the two walkthroughs and the aerial film with keyworded titles and descriptions (for example "Anandam Ranchi 4 BHK walkthrough – Kathal More") linking to the site, then embed them. Video results appear for project searches.
9. **Web-optimized brochure:** ask the designer for a 5–8 MB "web" export (current file is 32 MB). Automated recompression only saved 11%, so I did not replace the official file.
10. **Upload the RERA certificate**, if you have one, and fix or remove `rera-registration.pdf` (it actually contains the RRDA permit).
11. **Privacy policy page:** needed once GA4 is live (India's DPDP Act 2023). I haven't drafted legal text without your approval.
12. **Hindi content** (estimate): a Hindi summary of the homepage, or Hindi FAQ answers, could capture Hindi-language searches. Validate with Search Console first.
13. **Self-hosted fonts:** a small LCP gain from removing the Google Fonts round-trip. Low priority.
14. **Local digital PR:** a launch or progress story in Ranchi editions of Prabhat Khabar, Dainik Bhaskar, Hindustan or the Times of India, and listings in local business directories. **Do not buy links.**

---

## 6. Google Search Console setup

**You need:** access to the DNS settings at the levelupbuildcon.com domain registrar, and a Google account (ideally a business account, not a personal one).

1. Go to https://search.google.com/search-console and click **Add property**.
2. Choose **Domain** (left option) and enter `levelupbuildcon.com`. A Domain property covers http, https, www and non-www together.
3. Google shows a **TXT record** (`google-site-verification=...`). At your registrar, add a **TXT** record on the root/apex (`@`) with that value. Don't remove the existing A and CNAME records for GitHub Pages.
4. Wait 5–60 minutes, then click **Verify**.
   - **If you can't edit DNS**, add a **URL-prefix** property for `https://levelupbuildcon.com/` instead and choose the **HTML tag** method. Send me the `<meta name="google-site-verification" ...>` tag and I'll add it to every page's `<head>`.
5. **Sitemaps:** submit `https://levelupbuildcon.com/sitemap.xml` (see section 8).
6. **URL Inspection:** paste each URL from section 9 and click **Request indexing**. Do this once per page after deploy, not repeatedly.
7. **Settings → Users and permissions:** add a second owner (for example, the developer's business email) so access isn't tied to one person.
8. **Check after 3–7 days:**
   - **Pages** report: all five URLs should be "Indexed".
   - **Enhancements:** Breadcrumbs should show valid items.
   - **Experience → Core Web Vitals:** mobile data appears only once there is enough traffic.

## 7. Google Analytics 4 setup

1. Go to https://analytics.google.com. Click **Admin → Create → Property** and name it "Anandam Ranchi". Set the time zone to India and currency to INR.
2. Choose **Web** as the data stream, with URL `https://levelupbuildcon.com` and stream name "Website". Leave **Enhanced measurement** on.
3. Copy the **Measurement ID** (`G-XXXXXXXXXX`).
4. Open `website/js/analytics.js` and paste it here:
   ```js
   var GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
   ```
   Commit and push; the site redeploys automatically. Don't add a second GA snippet anywhere; this file loads GA on every page.
5. **Mark key events:** after the first real clicks (up to 24 hours), go to **Admin → Data display → Events** and toggle **Mark as key event** for `generate_lead`, `click_call`, `click_whatsapp` and `brochure_download`.
6. **Admin → Data retention:** set to 14 months.
7. **Admin → Product links → Search Console links:** link the Search Console property. GA4 then shows organic queries and landing pages under **Reports → Search Console** (you may need to publish the report collection in Library).
8. **Test:**
   - Open the site with `?debug_mode=1`, or use the Google Tag Assistant extension, and check **Admin → DebugView** while you tap Call, WhatsApp and Brochure and submit the form.
   - For a local check without GA, run `window.ANANDAM_DEBUG_ANALYTICS = true` in the browser console; events are then logged to the console.
9. **Optional:** create an Exploration that breaks down `generate_lead`, `click_call` and `click_whatsapp` by **landing page** and **session default channel group** (Organic Search). This is your "which pages make enquiries" report.

**Notes:**
- **Phone and WhatsApp limits:** GA4 records the *click*, not whether the call connected or the WhatsApp message was sent. Ask the sales team to log "how did you hear about us" to reconcile.
- **Google Tag Manager** is not used, per your choice. If you later add Google Ads or a Meta pixel, switching to GTM is reasonable; remove the gtag loader in `analytics.js` at that point to avoid double-counting.

## 8. Sitemap URL

**https://levelupbuildcon.com/sitemap.xml**

It is also referenced from https://levelupbuildcon.com/robots.txt.

## 9. Pages to submit for indexing

Request indexing in Search Console URL Inspection, in this order:

1. https://levelupbuildcon.com/
2. https://levelupbuildcon.com/3-bhk-flats-ranchi/
3. https://levelupbuildcon.com/4-bhk-flats-ranchi/
4. https://levelupbuildcon.com/location/
5. https://levelupbuildcon.com/guides/buying-a-flat-in-ranchi/

Do **not** submit `404.html` (it is `noindex`), the PDFs or image files. The PDFs can be discovered naturally.

---

## 10. 30 / 60 / 90-day organic SEO strategy

### Days 1–30: foundation and local presence

- [ ] Deploy these changes (push to `main`). **Enforce HTTPS** in GitHub Pages.
- [ ] Verify Search Console, submit the sitemap and request indexing for the 5 URLs.
- [ ] Add the GA4 ID and mark the 4 key events.
- [ ] Get the brochure's phone (9031811992) corrected to match the site's main number, +91 90318 11991.
- [ ] **Google Business Profile**, if eligible. Google requires in-person contact at the address during stated hours, so this works if there is a staffed site or sales office with signage.
  - **Category:** "Real estate developer" or "Housing development"
  - **Name:** exactly as on signage (for example "Anandam by Level Up Buildcon"). Don't add keywords to the name.
  - **Details:** website link to the homepage, real photos of the site and office, opening hours, and a booking link to `/#enquire`
  - Ineligible setups (for example no staffed office) should not create a profile.
- [ ] Run Google's Rich Results Test and PageSpeed Insights on the five live URLs and fix anything flagged.
- [ ] Create or claim portal listings (99acres, MagicBricks, Housing.com, Houssed, SquareYards) with the RERA number, accurate sizes and a site link.
- [ ] Ask the designer for a web-size brochure.

### Days 31–60: content and trust

- [ ] Launch `/construction-updates/` with the first dated set of real site photos. Update it monthly.
- [ ] Upload the walkthrough and aerial films to YouTube with descriptive titles and links back to the site.
- [ ] Add "starting from" prices and RERA carpet areas to the BHK pages, if approved.
- [ ] Ask genuine buyers or site visitors to leave Google reviews. Ask everyone the same way, offer no incentives, and never write reviews yourselves.
- [ ] Publish a privacy policy page, then link it from the footer and the form note.
- [ ] Pitch one local news story (launch, GEM pre-certification, or a construction milestone).
- [ ] Review the Search Console **Queries** report. For pages with impressions but low CTR, refine the titles and meta descriptions.

### Days 61–90: expand on evidence

- [ ] Use Search Console data to decide on further pages. For example:
  - a short Argora or Ring Road section if those queries show impressions
  - Hindi FAQs if Hindi queries appear
  - a sample-flat page once the sample flat is ready
- [ ] Add one or two more genuinely useful guides, only where search data shows demand. Possible topics: "RERA carpet area explained with Anandam's layouts", "home loan documents checklist".
- [ ] Refresh `lastmod` in the sitemap when page content changes.
- [ ] Compare GA4 key events by landing page. Strengthen CTAs on pages with traffic but few leads.
- [ ] Re-check the competitor SERPs for "flats in kathal more ranchi", "3 bhk flats in ranchi" and "4 bhk flats in ranchi", and record positions manually in a sheet.

## 11. Weekly SEO monitoring checklist

Takes about 20 minutes, every Monday:

- [ ] **Search Console → Performance:** check clicks, impressions, CTR and average position for the last 7 days vs the previous 7. Note any new queries containing "kathal more", "ring road", "3 bhk", "4 bhk", "anandam" or "level up".
- [ ] **Search Console → Pages:** any URL dropped out of "Indexed"? Any new "Not found (404)" or "Crawled – currently not indexed"?
- [ ] **Search Console → Enhancements / Core Web Vitals / HTTPS:** any new errors?
- [ ] **GA4 → Reports → Engagement → Events:** weekly counts of `generate_lead`, `click_call`, `click_whatsapp` and `brochure_download`, plus their top landing pages.
- [ ] Compare GA4 leads with the sales team's actual enquiry log.
- [ ] **Google Business Profile** (once live): new reviews (reply to each), questions, photo views, calls and direction requests.
- [ ] **Spot-check the live site on a phone:** the form opens WhatsApp, the call button dials, and the brochure downloads.
- [ ] Search "Anandam by Level Up Buildcon", "flats in kathal more ranchi" and "level up buildcon ranchi" in an incognito window, and note what ranks.
- [ ] Is anything on the site now out of date (availability, sold-out status, specifications, phone numbers)? Fix it in **both** the HTML and `js/project-data.js`.

---

## 12. Information and approvals needed from you

### Blocking or high priority

1. ~~Correct address and PIN.~~ **Resolved.** You chose this address as the official one: *Plot No. 1089, Khata No. 74, Gutuwa, Kathal More–Daladali Road, Near Shahdeo Petrol Pump, Opposite Eklavya Banquet Parking, Ranchi, Jharkhand – 835303*. It matches the brochure and is now used on every page, in the structured data and in `project-data.js`. Phone numbers on the site (+91 90318 11991 main, +91 90318 11993 alt.) are confirmed correct.
   - Use this exact address on Google Business Profile and every portal listing.
   - Note that the RERA record (per a third-party mirror) and the GEM certificate show PIN 834005, and the GEM certificate shows Plot 1098. Worth knowing if a portal or Google asks you to match RERA details.
   - The brochure's phone (9031811992) still differs from the site.
2. **Enforce HTTPS:** GitHub → repo **Settings → Pages → Enforce HTTPS** (tick the box). Only the repo owner can do this.
3. **Search Console access:** either add the DNS TXT record yourself, or send me the HTML meta verification tag.
4. **GA4 Measurement ID** (`G-…`), or paste it into `website/js/analytics.js` yourself.
5. **Approval to deploy:** these changes are in your working tree but **not committed or pushed**. Pushing to `main` publishes them.

### Content I didn't invent (please supply if you want it shown)

6. **RERA certificate PDF**, and what to do with `assets/documents/rera-registration.pdf`, which is actually the RRDA permit.
7. **RERA carpet area for each of the 8 layouts.** A secondary source lists 91.89–124.17 m², but I didn't use it without your confirmation.
8. **Completion or possession date** as registered with JHARERA. A secondary source says 29 Dec 2030; unverified, so not shown.
9. **"Starting from" prices** per BHK, or explicit confirmation that prices stay hidden.
10. **Site or sales office details** for Google Business Profile: is it staffed, what are the hours, is there signage, and is the phone number the same?
11. **Real photographs:** site, office, construction progress, and sample flat when available.
12. **Brand-name preference:** I used "Anandam by Level Up Buildcon" in titles to separate it from the other Ranchi "Anandam" (Premford, Bukru). Let me know if you prefer a different form.

### Approvals for future work

13. **Privacy policy page** (recommended before GA4 goes live).
14. **Construction-updates page**, and whether to put the films on YouTube.
15. Whether to **list on property portals**, and who manages those listings.
16. **Web-optimized brochure** from your designer.

### Things to double-check

17. The Organization logo in the schema is the new "A" favicon mark. If Level Up Buildcon has an official logo file, send it and I'll swap it in.
18. The commercial component is still shown as **"Sold Out"**. Please confirm that is still accurate.
