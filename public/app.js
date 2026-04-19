const state = {
  step: 0,
  cameraAnalysis: null,
  answers: {
    rooms: [],
    pets: null,
    kids: null,
    traffic: null,
    allergies: null,
    filters: {},
    budget: null,
    aesthetic: null,
    climate: null,
  },
  pinned: [],
};

const steps = ["welcome", "rooms", "lifestyle", "filters", "budget", "aesthetic", "climate", "results"];

function goTo(stepName) {
  state.step = steps.indexOf(stepName);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function render() {
  const app = document.getElementById("app");
  const stepName = steps[state.step];
  const renderers = {
    welcome: renderWelcome,
    rooms: renderRooms,
    lifestyle: renderLifestyle,
    filters: renderFilters,
    budget: renderBudget,
    aesthetic: renderAesthetic,
    climate: renderClimate,
    results: renderResults,
  };
  app.innerHTML = "";
  renderers[stepName]?.(app);
}

// ── Progress bar ──────────────────────────────────────────────────────────────

function progressBar() {
  if (state.step === 0) return "";
  const total = steps.length - 2; // exclude welcome & results
  const current = Math.min(state.step - 1, total);
  const pct = Math.round((current / total) * 100);
  return `<div class="progress-wrap">
    <div class="progress-bar" style="width:${pct}%"></div>
  </div>`;
}

// ── Card helper ───────────────────────────────────────────────────────────────

function card(title, subtitle, onNext, content, backStep) {
  const back = backStep
    ? `<button class="btn-back" onclick="goTo('${backStep}')">← Back</button>`
    : "";
  return `
    ${progressBar()}
    <div class="card">
      ${back}
      <h2>${title}</h2>
      ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ""}
      ${content}
      ${onNext ? `<button class="btn-primary" onclick="${onNext}">Continue →</button>` : ""}
    </div>`;
}

// ── Welcome ───────────────────────────────────────────────────────────────────

function renderWelcome(app) {
  app.innerHTML = `
    <div class="card welcome-card">
      <div class="welcome-icon">🏠</div>
      <h1>Flooring Advisor</h1>
      <p class="subtitle">Find the perfect flooring for your home — guided by AI.</p>
      <div class="welcome-actions">
        <button class="btn-camera" onclick="triggerCamera()">
          📸 Scan My Room
          <span>Let AI analyze a photo</span>
        </button>
        <button class="btn-primary" onclick="goTo('rooms')">
          Start Quiz →
        </button>
      </div>
      <div id="camera-status"></div>
    </div>
    <input type="file" id="camera-input" accept="image/*" capture="environment" style="display:none"
      onchange="handleCameraFile(event)">
  `;
}

function triggerCamera() {
  document.getElementById("camera-input").click();
}

async function handleCameraFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const statusEl = document.getElementById("camera-status");
  statusEl.innerHTML = `<div class="camera-loading">
    <div class="spinner"></div>
    <p>Analyzing your room…</p>
  </div>`;

  const preview = URL.createObjectURL(file);

  try {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("/api/analyze-room", { method: "POST", body: formData });
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || "Analysis failed");

    state.cameraAnalysis = data;

    // Pre-fill answers from analysis
    if (data.roomType) state.answers.rooms = [data.roomType];
    if (data.pets) state.answers.pets = data.pets;
    if (data.kids) state.answers.kids = data.kids;
    if (data.traffic) state.answers.traffic = data.traffic;
    if (data.style) state.answers.aesthetic = data.style;
    if (data.climate_hint) state.answers.climate = data.climate_hint;

    statusEl.innerHTML = `
      <div class="camera-result">
        <img src="${preview}" alt="Room photo" class="room-preview">
        <div class="analysis-summary">
          <h3>Room Detected</h3>
          <p class="analysis-notes">${data.notes || "Room analyzed successfully."}</p>
          <div class="analysis-tags">
            ${data.roomType ? `<span class="tag">🏠 ${capitalize(data.roomType)}</span>` : ""}
            ${data.style ? `<span class="tag">🎨 ${capitalize(data.style)}</span>` : ""}
            ${data.traffic ? `<span class="tag">👣 ${capitalize(data.traffic)} traffic</span>` : ""}
          </div>
        </div>
        <div class="camera-actions">
          <button class="btn-primary" onclick="goTo('lifestyle')">Continue with these →</button>
          <button class="btn-secondary" onclick="goTo('rooms')">Adjust manually</button>
        </div>
      </div>`;
  } catch (err) {
    statusEl.innerHTML = `<div class="camera-error">
      <p>⚠️ ${err.message}</p>
      <button class="btn-secondary" onclick="goTo('rooms')">Use quiz instead</button>
    </div>`;
  }
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

