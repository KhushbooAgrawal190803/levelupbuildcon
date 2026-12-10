/* Anandam Concierge - powered by project-data.js */



(function () {

  const P = () => window.ANANDAM_PROJECT || { units: [], distances: [], specs: [] };



  const TOPICS = [

    { label: "All home sizes", sub: "8 configurations", query: "What home sizes are available?" },

    { label: "Amenities", sub: "Pool, gym, temple", query: "What amenities are included?" },

    { label: "Room dimensions", sub: "Bedroom, kitchen sizes", query: "Tell me room dimensions for home 1" },

    { label: "Location", sub: "Distances and map", query: "Tell me about the location" },

    { label: "Specifications", sub: "Tiles, fittings, lifts", query: "What are the specifications?" },

    { label: "Schedule visit", sub: "Book a site tour", query: "How do I schedule a site visit?" },

  ];



  const FOLLOW_UPS = {

    greeting: ["Home sizes", "Room dimensions", "Location", "Schedule visit"],

    units: ["Home 4 details", "3 BHK options", "4 BHK options", "Specifications"],

    unit: ["Other homes", "Amenities", "Schedule visit"],

    rooms: ["Home sizes", "4 BHK homes", "Schedule visit"],

    location: ["Distances", "Site address", "Schedule visit"],

    amenities: ["All amenities", "Home sizes", "Schedule visit"],

    specs: ["Premium brands", "RERA details", "Schedule visit"],

    commercial: ["Residential homes", "Home sizes", "Talk to sales"],

    pricing: ["Schedule visit", "Talk to sales", "Brochure"],

    visit: ["Contact numbers", "Site address", "Home sizes"],

    rera: ["Project team", "Developer", "Schedule visit"],

    brochure: ["Home sizes", "Room dimensions", "Schedule visit"],

    contact: ["Schedule visit", "WhatsApp sales", "Location"],

    default: ["Home sizes", "Room dimensions", "Location", "Schedule visit"],

  };



  let conversation = { topic: null, amenity: null, unitId: null };



  function unitById(id) {

    return P().units.find((u) => u.id === id);

  }



  function formatDim(size) {

    return size.replace(/\s*x\s*/gi, " x ");

  }



  function unitDetailHtml(id) {

    const u = unitById(id);

    if (!u) return `<p>I could not find Home ${id}. We have Homes 1 through 8.</p>`;

    const rooms = u.rooms.map((r) => `${r.name} - ${formatDim(r.size)}`).join("<br>");

    return `<p><strong>Home ${u.id} - ${u.bhk}</strong></p>

      <p>Built up: ${u.builtUp.toLocaleString()} sq.ft.<br>

      Super built up: ${u.superBuiltUp.toLocaleString()} sq.ft.</p>

      <p>${u.floors}</p>

      <p><strong>Room schedule:</strong><br>${rooms}</p>`;

  }



  function allUnitsHtml() {

    const units = P().units;

    const lines = units.map((u) =>

      `Home ${u.id} (${u.bhk}): ${u.builtUp.toLocaleString()} built up / ${u.superBuiltUp.toLocaleString()} super built up sq.ft.`

    ).join("<br>");

    return `<p>Anandam Ranchi has <strong>${P().configurations} home configurations</strong> across 3 and 4 BHK layouts.</p>

      <p>${lines}</p>

      <p>Ask me about a specific home number for full room dimensions.</p>`;

  }



  function bhkUnitsHtml(num) {

    const units = P().units.filter((u) => u.bhkNum === num);

    if (!units.length) return `<p>No ${num} BHK homes found.</p>`;

    const lines = units.map((u) =>

      `Home ${u.id}: ${u.superBuiltUp.toLocaleString()} sq.ft. super built up`

    ).join("<br>");

    return `<p><strong>${num} BHK homes at Anandam:</strong></p><p>${lines}</p>`;

  }



  function locationHtml() {
    const near = P().distances.slice(0, 4).map((x) => `${x.name} (${x.km})`).join("<br>");
    const further = P().distances.slice(4).map((x) => x.name).join(", ");
    return `<p><strong>Site address:</strong><br>${P().address}</p>
      <p><strong>Close by:</strong><br>${near}</p>
      <p><strong>Also connected to:</strong> ${further}.</p>`;
  }



  function amenitiesHtml() {

    const s = P().amenitiesSpecial.join(", ");

    const g = P().amenitiesGeneral.join(", ");

    return `<p><strong>Special amenities:</strong> ${s}.</p>

      <p><strong>General amenities:</strong> ${g}.</p>`;

  }



  const AMENITY_ANSWERS = [

    { keys: ["pool", "swimming"], name: "Swimming Pool", blurb: "A calm pool area designed for refreshment, relaxation, and everyday family time.", sizeNote: "The swimming pool sits on the landscaped podium with deck space around it. Exact pool length and depth are not listed in the brochure - our sales team can share those on a site visit." },

    { keys: ["gym", "gymnasium", "fitness"], name: "Gymnasium", blurb: "A well-equipped fitness space to stay active without leaving the community.", sizeNote: "The gymnasium is a dedicated indoor fitness room within the amenity block. For exact floor area, speak with our sales team." },

    { keys: ["yoga"], name: "Yoga Room", blurb: "A dedicated wellness room for yoga, meditation, and mindful living.", sizeNote: "The yoga room is a separate indoor wellness space. Exact dimensions are available on request from sales." },

    { keys: ["temple", "mandir"], name: "Temple", blurb: "A serene temple space within the landscaped campus.", sizeNote: "The temple is set within the green landscape near the main amenity zone." },

    { keys: ["badminton"], name: "Badminton Court", blurb: "A dedicated badminton court for sport and recreation.", sizeNote: "There is a dedicated outdoor badminton court on the project grounds." },

    { keys: ["kids", "children", "play area"], name: "Kids Play Area", blurb: "Safe outdoor play zones for children to explore and enjoy.", sizeNote: "The kids play area is an outdoor zone within the landscaped podium." },

    { keys: ["community hall", "banquet", "party hall"], name: "Community Hall", blurb: "A generous hall for celebrations, gatherings, and community events.", sizeNote: "The community hall is one of the larger shared spaces on site. Capacity and exact size can be confirmed with sales." },

    { keys: ["indoor game", "indoor games"], name: "Indoor Games Room", blurb: "An indoor recreation room for games and leisure.", sizeNote: "The indoor games room is part of the amenity block." },

    { keys: ["theatre", "theater", "amphitheatre", "amphitheater"], name: "Open Air Theatre", blurb: "An outdoor amphitheatre for performances and community evenings.", sizeNote: "The open air theatre is an outdoor stepped seating area on the landscape." },

    { keys: ["landscape", "lawn", "garden", "green"], name: "Green Landscape", blurb: "Landscaped lawns and open green areas across the project.", sizeNote: "Green lawns and landscape areas are spread across the podium and site plan." },

    { keys: ["cctv", "surveillance"], name: "CCTV Surveillance", blurb: "CCTV coverage across key areas for added security.", sizeNote: null },

    { keys: ["security", "guard"], name: "24x7 Security", blurb: "Round-the-clock security for residents and visitors.", sizeNote: null },

    { keys: ["parking", "visitor parking"], name: "Visitor Parking", blurb: "Dedicated visitor parking with controlled entry.", sizeNote: null },

    { keys: ["ev charging", "electric vehicle"], name: "EV Charging", blurb: "EV charging provision within the project.", sizeNote: null },

    { keys: ["vastu"], name: "Vastu Compliant", blurb: "Homes are planned with Vastu principles in mind.", sizeNote: null },

    { keys: ["senior"], name: "Senior Citizen Area", blurb: "Spaces designed with comfort and accessibility for senior residents.", sizeNote: null },

    { keys: ["boom barrier"], name: "Boom Barrier", blurb: "Controlled vehicle entry at the project gate.", sizeNote: null },

  ];



  function findAmenity(lower) {

    return AMENITY_ANSWERS.find((a) => a.keys.some((k) => lower.includes(k))) || null;

  }



  function wantsFullAmenityList(lower) {

    return /what amenities|list amenities|all amenities|amenities included|tell me about amenit|what facilities|what is included|show amenities|amenities at|amenities do/.test(lower);

  }



  function isFollowUpSizeQuestion(lower) {

    return /how big|how large|what size|how wide|how deep|how long|size of|dimensions?|tell me more|more about|what about/.test(lower)

      && (/(\bit\b|\bthat\b|\bthis\b|the one|same)/.test(lower) || lower.trim().length < 30);

  }



  function followUpReply(lower) {

    if (!isFollowUpSizeQuestion(lower)) return null;



    if (conversation.amenity) {

      const a = AMENITY_ANSWERS.find((x) => x.keys.includes(conversation.amenity));

      if (a) {

        const detail = a.sizeNote || `${a.name} is part of the project amenity plan. I do not have exact measurements for it in the brochure data.`;

        return {

          html: `<p><strong>${a.name}:</strong> ${detail}</p>`,

          topic: "amenities",

          amenity: conversation.amenity,

        };

      }

    }



    if (conversation.unitId) {

      return {

        html: unitDetailHtml(conversation.unitId),

        topic: "rooms",

        unitId: conversation.unitId,

        amenity: null,

      };

    }



    if (conversation.topic === "units") {

      return { html: allUnitsHtml(), topic: "units", amenity: null, unitId: null };

    }



    if (conversation.topic === "amenities") {

      return { html: amenitiesHtml(), topic: "amenities", amenity: null, unitId: null };

    }



    return null;

  }



  function specificAmenityReply(lower) {

    const matched = AMENITY_ANSWERS.filter((a) => a.keys.some((k) => lower.includes(k)));

    if (!matched.length) return null;



    const isYesNo = /is there|are there|do you have|does it have|there a|got a|have a|have an|include a|include an/.test(lower);

    const isSizeQ = /how big|how large|what size|dimensions?|how wide|how deep/.test(lower);



    if (matched.length === 1) {

      const a = matched[0];

      if (isSizeQ && a.sizeNote) {

        return {

          html: `<p><strong>${a.name}:</strong> ${a.sizeNote}</p>`,

          topic: "amenities",

          amenity: a.keys[0],

        };

      }

      if (isYesNo) {

        return {

          html: `<p>Yes, <strong>${P().name}</strong> includes a <strong>${a.name}</strong>. ${a.blurb}</p>`,

          topic: "amenities",

          amenity: a.keys[0],

        };

      }

      return {

        html: `<p><strong>${a.name}:</strong> ${a.blurb}</p>`,

        topic: "amenities",

        amenity: a.keys[0],

      };

    }



    const names = matched.map((a) => a.name).join(", ");

    return {

      html: `<p>Yes, the project includes ${names}.</p>`,

      topic: "amenities",

      amenity: matched[0].keys[0],

    };

  }



  function specsHtml() {

    const lines = P().specs.map((s) => `<strong>${s.title}:</strong> ${s.detail}`).join("<br><br>");

    return `<p><strong>Specifications:</strong></p><p>${lines}</p>`;

  }



  function teamHtml() {

    const lines = P().team.map((t) => `${t.role}: ${t.name}`).join("<br>");

    return `<p><strong>Project team:</strong><br>${lines}</p>

      <p>Developed by <strong>${P().developer}</strong></p>`;

  }



  function parseUnitId(text) {

    const m = text.match(/(?:unit|home)\s*(\d)/i) || text.match(/\b([1-8])\b/);

    return m ? parseInt(m[1], 10) : null;

  }



  function getResponse(text) {

    const lower = text.toLowerCase();

    const unitId = parseUnitId(lower);



    const followUp = followUpReply(lower);

    if (followUp) return followUp;



    if (unitId && (lower.includes("dimension") || lower.includes("room") || lower.includes("size") || lower.includes("detail") || lower.includes("home") || lower.includes("unit") || /^[1-8]$/.test(lower.trim()))) {

      const topic = lower.includes("dimension") || lower.includes("room") ? "rooms" : "unit";

      return { html: unitDetailHtml(unitId), topic, unitId, amenity: null };

    }



    if (lower.includes("3 bhk") || lower.includes("3bhk")) {

      return { html: bhkUnitsHtml(3), topic: "units", amenity: null, unitId: null };

    }

    if (lower.includes("4 bhk") || lower.includes("4bhk")) {

      return { html: bhkUnitsHtml(4), topic: "units", amenity: null, unitId: null };

    }



    if (/dimension|room size|bedroom|kitchen size|living room/.test(lower)) {

      const id = unitId || conversation.unitId || 1;

      return { html: unitDetailHtml(id), topic: "rooms", unitId: id, amenity: null };

    }



    if (wantsFullAmenityList(lower)) {

      return { html: amenitiesHtml(), topic: "amenities", amenity: null, unitId: null };

    }



    const amenityReply = specificAmenityReply(lower);

    if (amenityReply) return amenityReply;



    const rules = [

      { keys: ["hello", "hi", "hey", "namaste", "start"], html: `<p>Welcome to <strong>${P().name}</strong> by ${P().developer}.</p>

        <p>${P().residences} residences, ${P().configurations} configurations, and ${P().commercialSqFt.toLocaleString()} sq.ft. commercial (${P().commercialStatus}).</p>

        <p>Ask about home sizes, room dimensions, location, amenities, specs, or booking a visit.</p>`, topic: "greeting" },

      { keys: ["unit", "home", "bhk", "floor plan", "sqft", "sq ft", "configuration", "layout"], html: allUnitsHtml(), topic: "units" },

      { keys: ["how big", "how large", "home size", "sizes available"], html: allUnitsHtml(), topic: "units" },

      { keys: ["commercial", "shop", "retail"], html: `<p>The <strong>${P().commercialSqFt.toLocaleString()} sq.ft. premium commercial space</strong> is ${P().commercialStatus}.</p><p>Residential homes remain available.</p>`, topic: "commercial" },

      { keys: ["where", "location", "address", "map", "distance", "hospital", "airport", "school", "kathal"], html: locationHtml(), topic: "location" },

      { keys: ["amenit", "lifestyle", "facility", "facilities"], html: amenitiesHtml(), topic: "amenities" },

      { keys: ["spec", "finish", "tile", "jaquar", "elevator", "fitting", "material", "quality", "brand"], html: specsHtml(), topic: "specs" },

      { keys: ["price", "cost", "rate", "pricing", "how much", "budget"], html: `<p>Pricing depends on home type, floor, and availability.</p>

        <p>Call <strong>${P().phones[0]}</strong> or <strong>${P().phones[1]}</strong> for current rates, or submit the enquiry form.</p>`, topic: "pricing" },

      { keys: ["visit", "site tour", "schedule", "callback", "appointment", "book"], html: `<p>Book a private site visit:</p>

        <p>1. Fill the enquiry form on this page<br>2. WhatsApp our sales team<br>3. Call ${P().phones[0]} or ${P().phones[1]}</p>`, topic: "visit" },

      { keys: ["rera", "rrda", "legal", "registration"], html: `<p><strong>RERA:</strong> ${P().rera}<br><strong>RRDA:</strong> ${P().rrda}</p>`, topic: "rera" },

      { keys: ["architect", "team", "consultant", "developer"], html: teamHtml(), topic: "rera" },

      { keys: ["brochure", "pdf", "download"], html: `<p>Download the official brochure for all floor plans, amenities, location, and specifications.</p>`, topic: "brochure" },

      { keys: ["contact", "phone", "call", "whatsapp", "email", "sales", "reach"], html: `<p><strong>Contact ${P().developer}:</strong></p>

        <p>Phone: ${P().phones[0]} / ${P().phones[1]}<br>Email: ${P().email}</p>`, topic: "contact" },

    ];



    for (const rule of rules) {

      if (rule.keys.some((k) => lower.includes(k))) {

        return { html: rule.html, topic: rule.topic, amenity: null, unitId: null };

      }

    }



    return { html: `<p>I can help with home sizes, room dimensions, location, amenities, specifications, and site visits.</p>

      <p>Try asking: "Room dimensions for home 3" or "What amenities are included?"</p>`, topic: "default", amenity: null, unitId: null };

  }



  function rememberContext(result) {

    conversation.topic = result.topic || conversation.topic;

    if (result.amenity !== undefined && result.amenity !== null) conversation.amenity = result.amenity;

    else if (!["amenities", "default"].includes(result.topic)) conversation.amenity = null;

    if (result.unitId !== undefined && result.unitId !== null) conversation.unitId = result.unitId;

    else if (!["unit", "rooms"].includes(result.topic)) conversation.unitId = null;

  }



  function now() {

    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  }



  function init() {

    const concierge = document.getElementById("concierge");

    const launch = document.getElementById("conciergeLaunch");

    const close = document.getElementById("conciergeClose");

    const messages = document.getElementById("conciergeMessages");

    const suggestions = document.getElementById("conciergeSuggestions");

    const form = document.getElementById("conciergeForm");

    const input = document.getElementById("conciergeInput");



    const backdrop = document.getElementById("conciergeBackdrop");

    if (!concierge) return;



    let greeted = false;



    function setOpen(open) {

      concierge.classList.toggle("open", open);

      document.body.classList.toggle("concierge-open", open);

      backdrop?.setAttribute("aria-hidden", open ? "false" : "true");

      if (open) {

        document.body.style.overflow = "hidden";

        if (!greeted) {

          greeted = true;

          setTimeout(showWelcome, 300);

        }

        setTimeout(() => input.focus(), 350);

      } else if (!document.body.classList.contains("menu-open")) {

        document.body.style.overflow = "";

      }

    }



    function addMessage(html, type, actions) {

      const wrap = document.createElement("div");

      wrap.className = `msg msg-${type}`;

      wrap.innerHTML = `<div class="msg-bubble">${html}</div><span class="msg-time">${now()}</span>`;

      if (actions?.length) {

        const row = document.createElement("div");

        row.className = "msg-actions";

        actions.forEach((a) => {

          const btn = document.createElement("button");

          btn.type = "button";

          btn.className = "msg-action";

          btn.textContent = a.label;

          btn.addEventListener("click", () => handleAction(a));

          row.appendChild(btn);

        });

        wrap.querySelector(".msg-bubble").appendChild(row);

      }

      messages.appendChild(wrap);

      messages.scrollTop = messages.scrollHeight;

    }



    function handleAction(action) {

      if (action.type === "link") {
        window.anandamTrackLink?.(action.url, "concierge");
        window.open(action.url, action.target || "_self");
      }

      else if (action.type === "scroll") {

        const target = document.querySelector(action.href);
        if (!target) {
          window.location.href = "/" + action.href;
          return;
        }
        target.scrollIntoView({ behavior: "smooth" });

        if (action.query) setTimeout(() => handleUserMessage(action.query), 500);

      } else if (action.type === "query") handleUserMessage(action.query);

    }



    function showTyping() {

      const el = document.createElement("div");

      el.className = "msg msg-bot msg-typing";

      el.innerHTML = `<div class="msg-bubble"><span></span><span></span><span></span></div>`;

      messages.appendChild(el);

      messages.scrollTop = messages.scrollHeight;

      return el;

    }



    function renderSuggestions(topic) {

      suggestions.innerHTML = "";

      (FOLLOW_UPS[topic] || FOLLOW_UPS.default).forEach((label) => {

        const btn = document.createElement("button");

        btn.type = "button";

        btn.className = "suggest-chip";

        btn.textContent = label;

        btn.addEventListener("click", () => handleUserMessage(label));

        suggestions.appendChild(btn);

      });

    }



    function showWelcome() {

      const topicHtml = TOPICS.map((t) =>

        `<button type="button" class="topic-card" data-query="${t.query}">${t.label}<small>${t.sub}</small></button>`

      ).join("");

      addMessage(

        `<p>Welcome to <strong>Anandam Ranchi</strong>. Ask me about the homes, amenities, location, or how to plan a visit - I am here to help.</p>

         <div class="topic-grid">${topicHtml}</div>`,

        "bot"

      );

      messages.querySelectorAll(".topic-card").forEach((c) => {

        c.addEventListener("click", () => handleUserMessage(c.dataset.query));

      });

      renderSuggestions("greeting");

    }



    function getActions(topic) {

      const actions = [];

      if (topic === "brochure") {

        actions.push({ label: "Download Brochure", type: "link", url: "/assets/Anandam-Ranchi-Brochure.pdf", target: "_blank" });

      }

      if (["pricing", "visit", "contact", "commercial", "default", "amenities"].includes(topic)) {

        actions.push({ label: "Talk to Sales", type: "link", url: `https://wa.me/${P().whatsapp}?text=${encodeURIComponent(P().whatsappIntro || "Hello, I would like to speak with sales about Anandam Ranchi.")}`, target: "_blank" });

      }

      if (["units", "unit", "rooms", "visit", "location"].includes(topic)) {

        actions.push({ label: "Schedule Visit", type: "scroll", href: "#enquire", query: "Schedule a site visit" });

      }

      if (["units", "unit", "rooms"].includes(topic)) {

        actions.push({ label: "View Homes", type: "scroll", href: "#homes" });

      }

      return actions;

    }



    function botReply(text) {

      const typing = showTyping();

      setTimeout(() => {

        typing.remove();

        const result = getResponse(text);

        rememberContext(result);

        addMessage(result.html, "bot", getActions(result.topic));

        renderSuggestions(result.topic);

      }, 500 + Math.random() * 400);

    }



    function handleUserMessage(text) {

      if (!text?.trim()) return;

      addMessage(`<p>${text.trim()}</p>`, "user");

      suggestions.innerHTML = "";

      botReply(text);

    }



    launch.addEventListener("click", () => setOpen(!concierge.classList.contains("open")));

    close.addEventListener("click", () => setOpen(false));

    backdrop?.addEventListener("click", () => setOpen(false));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && concierge.classList.contains("open")) setOpen(false);
    });

    form.addEventListener("submit", (e) => {

      e.preventDefault();

      const val = input.value;

      input.value = "";

      handleUserMessage(val);

    });



    window.openAnandamChat = () => setOpen(true);

    window.closeAnandamChat = () => setOpen(false);

  }



  if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", init);

  } else {

    init();

  }

})();