// ── Rooms ─────────────────────────────────────────────────────────────────────

function renderRooms(app) {
  const rooms = [
    { id: "living", label: "Living Room", icon: "🛋️" },
    { id: "bedroom", label: "Bedroom", icon: "🛏️" },
    { id: "kitchen", label: "Kitchen", icon: "🍳" },
    { id: "bathroom", label: "Bathroom", icon: "🚿" },
    { id: "dining", label: "Dining Room", icon: "🍽️" },
    { id: "basement", label: "Basement", icon: "📦" },
  ];
  const chips = rooms
    .map(
      (r) => `<button class="chip ${state.answers.rooms.includes(r.id) ? "selected" : ""}"
        onclick="toggleRoom('${r.id}')">${r.icon} ${r.label}</button>`
    )
    .join("");
  app.innerHTML = card(
    "Which rooms are you flooring?",
    "Select all that apply.",
    "validateRooms()",
    `<div class="chip-grid">${chips}</div>`
  );
}

function toggleRoom(id) {
  const idx = state.answers.rooms.indexOf(id);
  if (idx === -1) state.answers.rooms.push(id);
  else state.answers.rooms.splice(idx, 1);
  render();
}

function validateRooms() {
  if (state.answers.rooms.length === 0) { showError("Please select at least one room."); return; }
  goTo("lifestyle");
}

// ── Lifestyle ─────────────────────────────────────────────────────────────────

function renderLifestyle(app) {
  const questions = [
    { key: "pets", label: "Do you have pets?", options: [{ value: "none", label: "No pets" }, { value: "yes", label: "Yes" }] },
    { key: "kids", label: "Do you have kids?", options: [{ value: "none", label: "No kids" }, { value: "yes", label: "Yes" }] },
    {
      key: "traffic", label: "Expected foot traffic?",
      options: [{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }],
    },
    { key: "allergies", label: "Anyone with allergies?", options: [{ value: "none", label: "No" }, { value: "yes", label: "Yes" }] },
  ];

  const content = questions
    .map(
      (q) => `<div class="question">
        <p class="q-label">${q.label}</p>
        <div class="chip-group">
          ${q.options
            .map(
              (o) => `<button class="chip ${state.answers[q.key] === o.value ? "selected" : ""}"
                onclick="setAnswer('${q.key}', '${o.value}')">${o.label}</button>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("");

  app.innerHTML = card("Tell us about your lifestyle", null, "validateLifestyle()", content, "rooms");
}

function setAnswer(key, value) {
  state.answers[key] = value;
  render();
}

function validateLifestyle() {
  const required = ["pets", "kids", "traffic", "allergies"];
  if (required.some((k) => !state.answers[k])) { showError("Please answer all questions."); return; }
  goTo("filters");
}

// ── Filters ───────────────────────────────────────────────────────────────────

function renderFilters(app) {
  const thicknessOptions = [
    { value: "thin", label: "Under 4mm", sub: "Thin/lightweight" },
    { value: "standard", label: "4–8mm", sub: "Standard" },
    { value: "thick", label: "8mm+", sub: "Premium feel" },
  ];

  const featureOptions = [
    { key: "waterproof", label: "Fully Waterproof", icon: "💧" },
    { key: "waterResistant", label: "Water Resistant", icon: "🌊" },
    { key: "scratchResistant", label: "Scratch Resistant", icon: "🐾" },
    { key: "soundInsulation", label: "Sound Insulation", icon: "🔇" },
    { key: "underlaymentIncluded", label: "Underlayment Included", icon: "📦" },
    { key: "radiantHeatCompatible", label: "Radiant Heat Compatible", icon: "🔥" },
    { key: "lowVOC", label: "Low VOC / Eco-Friendly", icon: "🌿" },
    { key: "easyDIY", label: "Easy DIY Install", icon: "🔨" },
  ];

  const thicknessChips = thicknessOptions
    .map(
      (o) => `<label class="checkbox-card ${state.answers.filters.thickness === o.value ? "checked" : ""}">
        <input type="radio" name="thickness" value="${o.value}"
          ${state.answers.filters.thickness === o.value ? "checked" : ""}
          onchange="setFilter('thickness', '${o.value}')">
        <strong>${o.label}</strong>
        <span>${o.sub}</span>
      </label>`
    )
    .join("");

  const featureCheckboxes = featureOptions
    .map(
      (f) => `<label class="checkbox-card ${state.answers.filters[f.key] ? "checked" : ""}">
        <input type="checkbox" ${state.answers.filters[f.key] ? "checked" : ""}
          onchange="toggleFilter('${f.key}', this.checked)">
        <strong>${f.icon} ${f.label}</strong>
      </label>`
    )
    .join("");

  const clearThickness = state.answers.filters.thickness
    ? `<button class="btn-clear" onclick="clearFilter('thickness')">✕ Clear thickness</button>`
    : "";

  const content = `
    <div class="filter-section">
      <p class="filter-heading">Preferred Thickness ${clearThickness}</p>
      <div class="checkbox-grid">${thicknessChips}</div>
    </div>
    <div class="filter-section">
      <p class="filter-heading">Must-Have Features <span class="optional-badge">optional</span></p>
      <div class="checkbox-grid">${featureCheckboxes}</div>
    </div>`;

  app.innerHTML = card(
    "Any specific requirements?",
    "Check anything that matters to you — leave everything blank to skip filtering.",
    "goTo('budget')",
    content,
    "lifestyle"
  );
}

function setFilter(key, value) {
  state.answers.filters[key] = value;
  render();
}

function clearFilter(key) {
  delete state.answers.filters[key];
  render();
}

function toggleFilter(key, checked) {
  if (checked) state.answers.filters[key] = true;
  else delete state.answers.filters[key];
}

// ── Budget ────────────────────────────────────────────────────────────────────

function renderBudget(app) {
  const options = [
    { value: "low", label: "Budget", sub: "Under $3/sqft" },
    { value: "mid", label: "Mid-Range", sub: "$3–$7/sqft" },
    { value: "high", label: "Premium", sub: "$7+/sqft" },
  ];
  const chips = options
    .map(
      (o) => `<button class="chip big ${state.answers.budget === o.value ? "selected" : ""}"
        onclick="setAnswer('budget', '${o.value}'); render()">
        <strong>${o.label}</strong><span>${o.sub}</span>
      </button>`
    )
    .join("");
  app.innerHTML = card("What's your budget?", "Per square foot, installed.", "validateBudget()", `<div class="chip-grid">${chips}</div>`, "filters");
}

function validateBudget() {
  if (!state.answers.budget) { showError("Please select a budget."); return; }
  goTo("aesthetic");
}

// ── Aesthetic ─────────────────────────────────────────────────────────────────

function renderAesthetic(app) {
  const options = [
    { value: "modern", label: "Modern", icon: "⬛" },
    { value: "rustic", label: "Rustic", icon: "🪵" },
    { value: "traditional", label: "Traditional", icon: "🏛️" },
    { value: "minimalist", label: "Minimalist", icon: "◻️" },
  ];
  const chips = options
    .map(
      (o) => `<button class="chip big ${state.answers.aesthetic === o.value ? "selected" : ""}"
        onclick="setAnswer('aesthetic', '${o.value}'); render()">
        <strong>${o.icon} ${o.label}</strong>
      </button>`
    )
    .join("");
  app.innerHTML = card("What's your style?", "Pick the aesthetic that fits your home.", "validateAesthetic()", `<div class="chip-grid">${chips}</div>`, "budget");
}

function validateAesthetic() {
  if (!state.answers.aesthetic) { showError("Please select a style."); return; }
  goTo("climate");
}

// ── Climate ───────────────────────────────────────────────────────────────────

function renderClimate(app) {
  const options = [
    { value: "dry", label: "Hot & Dry", icon: "☀️" },
    { value: "cold", label: "Cold", icon: "❄️" },
    { value: "humid", label: "Humid", icon: "💧" },
    { value: "mixed", label: "Mixed / Moderate", icon: "🌤️" },
  ];
  const chips = options
    .map(
      (o) => `<button class="chip big ${state.answers.climate === o.value ? "selected" : ""}"
        onclick="setAnswer('climate', '${o.value}'); render()">
        <strong>${o.icon} ${o.label}</strong>
      </button>`
    )
    .join("");
  app.innerHTML = card("What's your climate?", "This affects how flooring performs over time.", "validateClimate()", `<div class="chip-grid">${chips}</div>`, "aesthetic");
}

function validateClimate() {
  if (!state.answers.climate) { showError("Please select a climate."); return; }
  goTo("results");
}

// ── Results ───────────────────────────────────────────────────────────────────

function renderResults(app) {
  const recs = getRecommendations(state.answers);

  const resultCards = recs
    .map(
      (f, i) => `
      <div class="result-card ${i === 0 ? "top-pick" : ""}">
        ${i === 0 ? '<span class="badge">Top Pick</span>' : ""}
        <div class="result-header">
          <div class="swatch" style="background:${f.swatch}"></div>
          <div class="result-title">
            <h3>${f.name}</h3>
            <p>${f.description}</p>
          </div>
        </div>
        <div class="meta">
          <span>💰 ${f.costRange}</span>
          <span>🧹 ${capitalize(f.maintenance)} maintenance</span>
          <span>📏 ${f.filterProps.thicknessRange}</span>
        </div>
        <div class="filter-tags">
          ${f.filterProps.waterproof ? '<span class="ftag green">💧 Waterproof</span>' : ""}
          ${f.filterProps.scratchResistant ? '<span class="ftag green">🐾 Scratch resistant</span>' : ""}
          ${f.filterProps.easyDIY ? '<span class="ftag blue">🔨 DIY friendly</span>' : ""}
          ${f.filterProps.lowVOC ? '<span class="ftag green">🌿 Low VOC</span>' : ""}
          ${f.filterProps.radiantHeatCompatible ? '<span class="ftag orange">🔥 Radiant heat OK</span>' : ""}
          ${f.filterProps.soundInsulation ? '<span class="ftag blue">🔇 Sound insulation</span>' : ""}
        </div>
        <div class="pro-con">
          <ul class="pros">${f.pros.map((p) => `<li>✓ ${p}</li>`).join("")}</ul>
          <ul class="cons">${f.cons.map((c) => `<li>✗ ${c}</li>`).join("")}</ul>
        </div>

        <div class="suppliers-section">
          <p class="suppliers-heading">Where to buy</p>
          <div class="supplier-list">
            ${f.suppliers
              .map(
                (s) => `<a href="${s.url}" target="_blank" rel="noopener" class="supplier-card">
                  <strong>${s.name}</strong>
                  <span>${s.note}</span>
                  <span class="ext-icon">↗</span>
                </a>`
              )
              .join("")}
          </div>
        </div>

        <button class="btn-pin ${state.pinned.includes(f.id) ? "pinned" : ""}"
          onclick="togglePin('${f.id}')">
          ${state.pinned.includes(f.id) ? "📌 Pinned for compare" : "📌 Pin to compare"}
        </button>
      </div>`
    )
    .join("");

  const compareSection =
    state.pinned.length >= 2
      ? `<div class="compare-wrap"><h2>Compare</h2>${renderCompareTable()}</div>`
      : state.pinned.length === 1
      ? `<p class="compare-hint">Pin one more result to compare.</p>`
      : "";

  app.innerHTML = `
    <div class="results-header">
      <h2>Your Top Recommendations</h2>
      <button class="btn-secondary" onclick="goTo('welcome'); resetState()">Start Over</button>
    </div>
    ${state.cameraAnalysis ? `<div class="photo-context">
      📸 Based on your room photo: ${state.cameraAnalysis.notes || "Room analyzed."}
    </div>` : ""}
    <div class="results-list">${resultCards}</div>
    ${compareSection}
  `;
}

function renderCompareTable() {
  const items = FLOORING_TYPES.filter((f) => state.pinned.includes(f.id));
  const rows = [
    ["Cost", (f) => f.costRange],
    ["Thickness", (f) => f.filterProps.thicknessRange],
    ["Maintenance", (f) => capitalize(f.maintenance)],
    ["Waterproof", (f) => f.filterProps.waterproof ? "✓ Yes" : "✗ No"],
    ["Scratch Resistant", (f) => f.filterProps.scratchResistant ? "✓ Yes" : "✗ No"],
    ["DIY Install", (f) => f.filterProps.easyDIY ? "✓ Yes" : "✗ No"],
    ["Pros", (f) => f.pros.join(", ")],
    ["Cons", (f) => f.cons.join(", ")],
  ];
  const header = `<tr><th></th>${items.map((f) => `<th>${f.name}</th>`).join("")}</tr>`;
  const body = rows
    .map(([label, fn]) => `<tr><td><strong>${label}</strong></td>${items.map((f) => `<td>${fn(f)}</td>`).join("")}</tr>`)
    .join("");
  return `<table class="compare-table"><thead>${header}</thead><tbody>${body}</tbody></table>`;
}

function togglePin(id) {
  const idx = state.pinned.indexOf(id);
  if (idx === -1) { if (state.pinned.length < 3) state.pinned.push(id); }
  else state.pinned.splice(idx, 1);
  render();
}

function resetState() {
  state.answers = { rooms: [], pets: null, kids: null, traffic: null, allergies: null, filters: {}, budget: null, aesthetic: null, climate: null };
  state.pinned = [];
  state.cameraAnalysis = null;
}

// ── Error toast ───────────────────────────────────────────────────────────────

function showError(msg) {
  const existing = document.getElementById("toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.id = "toast";
  toast.className = "toast";
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

// ── Init ──────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
  render();
});
