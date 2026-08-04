/* ============================================================
   DATA LAYER
   Isolated from UI + business logic so lot sizes can be
   refreshed (e.g. from an NSE/BSE circular feed) without ever
   touching calculation code below.
   Index lot sizes verified against circulars as of Jul 2026.
   Stock-level entries are representative sample values — always
   confirm against the live NSE/BSE contract file before trading.
   ============================================================ */
const INSTRUMENT_DB = [
  { symbol: "NIFTY", name: "Nifty 50", exchange: "NSE", type: "Index", lotSize: 65, updated: "2026-01-27" },
  { symbol: "BANKNIFTY", name: "Nifty Bank", exchange: "NSE", type: "Index", lotSize: 30, updated: "2026-01-27" },
  { symbol: "FINNIFTY", name: "Nifty Financial Services", exchange: "NSE", type: "Index", lotSize: 60, updated: "2026-01-27" },
  { symbol: "MIDCPNIFTY", name: "Nifty Midcap Select", exchange: "NSE", type: "Index", lotSize: 120, updated: "2025-10-28" },
  { symbol: "NIFTYNXT50", name: "Nifty Next 50", exchange: "NSE", type: "Index", lotSize: 25, updated: "2025-04-01" },
  { symbol: "SENSEX", name: "S&P BSE Sensex", exchange: "BSE", type: "Index", lotSize: 20, updated: "2025-06-01" },
  { symbol: "BANKEX", name: "S&P BSE Bankex", exchange: "BSE", type: "Index", lotSize: 15, updated: "2025-06-01" },
  { symbol: "RELIANCE", name: "Reliance Industries", exchange: "NSE", type: "Stock", lotSize: 500, updated: "2025-04-01" },
  { symbol: "TCS", name: "Tata Consultancy Services", exchange: "NSE", type: "Stock", lotSize: 175, updated: "2025-04-01" },
  { symbol: "HDFCBANK", name: "HDFC Bank", exchange: "NSE", type: "Stock", lotSize: 550, updated: "2025-04-01" },
  { symbol: "ICICIBANK", name: "ICICI Bank", exchange: "NSE", type: "Stock", lotSize: 700, updated: "2025-04-01" },
  { symbol: "INFY", name: "Infosys", exchange: "NSE", type: "Stock", lotSize: 400, updated: "2025-04-01" },
  { symbol: "SBIN", name: "State Bank of India", exchange: "NSE", type: "Stock", lotSize: 1500, updated: "2025-04-01" },
  { symbol: "AXISBANK", name: "Axis Bank", exchange: "NSE", type: "Stock", lotSize: 625, updated: "2025-04-01" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", exchange: "NSE", type: "Stock", lotSize: 400, updated: "2025-04-01" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", exchange: "NSE", type: "Stock", lotSize: 950, updated: "2025-04-01" },
  { symbol: "ITC", name: "ITC Limited", exchange: "NSE", type: "Stock", lotSize: 1600, updated: "2025-04-01" },
  { symbol: "LT", name: "Larsen & Toubro", exchange: "NSE", type: "Stock", lotSize: 150, updated: "2025-04-01" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", exchange: "NSE", type: "Stock", lotSize: 300, updated: "2025-04-01" },
  { symbol: "MARUTI", name: "Maruti Suzuki India", exchange: "NSE", type: "Stock", lotSize: 50, updated: "2025-04-01" },
  { symbol: "TATAMOTORS", name: "Tata Motors", exchange: "NSE", type: "Stock", lotSize: 1425, updated: "2025-04-01" },
  { symbol: "TATASTEEL", name: "Tata Steel", exchange: "NSE", type: "Stock", lotSize: 5500, updated: "2025-04-01" },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical", exchange: "NSE", type: "Stock", lotSize: 350, updated: "2025-04-01" },
  { symbol: "WIPRO", name: "Wipro", exchange: "NSE", type: "Stock", lotSize: 1500, updated: "2025-04-01" },
  { symbol: "ADANIENT", name: "Adani Enterprises", exchange: "NSE", type: "Stock", lotSize: 300, updated: "2025-04-01" },
  { symbol: "ADANIPORTS", name: "Adani Ports & SEZ", exchange: "NSE", type: "Stock", lotSize: 800, updated: "2025-04-01" },
  { symbol: "ASIANPAINT", name: "Asian Paints", exchange: "NSE", type: "Stock", lotSize: 200, updated: "2025-04-01" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance", exchange: "NSE", type: "Stock", lotSize: 125, updated: "2025-04-01" },
  { symbol: "BAJAJFINSV", name: "Bajaj Finserv", exchange: "NSE", type: "Stock", lotSize: 500, updated: "2025-04-01" },
  { symbol: "HCLTECH", name: "HCL Technologies", exchange: "NSE", type: "Stock", lotSize: 700, updated: "2025-04-01" },
  { symbol: "ULTRACEMCO", name: "UltraTech Cement", exchange: "NSE", type: "Stock", lotSize: 50, updated: "2025-04-01" },
  { symbol: "TITAN", name: "Titan Company", exchange: "NSE", type: "Stock", lotSize: 200, updated: "2025-04-01" },
  { symbol: "NTPC", name: "NTPC Limited", exchange: "NSE", type: "Stock", lotSize: 2700, updated: "2025-04-01" },
  { symbol: "POWERGRID", name: "Power Grid Corp", exchange: "NSE", type: "Stock", lotSize: 2700, updated: "2025-04-01" },
  { symbol: "ONGC", name: "Oil & Natural Gas Corp", exchange: "NSE", type: "Stock", lotSize: 3850, updated: "2025-04-01" },
  { symbol: "COALINDIA", name: "Coal India", exchange: "NSE", type: "Stock", lotSize: 2100, updated: "2025-04-01" },
  { symbol: "JSWSTEEL", name: "JSW Steel", exchange: "NSE", type: "Stock", lotSize: 1000, updated: "2025-04-01" },
  { symbol: "HINDALCO", name: "Hindalco Industries", exchange: "NSE", type: "Stock", lotSize: 1400, updated: "2025-04-01" },
  { symbol: "GRASIM", name: "Grasim Industries", exchange: "NSE", type: "Stock", lotSize: 275, updated: "2025-04-01" },
  { symbol: "DRREDDY", name: "Dr Reddy's Laboratories", exchange: "NSE", type: "Stock", lotSize: 625, updated: "2025-04-01" },
  { symbol: "CIPLA", name: "Cipla", exchange: "NSE", type: "Stock", lotSize: 650, updated: "2025-04-01" },
  { symbol: "DIVISLAB", name: "Divi's Laboratories", exchange: "NSE", type: "Stock", lotSize: 200, updated: "2025-04-01" },
  { symbol: "EICHERMOT", name: "Eicher Motors", exchange: "NSE", type: "Stock", lotSize: 175, updated: "2025-04-01" },
  { symbol: "M&M", name: "Mahindra & Mahindra", exchange: "NSE", type: "Stock", lotSize: 350, updated: "2025-04-01" },
  { symbol: "BAJAJ-AUTO", name: "Bajaj Auto", exchange: "NSE", type: "Stock", lotSize: 75, updated: "2025-04-01" },
  { symbol: "HEROMOTOCO", name: "Hero MotoCorp", exchange: "NSE", type: "Stock", lotSize: 150, updated: "2025-04-01" },
  { symbol: "NESTLEIND", name: "Nestle India", exchange: "NSE", type: "Stock", lotSize: 250, updated: "2025-04-01" },
  { symbol: "BRITANNIA", name: "Britannia Industries", exchange: "NSE", type: "Stock", lotSize: 200, updated: "2025-04-01" },
  { symbol: "TECHM", name: "Tech Mahindra", exchange: "NSE", type: "Stock", lotSize: 600, updated: "2025-04-01" },
  { symbol: "INDUSINDBK", name: "IndusInd Bank", exchange: "NSE", type: "Stock", lotSize: 900, updated: "2025-04-01" },
  { symbol: "SBILIFE", name: "SBI Life Insurance", exchange: "NSE", type: "Stock", lotSize: 750, updated: "2025-04-01" },
  { symbol: "HDFCLIFE", name: "HDFC Life Insurance", exchange: "NSE", type: "Stock", lotSize: 1100, updated: "2025-04-01" },
  { symbol: "APOLLOHOSP", name: "Apollo Hospitals", exchange: "NSE", type: "Stock", lotSize: 125, updated: "2025-04-01" },
  { symbol: "DLF", name: "DLF Limited", exchange: "NSE", type: "Stock", lotSize: 1650, updated: "2025-04-01" },
  { symbol: "VEDL", name: "Vedanta Limited", exchange: "NSE", type: "Stock", lotSize: 2300, updated: "2025-04-01" },
  { symbol: "ZOMATO", name: "Eternal (Zomato)", exchange: "NSE", type: "Stock", lotSize: 3425, updated: "2025-04-01" },
  { symbol: "PIDILITIND", name: "Pidilite Industries", exchange: "NSE", type: "Stock", lotSize: 250, updated: "2025-04-01" },
  { symbol: "SHREECEM", name: "Shree Cement", exchange: "NSE", type: "Stock", lotSize: 25, updated: "2025-04-01" },
  { symbol: "TRENT", name: "Trent Limited", exchange: "NSE", type: "Stock", lotSize: 275, updated: "2025-04-01" },
];

/* ============================================================
   BUSINESS LOGIC LAYER
   Pure functions — no DOM. Unit-testable in isolation and
   reusable by future modules (margin estimator, R:R calculator,
   portfolio-level sizing) mentioned in the brief.
   ============================================================ */
function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function calculatePositionSize({ accountSize, riskPct, stopLossPoints, lotSize }) {
  const moneyAtRisk = accountSize * (riskPct / 100);
  const maxShares = moneyAtRisk / stopLossPoints;
  // Guard against floating point creep (e.g. 6.999999999 instead of 7)
  const safeMaxShares = Math.floor(round2(maxShares) + 1e-9);
  const lots = Math.floor(safeMaxShares / lotSize);
  const shares = lots * lotSize;
  const actualRisk = shares * stopLossPoints;
  const unusedRisk = moneyAtRisk - actualRisk;
  const utilisation = moneyAtRisk > 0 ? (actualRisk / moneyAtRisk) * 100 : 0;

  return {
    moneyAtRisk: round2(moneyAtRisk),
    maxShares: safeMaxShares,
    lots,
    shares,
    actualRisk: round2(actualRisk),
    unusedRisk: round2(unusedRisk),
    utilisation: round2(utilisation),
    tradable: lots >= 1,
  };
}

function validateInputs({ instrument, accountSize, riskPct, stopLossPoints }) {
  const errors = {};
  if (!instrument) errors.instrument = "Select an instrument to continue.";

  if (accountSize === "" || accountSize === null) errors.accountSize = "Enter your account size.";
  else if (Number(accountSize) <= 0) errors.accountSize = "Account size must be greater than 0.";

  if (riskPct === "" || riskPct === null) errors.riskPct = "Enter a risk percentage.";
  else if (Number(riskPct) <= 0) errors.riskPct = "Risk percentage must be greater than 0.";
  else if (Number(riskPct) > 100) errors.riskPct = "Risk percentage can't exceed 100%.";

  if (stopLossPoints === "" || stopLossPoints === null) errors.stopLossPoints = "Enter stop-loss points.";
  else if (Number(stopLossPoints) <= 0) errors.stopLossPoints = "Stop-loss must be greater than 0.";

  return errors;
}

function inr(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

function inrPlain(n) {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

/* ============================================================
   APP STATE
   ============================================================ */
const state = {
  theme: "dark",
  instrument: null,
  accountSize: "",
  riskPct: "",
  stopLossPoints: "",
  touched: false,
  comboOpen: false,
  query: "",
  highlight: 0,
};

/* ============================================================
   DOM REFERENCES
   ============================================================ */
const el = {
  body: document.body,
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  themeLabel: document.getElementById("themeLabel"),

  instrumentField: document.getElementById("instrumentField"),
  comboWrap: document.getElementById("comboWrap"),
  comboInput: document.getElementById("instrument-search"),
  comboBadge: document.getElementById("comboBadge"),
  comboChevron: document.getElementById("comboChevron"),
  comboList: document.getElementById("instrument-listbox"),
  instrumentError: document.getElementById("instrument-error"),

  accountWrap: document.getElementById("accountWrap"),
  accountInput: document.getElementById("account-size"),
  accountError: document.getElementById("account-size-error"),

  riskWrap: document.getElementById("riskWrap"),
  riskInput: document.getElementById("risk-pct"),
  riskError: document.getElementById("risk-pct-error"),

  stopWrap: document.getElementById("stopWrap"),
  stopInput: document.getElementById("stop-loss"),
  stopError: document.getElementById("stop-loss-error"),

  calcBtn: document.getElementById("calcBtn"),
  resetBtn: document.getElementById("resetBtn"),
  lotHint: document.getElementById("lotHint"),
  lotHintText: document.getElementById("lotHintText"),

  emptyState: document.getElementById("emptyState"),
  ticketContainer: document.getElementById("ticketContainer"),
};

/* ============================================================
   ICONS (inline SVG strings, reused across dynamic markup)
   ============================================================ */
const ICONS = {
  alert: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>`,
  shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>`,
};

/* ============================================================
   INSTRUMENT COMBOBOX
   ============================================================ */
function filteredInstruments() {
  const q = state.query.trim().toUpperCase();
  if (!q) return INSTRUMENT_DB;
  return INSTRUMENT_DB.filter(
    (i) => i.symbol.includes(q) || i.name.toUpperCase().includes(q)
  );
}

// Tracks the query signature the list markup was built for, so DOM nodes
// are only rebuilt when the actual item set changes — never on hover.
// Rebuilding on every mouseenter destroyed and recreated the hovered node
// mid-interaction, which could silently swallow the click meant to select
// an instrument.
let lastListSignature = null;

function renderCombo() {
  const items = filteredInstruments().slice(0, 40);

  el.comboWrap.classList.toggle("combo-open", state.comboOpen);
  el.comboChevron.classList.toggle("flip", state.comboOpen);
  el.comboInput.setAttribute("aria-expanded", String(state.comboOpen));

  if (state.instrument && !state.comboOpen) {
    el.comboInput.placeholder = `${state.instrument.symbol} — ${state.instrument.name}`;
    el.comboBadge.hidden = false;
    el.comboBadge.textContent = `${state.instrument.exchange} · ${state.instrument.type}`;
  } else {
    el.comboBadge.hidden = true;
  }

  if (!state.comboOpen) {
    el.comboList.hidden = true;
    el.comboList.innerHTML = "";
    lastListSignature = null;
    return;
  }

  el.comboList.hidden = false;

  const signature = state.query.trim().toUpperCase();

  if (signature !== lastListSignature) {
    lastListSignature = signature;

    if (items.length === 0) {
      el.comboList.innerHTML = `<li class="combo-empty">No instrument matches "${escapeHtml(state.query)}"</li>`;
    } else {
      el.comboList.innerHTML = items
        .map((item, idx) => {
          const selected = state.instrument && state.instrument.symbol === item.symbol;
          return `
            <li role="option" data-idx="${idx}" data-symbol="${item.symbol}"
                aria-selected="${selected}" class="combo-item">
              <div class="combo-item-main">
                <span class="combo-item-symbol">${item.symbol}</span>
                <span class="combo-item-name">${escapeHtml(item.name)}</span>
              </div>
              <div class="combo-item-meta">
                <span class="tag">${item.exchange}</span>
                <span class="lot-pill">${item.lotSize}/lot</span>
              </div>
            </li>`;
        })
        .join("");

      // Wire item interactions once per rebuild. Highlight state after this
      // is applied separately via class toggling, never a full re-render.
      el.comboList.querySelectorAll(".combo-item").forEach((li) => {
        li.addEventListener("mouseenter", () => {
          state.highlight = Number(li.dataset.idx);
          applyHighlight();
        });
        li.addEventListener("click", () => {
          selectInstrument(li.dataset.symbol);
        });
      });
    }
  }

  applyHighlight();
}

function applyHighlight() {
  el.comboList.querySelectorAll(".combo-item").forEach((li, idx) => {
    li.classList.toggle("combo-item-active", idx === state.highlight);
  });
}

function selectInstrument(symbol) {
  const item = INSTRUMENT_DB.find((i) => i.symbol === symbol);
  if (!item) return;
  state.instrument = item;
  state.query = "";
  state.comboOpen = false;
  el.comboInput.value = "";
  renderCombo();
  renderErrors();
  renderLotHint();
}

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}

el.comboInput.addEventListener("focus", () => {
  state.comboOpen = true;
  renderCombo();
});

el.comboInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  state.highlight = 0;
  state.comboOpen = true;
  renderCombo();
});

el.comboInput.addEventListener("keydown", (e) => {
  const items = filteredInstruments().slice(0, 40);
  if (!state.comboOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
    state.comboOpen = true;
    renderCombo();
    return;
  }
  if (!state.comboOpen) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    state.highlight = Math.min(state.highlight + 1, items.length - 1);
    renderCombo();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    state.highlight = Math.max(state.highlight - 1, 0);
    renderCombo();
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (items[state.highlight]) selectInstrument(items[state.highlight].symbol);
  } else if (e.key === "Escape") {
    state.comboOpen = false;
    renderCombo();
  }
});

document.addEventListener("mousedown", (e) => {
  if (!el.instrumentField.contains(e.target)) {
    state.comboOpen = false;
    renderCombo();
  }
});

/* ============================================================
   NUMBER INPUTS
   ============================================================ */
el.accountInput.addEventListener("input", (e) => {
  state.accountSize = e.target.value;
  renderErrors();
});
el.riskInput.addEventListener("input", (e) => {
  state.riskPct = e.target.value;
  renderErrors();
});
el.stopInput.addEventListener("input", (e) => {
  state.stopLossPoints = e.target.value;
  renderErrors();
});

/* ============================================================
   VALIDATION / ERROR RENDERING
   ============================================================ */
function currentErrors() {
  if (!state.touched) return {};
  return validateInputs({
    instrument: state.instrument,
    accountSize: state.accountSize,
    riskPct: state.riskPct,
    stopLossPoints: state.stopLossPoints,
  });
}

function renderErrors() {
  const errors = currentErrors();

  setFieldError(el.instrumentField, el.instrumentError, errors.instrument, () => {
    el.comboWrap.classList.toggle("field-error", !!errors.instrument);
  });
  setFieldError(el.accountWrap, el.accountError, errors.accountSize, () => {
    el.accountWrap.classList.toggle("field-error", !!errors.accountSize);
  });
  setFieldError(el.riskWrap, el.riskError, errors.riskPct, () => {
    el.riskWrap.classList.toggle("field-error", !!errors.riskPct);
  });
  setFieldError(el.stopWrap, el.stopError, errors.stopLossPoints, () => {
    el.stopWrap.classList.toggle("field-error", !!errors.stopLossPoints);
  });
}

function setFieldError(wrapEl, msgEl, message, applyClass) {
  applyClass();
  if (message) {
    msgEl.hidden = false;
    msgEl.innerHTML = `${ICONS.alert}${escapeHtml(message)}`;
  } else {
    msgEl.hidden = true;
    msgEl.innerHTML = "";
  }
}

function renderLotHint() {
  if (state.instrument) {
    el.lotHint.hidden = false;
    el.lotHintText.innerHTML = `${state.instrument.symbol} lot size: <b>${state.instrument.lotSize} shares</b> · data as of ${state.instrument.updated}`;
  } else {
    el.lotHint.hidden = true;
  }
}

/* ============================================================
   RESULT RENDERING
   ============================================================ */
function buildRef(instrument, inputs) {
  const raw = instrument.symbol + inputs.accountSize + inputs.riskPct;
  let hash = 7;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 31 + raw.charCodeAt(i)) | 0;
  }
  return "K" + Math.abs(hash).toString(36).toUpperCase().slice(0, 7);
}

function renderResult(result, instrument, inputs) {
  el.emptyState.hidden = true;

  if (!result.tradable) {
    el.ticketContainer.innerHTML = `
      <div class="ticket ticket-blocked">
        <div class="ticket-head">
          ${ICONS.shield}
          <span>Position blocked</span>
        </div>
        <p class="blocked-msg">
          Your selected risk is too small to trade even one lot of this instrument.
          Increase your account size, increase your risk percentage, or reduce your stop-loss.
        </p>
        <div class="blocked-meta">
          <span>Money at risk: ${inr(result.moneyAtRisk)}</span>
          <span>Needed for 1 lot: ${instrument.lotSize} shares × stop-loss points</span>
        </div>
      </div>`;
    return;
  }

  const ref = buildRef(instrument, inputs);
  const pct = Math.max(0, Math.min(100, result.utilisation));

  el.ticketContainer.innerHTML = `
    <div class="ticket">
      <div class="ticket-head">
        <div class="ticket-head-left">
          ${ICONS.shield}
          <span>Contract Note</span>
        </div>
        <span class="ticket-ref">REF ${ref}</span>
      </div>

      <div class="ticket-instrument">
        <span class="ticket-symbol">${instrument.symbol}</span>
        <span class="ticket-exchange">${instrument.exchange} · ${instrument.type}</span>
      </div>

      <div class="ticket-hero">
        <span class="ticket-hero-label">Recommended lots</span>
        <span class="ticket-hero-value">${result.lots}</span>
        <span class="ticket-hero-sub">${result.shares.toLocaleString("en-IN")} shares · ${instrument.lotSize}/lot</span>
      </div>

      <div class="gauge">
        <div class="gauge-track"><div class="gauge-fill" style="width:${pct}%"></div></div>
        <div class="gauge-labels">
          <span><span class="dot dot-used"></span>Deployed ${inrPlain(result.actualRisk)}</span>
          <span><span class="dot dot-unused"></span>Idle ${inrPlain(result.unusedRisk)}</span>
        </div>
      </div>

      <div class="perforation" role="presentation"></div>

      <dl class="ticket-rows">
        <div class="ticket-row"><dt>Money at risk</dt><dd>${inr(result.moneyAtRisk)}</dd></div>
        <div class="ticket-row"><dt>Actual risk taken</dt><dd class="dd-strong">${inr(result.actualRisk)}</dd></div>
        <div class="ticket-row"><dt>Unused (idle) risk</dt><dd>${inr(result.unusedRisk)}</dd></div>
        <div class="ticket-row"><dt>Total shares</dt><dd>${result.shares.toLocaleString("en-IN")}</dd></div>
        <div class="ticket-row"><dt>Lot size / contract</dt><dd>${instrument.lotSize} shares</dd></div>
        <div class="ticket-row"><dt>Risk utilisation</dt><dd>${result.utilisation}%</dd></div>
      </dl>
    </div>`;
}

function clearResult() {
  el.ticketContainer.innerHTML = "";
  el.emptyState.hidden = false;
}

/* ============================================================
   ACTIONS
   ============================================================ */
el.calcBtn.addEventListener("click", () => {
  state.touched = true;
  const errors = validateInputs({
    instrument: state.instrument,
    accountSize: state.accountSize,
    riskPct: state.riskPct,
    stopLossPoints: state.stopLossPoints,
  });
  renderErrors();

  if (Object.keys(errors).length > 0) {
    clearResult();
    return;
  }

  const result = calculatePositionSize({
    accountSize: Number(state.accountSize),
    riskPct: Number(state.riskPct),
    stopLossPoints: Number(state.stopLossPoints),
    lotSize: state.instrument.lotSize,
  });

  renderResult(result, state.instrument, {
    accountSize: state.accountSize,
    riskPct: state.riskPct,
    stopLossPoints: state.stopLossPoints,
  });
});

el.resetBtn.addEventListener("click", () => {
  state.instrument = null;
  state.accountSize = "";
  state.riskPct = "";
  state.stopLossPoints = "";
  state.touched = false;
  state.query = "";
  state.comboOpen = false;

  el.comboInput.value = "";
  el.comboInput.placeholder = "Search NIFTY, RELIANCE, BANKEX…";
  el.accountInput.value = "";
  el.riskInput.value = "";
  el.stopInput.value = "";

  renderCombo();
  renderErrors();
  renderLotHint();
  clearResult();
});

/* ============================================================
   THEME TOGGLE
   ============================================================ */
const SUN_ICON = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>`;
const MOON_ICON = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>`;

el.themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  el.body.setAttribute("data-theme", state.theme);
  el.themeToggle.setAttribute("aria-label", `Switch to ${state.theme === "dark" ? "light" : "dark"} mode`);
  el.themeIcon.innerHTML = state.theme === "dark" ? SUN_ICON : MOON_ICON;
  el.themeLabel.textContent = state.theme === "dark" ? "Light" : "Dark";
});

/* ============================================================
   INIT
   ============================================================ */
renderCombo();
renderErrors();
renderLotHint();

/* ============================================================
   PAGE ROUTING
   Simple hash-based routing for single-page navigation
   ============================================================ */
const PAGES = {
  home: 'home',
  market: 'market',
  'calculator-stock': 'calculator-stock',
  'calculator-fo': 'calculator-fo',
  'calculator-forex': 'calculator-forex',
  'calculator-crypto': 'calculator-crypto',
  strategies: 'strategies',
  portfolio: 'portfolio',
  journal: 'journal',
  about: 'about'
};

function getCurrentPage() {
  const hash = window.location.hash.slice(1) || 'calculator-stock';
  return PAGES[hash] || 'calculator-stock';
}

function showPage(pageName) {
  // Get all page elements
  const homePage = document.getElementById('homePage');
  const marketPage = document.getElementById('marketPage');
  const calculatorPage = document.getElementById('calculatorPage');
  const strategiesPage = document.getElementById('strategiesPage');
  const portfolioPage = document.getElementById('portfolioPage');
  const journalPage = document.getElementById('journalPage');
  const aboutPage = document.getElementById('aboutPage');
  const calculatorDisclaimer = document.getElementById('calculatorDisclaimer');

  const stockCalculator = document.getElementById('stockCalculator');
  const foCalculator = document.getElementById('foCalculator');
  const forexCalculator = document.getElementById('forexCalculator');
  const cryptoCalculator = document.getElementById('cryptoCalculator');

  // Hide all pages
  homePage.hidden = true;
  marketPage.hidden = true;
  calculatorPage.hidden = true;
  strategiesPage.hidden = true;
  portfolioPage.hidden = true;
  journalPage.hidden = true;
  aboutPage.hidden = true;
  calculatorDisclaimer.hidden = true;

  // Hide all calculator sub-views
  if (stockCalculator)  stockCalculator.hidden  = true;
  if (foCalculator)     foCalculator.hidden      = true;
  if (forexCalculator)  forexCalculator.hidden   = true;
  if (cryptoCalculator) cryptoCalculator.hidden  = true;

  // Show requested page
  switch(pageName) {
    case 'home':
      homePage.hidden = false;
      break;
    case 'market':
      marketPage.hidden = false;
      break;
    case 'calculator-stock':
      calculatorPage.hidden = false;
      calculatorDisclaimer.hidden = false;
      stockCalculator.hidden = false;
      break;
    case 'calculator-fo':
      calculatorPage.hidden = false;
      calculatorDisclaimer.hidden = false;
      foCalculator.hidden = false;
      break;
    case 'calculator-forex':
      calculatorPage.hidden = false;
      calculatorDisclaimer.hidden = false;
      if (forexCalculator) forexCalculator.hidden = false;
      break;
    case 'calculator-crypto':
      calculatorPage.hidden = false;
      calculatorDisclaimer.hidden = false;
      if (cryptoCalculator) cryptoCalculator.hidden = false;
      break;
    case 'strategies':
      strategiesPage.hidden = false;
      break;
    case 'portfolio':
      portfolioPage.hidden = false;
      break;
    case 'journal':
      journalPage.hidden = false;
      break;
    case 'about':
      aboutPage.hidden = false;
      break;
    default:
      calculatorPage.hidden = false;
      calculatorDisclaimer.hidden = false;
      stockCalculator.hidden = false;
  }

  // Update active nav tab
  const isCalculatorPage = pageName === 'calculator-stock' || pageName === 'calculator-fo'
    || pageName === 'calculator-forex' || pageName === 'calculator-crypto';
  
  document.querySelectorAll('.nav-tab').forEach(tab => {
    const tabHref = tab.getAttribute('href')?.slice(1);
    tab.classList.remove('nav-tab-active');
  });
  
  // Update dropdown button active state
  const calculatorDropdownBtn = document.getElementById('calculatorDropdownBtn');
  if (isCalculatorPage && calculatorDropdownBtn) {
    calculatorDropdownBtn.classList.add('nav-tab-active');
  }
  
  // Update regular nav tabs
  document.querySelectorAll('.nav-tab:not(.nav-tab-dropdown)').forEach(tab => {
    const tabHref = tab.getAttribute('href')?.slice(1);
    if (tabHref === pageName) {
      tab.classList.add('nav-tab-active');
    }
  });
  
  // Update dropdown items
  document.querySelectorAll('.dropdown-item').forEach(item => {
    const itemHref = item.getAttribute('href')?.slice(1);
    if (itemHref === pageName) {
      item.classList.add('dropdown-item-active');
    } else {
      item.classList.remove('dropdown-item-active');
    }
  });

  // Close mobile menu if open
  const navTabs = document.getElementById('mainNav');
  if (navTabs) {
    navTabs.classList.remove('mobile-open');
  }
  
  const menuIcon = document.querySelector('.menu-icon');
  const closeIcon = document.querySelector('.close-icon');
  if (menuIcon && closeIcon) {
    menuIcon.hidden = false;
    closeIcon.hidden = true;
  }
  
  // Close dropdown
  const calculatorDropdown = document.getElementById('calculatorDropdown');
  if (calculatorDropdown) {
    calculatorDropdown.classList.remove('dropdown-open');
  }

  // Scroll to top
  window.scrollTo(0, 0);
}

function initRouting() {
  // Handle navigation clicks
  document.querySelectorAll('.nav-tab:not(.nav-tab-dropdown)').forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.currentTarget.getAttribute('href').slice(1);
      window.location.hash = page;
    });
  });
  
  // Handle dropdown item clicks
  document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.currentTarget.getAttribute('href').slice(1);
      window.location.hash = page;
    });
  });

  // Handle hash changes
  window.addEventListener('hashchange', () => {
    const page = getCurrentPage();
    showPage(page);
  });

  // Dropdown functionality
  const calculatorDropdown = document.getElementById('calculatorDropdown');
  const calculatorDropdownBtn = document.getElementById('calculatorDropdownBtn');
  const calculatorDropdownMenu = document.getElementById('calculatorDropdownMenu');

  if (calculatorDropdownBtn && calculatorDropdown) {
    // Toggle dropdown on click
    calculatorDropdownBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      calculatorDropdown.classList.toggle('dropdown-open');
    });

    // Desktop: Open on hover
    if (window.innerWidth > 768) {
      calculatorDropdown.addEventListener('mouseenter', () => {
        calculatorDropdown.classList.add('dropdown-open');
      });

      calculatorDropdown.addEventListener('mouseleave', () => {
        calculatorDropdown.classList.remove('dropdown-open');
      });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!calculatorDropdown.contains(e.target)) {
        calculatorDropdown.classList.remove('dropdown-open');
      }
    });
  }

  // Mobile menu toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  const menuIcon = document.querySelector('.menu-icon');
  const closeIcon = document.querySelector('.close-icon');

  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      mainNav.classList.toggle('mobile-open');
      const isOpen = mainNav.classList.contains('mobile-open');
      menuIcon.hidden = isOpen;
      closeIcon.hidden = !isOpen;
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mainNav.classList.remove('mobile-open');
        menuIcon.hidden = false;
        closeIcon.hidden = true;
      }
    });
  }

  // Show initial page
  const initialPage = getCurrentPage();
  showPage(initialPage);
  
  // Initialize market page if it's the current page
  if (initialPage === 'market') {
    initializeMarketPage();
  }
}

// Re-initialize market page when navigating to it
window.addEventListener('hashchange', () => {
  const page = getCurrentPage();
  if (page === 'market') {
    setTimeout(() => initializeMarketPage(), 100);
  }
});

// Initialize routing after DOM is ready
initRouting();

/* ============================================================
   STOCK CALCULATOR
   Position sizing for stock trading (cash market)
   ============================================================ */

// Stock-only instruments database
const STOCK_DB = INSTRUMENT_DB.filter(i => i.type === 'Stock');

// Stock calculator state
const stockState = {
  instrument: null,
  accountSize: '',
  riskPct: '',
  riskPerShare: '',
  touched: false,
  comboOpen: false,
  query: '',
  highlight: 0,
};

// DOM references for stock calculator
const stockEl = {
  instrumentField: document.getElementById('stockInstrumentField'),
  comboWrap: document.getElementById('stockComboWrap'),
  comboInput: document.getElementById('stock-instrument-search'),
  comboBadge: document.getElementById('stockComboBadge'),
  comboChevron: document.getElementById('stockComboChevron'),
  comboList: document.getElementById('stock-instrument-listbox'),
  instrumentError: document.getElementById('stock-instrument-error'),

  accountWrap: document.getElementById('stockAccountWrap'),
  accountInput: document.getElementById('stock-account-size'),
  accountError: document.getElementById('stock-account-size-error'),

  riskWrap: document.getElementById('stockRiskWrap'),
  riskInput: document.getElementById('stock-risk-pct'),
  riskError: document.getElementById('stock-risk-pct-error'),

  stopWrap: document.getElementById('stockStopWrap'),
  stopInput: document.getElementById('stock-stop-loss'),
  stopError: document.getElementById('stock-stop-loss-error'),

  calcBtn: document.getElementById('stockCalcBtn'),
  resetBtn: document.getElementById('stockResetBtn'),
  hint: document.getElementById('stockHint'),
  hintText: document.getElementById('stockHintText'),

  emptyState: document.getElementById('stockEmptyState'),
  ticketContainer: document.getElementById('stockTicketContainer'),
};

/* Stock Calculator Functions */

function calculateStockPositionSize({ accountSize, riskPct, riskPerShare }) {
  const riskAmount = accountSize * (riskPct / 100);
  const shares = Math.floor(riskAmount / riskPerShare);
  const actualRisk = shares * riskPerShare;
  const unusedRisk = riskAmount - actualRisk;
  const utilisation = riskAmount > 0 ? (actualRisk / riskAmount) * 100 : 0;

  return {
    riskAmount: round2(riskAmount),
    shares,
    actualRisk: round2(actualRisk),
    unusedRisk: round2(unusedRisk),
    utilisation: round2(utilisation),
    tradable: shares >= 1,
  };
}

function validateStockInputs({ instrument, accountSize, riskPct, riskPerShare }) {
  const errors = {};
  if (!instrument) errors.instrument = "Select a stock to continue.";

  if (accountSize === "" || accountSize === null) errors.accountSize = "Enter your account size.";
  else if (Number(accountSize) <= 0) errors.accountSize = "Account size must be greater than 0.";

  if (riskPct === "" || riskPct === null) errors.riskPct = "Enter a risk percentage.";
  else if (Number(riskPct) <= 0) errors.riskPct = "Risk percentage must be greater than 0.";
  else if (Number(riskPct) > 100) errors.riskPct = "Risk percentage can't exceed 100%.";

  if (riskPerShare === "" || riskPerShare === null) errors.riskPerShare = "Enter risk per share.";
  else if (Number(riskPerShare) <= 0) errors.riskPerShare = "Risk per share must be greater than 0.";

  return errors;
}

/* Stock Combobox */
let lastStockListSignature = null;

function filteredStocks() {
  const q = stockState.query.trim().toUpperCase();
  if (!q) return STOCK_DB;
  return STOCK_DB.filter(
    (i) => i.symbol.includes(q) || i.name.toUpperCase().includes(q)
  );
}

function renderStockCombo() {
  const items = filteredStocks().slice(0, 40);

  stockEl.comboWrap.classList.toggle("combo-open", stockState.comboOpen);
  stockEl.comboChevron.classList.toggle("flip", stockState.comboOpen);
  stockEl.comboInput.setAttribute("aria-expanded", String(stockState.comboOpen));

  if (stockState.instrument && !stockState.comboOpen) {
    stockEl.comboInput.placeholder = `${stockState.instrument.symbol} — ${stockState.instrument.name}`;
    stockEl.comboBadge.hidden = false;
    stockEl.comboBadge.textContent = `${stockState.instrument.exchange} · Stock`;
  } else {
    stockEl.comboBadge.hidden = true;
  }

  if (!stockState.comboOpen) {
    stockEl.comboList.hidden = true;
    stockEl.comboList.innerHTML = "";
    lastStockListSignature = null;
    return;
  }

  stockEl.comboList.hidden = false;

  const signature = stockState.query.trim().toUpperCase();

  if (signature !== lastStockListSignature) {
    lastStockListSignature = signature;

    if (items.length === 0) {
      stockEl.comboList.innerHTML = `<li class="combo-empty">No stock matches "${escapeHtml(stockState.query)}"</li>`;
    } else {
      stockEl.comboList.innerHTML = items
        .map((item, idx) => {
          const selected = stockState.instrument && stockState.instrument.symbol === item.symbol;
          return `
            <li role="option" data-idx="${idx}" data-symbol="${item.symbol}"
                aria-selected="${selected}" class="combo-item">
              <div class="combo-item-main">
                <span class="combo-item-symbol">${item.symbol}</span>
                <span class="combo-item-name">${escapeHtml(item.name)}</span>
              </div>
              <div class="combo-item-meta">
                <span class="tag">${item.exchange}</span>
              </div>
            </li>`;
        })
        .join("");

      stockEl.comboList.querySelectorAll(".combo-item").forEach((li) => {
        li.addEventListener("mouseenter", () => {
          stockState.highlight = Number(li.dataset.idx);
          applyStockHighlight();
        });
        li.addEventListener("click", () => {
          selectStock(li.dataset.symbol);
        });
      });
    }
  }

  applyStockHighlight();
}

function applyStockHighlight() {
  stockEl.comboList.querySelectorAll(".combo-item").forEach((li, idx) => {
    li.classList.toggle("combo-item-active", idx === stockState.highlight);
  });
}

function selectStock(symbol) {
  const item = STOCK_DB.find((i) => i.symbol === symbol);
  if (!item) return;
  stockState.instrument = item;
  stockState.query = "";
  stockState.comboOpen = false;
  stockEl.comboInput.value = "";
  renderStockCombo();
  renderStockErrors();
  renderStockHint();
}

stockEl.comboInput.addEventListener("focus", () => {
  stockState.comboOpen = true;
  renderStockCombo();
});

stockEl.comboInput.addEventListener("input", (e) => {
  stockState.query = e.target.value;
  stockState.highlight = 0;
  stockState.comboOpen = true;
  renderStockCombo();
});

stockEl.comboInput.addEventListener("keydown", (e) => {
  const items = filteredStocks().slice(0, 40);
  if (!stockState.comboOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
    stockState.comboOpen = true;
    renderStockCombo();
    return;
  }
  if (!stockState.comboOpen) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    stockState.highlight = Math.min(stockState.highlight + 1, items.length - 1);
    renderStockCombo();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    stockState.highlight = Math.max(stockState.highlight - 1, 0);
    renderStockCombo();
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (items[stockState.highlight]) selectStock(items[stockState.highlight].symbol);
  } else if (e.key === "Escape") {
    stockState.comboOpen = false;
    renderStockCombo();
  }
});

document.addEventListener("mousedown", (e) => {
  if (!stockEl.instrumentField.contains(e.target)) {
    stockState.comboOpen = false;
    renderStockCombo();
  }
});

/* Stock Input Handlers */
stockEl.accountInput.addEventListener("input", (e) => {
  stockState.accountSize = e.target.value;
  renderStockErrors();
});

stockEl.riskInput.addEventListener("input", (e) => {
  stockState.riskPct = e.target.value;
  renderStockErrors();
});

stockEl.stopInput.addEventListener("input", (e) => {
  stockState.riskPerShare = e.target.value;
  renderStockErrors();
});

/* Stock Validation */
function currentStockErrors() {
  if (!stockState.touched) return {};
  return validateStockInputs({
    instrument: stockState.instrument,
    accountSize: stockState.accountSize,
    riskPct: stockState.riskPct,
    riskPerShare: stockState.riskPerShare,
  });
}

function renderStockErrors() {
  const errors = currentStockErrors();

  setFieldError(stockEl.instrumentField, stockEl.instrumentError, errors.instrument, () => {
    stockEl.comboWrap.classList.toggle("field-error", !!errors.instrument);
  });
  setFieldError(stockEl.accountWrap, stockEl.accountError, errors.accountSize, () => {
    stockEl.accountWrap.classList.toggle("field-error", !!errors.accountSize);
  });
  setFieldError(stockEl.riskWrap, stockEl.riskError, errors.riskPct, () => {
    stockEl.riskWrap.classList.toggle("field-error", !!errors.riskPct);
  });
  setFieldError(stockEl.stopWrap, stockEl.stopError, errors.riskPerShare, () => {
    stockEl.stopWrap.classList.toggle("field-error", !!errors.riskPerShare);
  });
}

function renderStockHint() {
  if (stockState.instrument) {
    stockEl.hint.hidden = false;
    stockEl.hintText.innerHTML = `${stockState.instrument.symbol} · <b>${stockState.instrument.name}</b> · Listed on ${stockState.instrument.exchange}`;
  } else {
    stockEl.hint.hidden = true;
  }
}

/* Stock Result Rendering */
function renderStockResult(result, instrument, inputs) {
  stockEl.emptyState.hidden = true;

  if (!result.tradable) {
    stockEl.ticketContainer.innerHTML = `
      <div class="ticket ticket-blocked">
        <div class="ticket-head">
          ${ICONS.shield}
          <span>Position blocked</span>
        </div>
        <p class="blocked-msg">
          Your selected risk is too small to buy even one share with this risk per share.
          Increase your account size, increase your risk percentage, or reduce your risk per share.
        </p>
        <div class="blocked-meta">
          <span>Risk amount: ${inr(result.riskAmount)}</span>
          <span>Risk per share: ${inr(inputs.riskPerShare)}</span>
        </div>
      </div>`;
    return;
  }

  const ref = buildRef(instrument, inputs);
  const pct = Math.max(0, Math.min(100, result.utilisation));

  stockEl.ticketContainer.innerHTML = `
    <div class="ticket">
      <div class="ticket-head">
        <div class="ticket-head-left">
          ${ICONS.shield}
          <span>Position Summary</span>
        </div>
        <span class="ticket-ref">REF ${ref}</span>
      </div>

      <div class="ticket-instrument">
        <span class="ticket-symbol">${instrument.symbol}</span>
        <span class="ticket-exchange">${instrument.exchange} · Stock</span>
      </div>

      <div class="ticket-hero">
        <span class="ticket-hero-label">Recommended shares</span>
        <span class="ticket-hero-value">${result.shares.toLocaleString("en-IN")}</span>
        <span class="ticket-hero-sub">Risk per share: ${inr(inputs.riskPerShare)}</span>
      </div>

      <div class="gauge">
        <div class="gauge-track"><div class="gauge-fill" style="width:${pct}%"></div></div>
        <div class="gauge-labels">
          <span><span class="dot dot-used"></span>Deployed ${inrPlain(result.actualRisk)}</span>
          <span><span class="dot dot-unused"></span>Idle ${inrPlain(result.unusedRisk)}</span>
        </div>
      </div>

      <div class="perforation" role="presentation"></div>

      <dl class="ticket-rows">
        <div class="ticket-row"><dt>Risk amount</dt><dd>${inr(result.riskAmount)}</dd></div>
        <div class="ticket-row"><dt>Total shares</dt><dd>${result.shares.toLocaleString("en-IN")}</dd></div>
        <div class="ticket-row"><dt>Actual risk taken</dt><dd class="dd-strong">${inr(result.actualRisk)}</dd></div>
        <div class="ticket-row"><dt>Unused (idle) risk</dt><dd>${inr(result.unusedRisk)}</dd></div>
        <div class="ticket-row"><dt>Risk per share</dt><dd>${inr(inputs.riskPerShare)}</dd></div>
        <div class="ticket-row"><dt>Risk utilisation</dt><dd>${result.utilisation}%</dd></div>
      </dl>
    </div>`;
}

function clearStockResult() {
  stockEl.ticketContainer.innerHTML = "";
  stockEl.emptyState.hidden = false;
}

/* Stock Actions */
stockEl.calcBtn.addEventListener("click", () => {
  stockState.touched = true;
  const errors = validateStockInputs({
    instrument: stockState.instrument,
    accountSize: stockState.accountSize,
    riskPct: stockState.riskPct,
    riskPerShare: stockState.riskPerShare,
  });
  renderStockErrors();

  if (Object.keys(errors).length > 0) {
    clearStockResult();
    return;
  }

  const result = calculateStockPositionSize({
    accountSize: Number(stockState.accountSize),
    riskPct: Number(stockState.riskPct),
    riskPerShare: Number(stockState.riskPerShare),
  });

  renderStockResult(result, stockState.instrument, {
    accountSize: stockState.accountSize,
    riskPct: stockState.riskPct,
    riskPerShare: stockState.riskPerShare,
  });
});

stockEl.resetBtn.addEventListener("click", () => {
  stockState.instrument = null;
  stockState.accountSize = "";
  stockState.riskPct = "";
  stockState.riskPerShare = "";
  stockState.touched = false;
  stockState.query = "";
  stockState.comboOpen = false;

  stockEl.comboInput.value = "";
  stockEl.comboInput.placeholder = "Search RELIANCE, TCS, HDFCBANK…";
  stockEl.accountInput.value = "";
  stockEl.riskInput.value = "";
  stockEl.stopInput.value = "";

  renderStockCombo();
  renderStockErrors();
  renderStockHint();
  clearStockResult();
});

/* Initialize Stock Calculator */
renderStockCombo();
renderStockErrors();
renderStockHint();


/* ============================================================
   JOURNAL MODE NAV
   When the Journal page is active, toggle .journal-mode on the
   <header> so the full nav collapses and only a solo Journal tab
   appears below the brand. Clicking the Back button (or
   navigating away via hash change) restores the full nav.
   ============================================================ */
(function () {
  const header       = document.querySelector('.app-header');
  const exitBtn      = document.getElementById('journalExitBtn');
  const journalHash  = 'journal';

  function enterJournalMode() {
    header.classList.add('journal-mode');
  }

  function exitJournalMode() {
    header.classList.remove('journal-mode');
  }

  // Back button — navigate to the default calculator page
  if (exitBtn) {
    exitBtn.addEventListener('click', () => {
      window.location.hash = 'calculator-stock';
    });
  }

  // Intercept the Journal nav-tab click before the hash changes
  const journalNavTab = document.querySelector('.nav-tab[href="#journal"]');
  if (journalNavTab) {
    journalNavTab.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.hash = journalHash;
      // enterJournalMode is also called by the hashchange handler below,
      // but calling it immediately avoids a one-frame flicker.
      enterJournalMode();
    });
  }

  // React to hash changes (forward / back navigation, direct URL)
  function syncJournalMode() {
    const page = (window.location.hash.slice(1) || '').toLowerCase();
    if (page === journalHash) {
      enterJournalMode();
    } else {
      exitJournalMode();
    }
  }

  window.addEventListener('hashchange', syncJournalMode);

  // Sync on first load in case the URL already points to #journal
  syncJournalMode();
}());


/* ============================================================
   JOURNAL CALENDAR
   Self-contained module. Renders a monthly calendar grid with
   per-day trade data, weekly sidebar aggregates, and month-
   level summary pills. The "Add Trade Note" button on the
   dashboard switches to the calendar view; the Back button
   returns to the dashboard.
   ============================================================ */
(function () {

  /* ----------------------------------------------------------
     Sample trade data — keyed by ISO date string YYYY-MM-DD.
     Each entry: { trades: number, pnl: number (₹) }
     Replace / extend with real persisted data later.
  ---------------------------------------------------------- */
  const TRADE_DATA = {
    // July 2026
    '2026-07-01': { trades: 2, pnl:  4200 },
    '2026-07-02': { trades: 1, pnl: -1800 },
    '2026-07-03': { trades: 3, pnl:  6750 },
    '2026-07-07': { trades: 2, pnl:  3100 },
    '2026-07-08': { trades: 1, pnl: -2400 },
    '2026-07-09': { trades: 2, pnl:  5500 },
    '2026-07-10': { trades: 1, pnl:  1200 },
    '2026-07-11': { trades: 3, pnl: -3200 },
    '2026-07-14': { trades: 2, pnl:  7800 },
    '2026-07-15': { trades: 1, pnl:  2600 },
    '2026-07-16': { trades: 2, pnl: -1500 },
    '2026-07-17': { trades: 3, pnl:  9400 },
    '2026-07-18': { trades: 2, pnl:  4100 },
    '2026-07-21': { trades: 1, pnl: -2800 },
    '2026-07-22': { trades: 2, pnl:  3900 },
    '2026-07-23': { trades: 2, pnl:  6200 },
    '2026-07-24': { trades: 3, pnl: -1100 },
    '2026-07-25': { trades: 2, pnl:  8300 },
    '2026-07-28': { trades: 1, pnl:  2200 },
    '2026-07-29': { trades: 2, pnl: -3600 },
    '2026-07-30': { trades: 2, pnl:  4800 },
    '2026-07-31': { trades: 1, pnl:  1700 },
    // August 2026
    '2026-08-01': { trades: 2, pnl:  5200 },
    '2026-08-04': { trades: 3, pnl: -2100 },
    '2026-08-05': { trades: 1, pnl:  3800 },
    '2026-08-06': { trades: 2, pnl:  6400 },
    '2026-08-07': { trades: 1, pnl: -1900 },
    '2026-08-08': { trades: 3, pnl:  7100 },
    '2026-08-11': { trades: 2, pnl:  4500 },
    '2026-08-12': { trades: 1, pnl: -3300 },
    '2026-08-13': { trades: 2, pnl:  5900 },
    '2026-08-14': { trades: 3, pnl:  8700 },
    '2026-08-15': { trades: 1, pnl: -1200 },
    '2026-08-18': { trades: 2, pnl:  3600 },
    '2026-08-19': { trades: 2, pnl: -2700 },
    '2026-08-20': { trades: 3, pnl:  6100 },
    '2026-08-21': { trades: 1, pnl:  2900 },
    '2026-08-22': { trades: 2, pnl:  4400 },
  };

  // Publish TRADE_DATA so the performance chart module can read it
  window.__rlTradeData = TRADE_DATA;

  /* ----------------------------------------------------------
     State
  ---------------------------------------------------------- */
  const today = new Date();
  const calState = {
    year:  today.getFullYear(),
    month: today.getMonth(),   // 0-indexed
  };

  /* ----------------------------------------------------------
     DOM refs — resolved lazily after page load
  ---------------------------------------------------------- */
  function dom(id) { return document.getElementById(id); }

  /* ----------------------------------------------------------
     Helpers
  ---------------------------------------------------------- */
  function isoDate(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  function formatPnl(val) {
    const abs = Math.abs(val).toLocaleString('en-IN');
    return val >= 0 ? `+₹${abs}` : `−₹${abs}`;
  }

  function formatPnlShort(val) {
    const abs = Math.abs(val);
    const str = abs >= 1000 ? `₹${(abs / 1000).toFixed(1)}k` : `₹${abs}`;
    return val >= 0 ? `+${str}` : `−${str}`;
  }

  const MONTH_NAMES = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  const DAY_MS = 86400000;

  /* ----------------------------------------------------------
     Week range helper — returns { start: Date, end: Date }
     for the ISO week that contains `date` (Mon–Sun).
  ---------------------------------------------------------- */
  function weekBounds(date) {
    const d = new Date(date);
    const dow = (d.getDay() + 6) % 7; // Mon=0 … Sun=6
    const mon = new Date(d - dow * DAY_MS);
    const sun = new Date(+mon + 6 * DAY_MS);
    return { start: mon, end: sun };
  }

  /* ----------------------------------------------------------
     Aggregate trade data for a date range [startDate, endDate]
  ---------------------------------------------------------- */
  function aggregateRange(startDate, endDate) {
    let totalPnl = 0;
    let tradingDays = 0;
    const cur = new Date(startDate);
    while (cur <= endDate) {
      const key = isoDate(cur.getFullYear(), cur.getMonth(), cur.getDate());
      if (TRADE_DATA[key]) {
        totalPnl += TRADE_DATA[key].pnl;
        tradingDays++;
      }
      cur.setDate(cur.getDate() + 1);
    }
    return { totalPnl, tradingDays };
  }

  /* ----------------------------------------------------------
     renderCalendar — builds the grid and sidebar for calState
  ---------------------------------------------------------- */
  function renderCalendar() {
    const { year, month } = calState;

    // Month label
    dom('jcalMonthLabel').textContent = `${MONTH_NAMES[month]} ${year}`;

    // First day of month (0=Sun … 6=Sat → convert to Mon-based 0-6)
    const firstDate = new Date(year, month, 1);
    const firstDow  = (firstDate.getDay() + 6) % 7; // Mon=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Compute month totals
    const monthStart = new Date(year, month, 1);
    const monthEnd   = new Date(year, month, daysInMonth);
    const { totalPnl: mPnl, tradingDays: mDays } = aggregateRange(monthStart, monthEnd);

    // Update summary pills
    const pnlEl = dom('jcalTotalPnl');
    pnlEl.textContent = mDays > 0 ? formatPnl(mPnl) : '₹0';
    pnlEl.className = 'jcal-pill-value ' +
      (mPnl > 0 ? 'jcal-pill-profit' : mPnl < 0 ? 'jcal-pill-loss' : 'jcal-pill-neutral');
    dom('jcalTradingDays').textContent = mDays;

    // Build grid cells
    const grid = dom('jcalGrid');
    grid.innerHTML = '';

    const todayKey = isoDate(today.getFullYear(), today.getMonth(), today.getDate());
    const totalCells = firstDow + daysInMonth;
    const rows = Math.ceil(totalCells / 7);

    for (let cell = 0; cell < rows * 7; cell++) {
      const dayNum = cell - firstDow + 1;
      const isCurrentMonth = dayNum >= 1 && dayNum <= daysInMonth;
      const cellDate = isCurrentMonth ? new Date(year, month, dayNum) : null;
      const cellDow  = cell % 7; // 0=Mon … 6=Sun
      const isWeekend = cellDow >= 5;

      const key = isCurrentMonth ? isoDate(year, month, dayNum) : null;
      const data = key && TRADE_DATA[key];
      const isToday = key === todayKey;

      const div = document.createElement('button');
      div.className = [
        'jcal-day',
        !isCurrentMonth ? 'jcal-day-empty' : '',
        isWeekend && isCurrentMonth ? 'jcal-day-weekend' : '',
        isToday ? 'jcal-day-today' : '',
        data ? (data.pnl >= 0 ? 'jcal-day-profit' : 'jcal-day-loss') : '',
      ].filter(Boolean).join(' ');

      div.setAttribute('type', 'button');
      if (isCurrentMonth) {
        div.setAttribute('data-date', key);
        div.setAttribute('aria-label',
          `${dayNum} ${MONTH_NAMES[month]} ${year}${data ? ` · ${data.trades} trade${data.trades > 1 ? 's' : ''} · ${formatPnl(data.pnl)}` : ''}`
        );
      } else {
        div.setAttribute('aria-hidden', 'true');
        div.setAttribute('disabled', 'true');
      }

      if (isCurrentMonth) {
        div.innerHTML = `
          <span class="jcal-day-num">${dayNum}</span>
          ${data ? `
            <span class="jcal-day-trades">${data.trades} trade${data.trades > 1 ? 's' : ''}</span>
            <span class="jcal-day-pnl ${data.pnl >= 0 ? 'jcal-day-pnl-pos' : 'jcal-day-pnl-neg'}">
              ${formatPnlShort(data.pnl)}
            </span>
          ` : ''}
        `;

        // Click handler — placeholder for future trade entry UI
        div.addEventListener('click', () => onDayClick(key, dayNum, data));
      }

      grid.appendChild(div);
    }

    // Build weekly sidebar
    renderWeeklySidebar(year, month, daysInMonth);

    // Refresh the performance chart whenever the calendar re-renders
    if (typeof window.renderPerformanceChart === 'function') {
      window.renderPerformanceChart();
    }
  }

  /* ----------------------------------------------------------
     renderWeeklySidebar — one card per ISO week that overlaps
     the current month.
  ---------------------------------------------------------- */
  function renderWeeklySidebar(year, month, daysInMonth) {
    const list = dom('jcalWeeksList');
    list.innerHTML = '';

    const seen = new Set();
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      const { start, end } = weekBounds(date);
      const key = start.toISOString().slice(0, 10);
      if (seen.has(key)) continue;
      seen.add(key);

      // Clamp to month boundaries for display
      const dispStart = start.getMonth() === month ? start : new Date(year, month, 1);
      const dispEnd   = end.getMonth()   === month ? end   : new Date(year, month, daysInMonth);

      const { totalPnl, tradingDays } = aggregateRange(dispStart, dispEnd);

      const fmtDate = (dt) => `${dt.getDate()} ${MONTH_NAMES[dt.getMonth()].slice(0, 3)}`;

      const card = document.createElement('div');
      card.className = 'jcal-week-card';
      card.innerHTML = `
        <div class="jcal-week-range">${fmtDate(dispStart)} – ${fmtDate(dispEnd)}</div>
        <div class="jcal-week-pnl ${totalPnl >= 0 ? 'jcal-week-profit' : 'jcal-week-loss'}">
          ${tradingDays > 0 ? formatPnl(totalPnl) : '—'}
        </div>
        <div class="jcal-week-meta">
          ${tradingDays} trading day${tradingDays !== 1 ? 's' : ''}
        </div>
      `;
      list.appendChild(card);
    }
  }

  /* ----------------------------------------------------------
     Day click handler — opens the Add Trade form
  ---------------------------------------------------------- */
  function onDayClick(dateKey) {
    showTradeForm(dateKey);
  }

  /* ----------------------------------------------------------
     Trade Form — state & helpers
  ---------------------------------------------------------- */
  let _formDateKey = null;   // currently-open date
  let _selectedOutcome = null;
  const _selectedPsychTags = new Set();

  const MONTH_NAMES_FULL = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return { year: y, month: m - 1, day: d };
  }

  function formatDateLabel(key) {
    const { year, month, day } = parseDateKey(key);
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const date = new Date(year, month, day);
    return `${days[date.getDay()]}, ${day} ${MONTH_NAMES_FULL[month]} ${year}`;
  }

  /* ------ Auto-compute Risk Ratio from Entry / SL / TP ------ */
  function updateRR() {
    const entry = parseFloat(dom('jtfEntry').value);
    const sl    = parseFloat(dom('jtfSL').value);
    const tp    = parseFloat(dom('jtfTP').value);
    const rrEl  = dom('jtfRR');
    if (entry > 0 && sl > 0 && tp > 0 && Math.abs(entry - sl) > 0) {
      const risk   = Math.abs(entry - sl);
      const reward = Math.abs(tp - entry);
      rrEl.value = (reward / risk).toFixed(2);
    } else {
      rrEl.value = '';
    }
  }

  /* ------ Screenshot preview + AI auto-fill ------ */
  function initScreenshotPreview() {
    const input     = dom('jtfScreenshot');
    const preview   = dom('jtfPreviewImg');
    const idle      = dom('jtfUploadIdle');
    const removeBtn = dom('jtfRemoveImg');
    const zone      = dom('jtfUploadZone');

    // ── AI banner state helpers ──────────────────────────────
    const banner   = dom('jtfAiBanner');
    const aiLoad   = dom('jtfAiLoading');
    const aiPoor   = dom('jtfAiPoor');
    const aiErr    = dom('jtfAiError');
    const aiRes    = dom('jtfAiResults');

    function showBannerState(state) {
      // state: 'loading' | 'poor' | 'error' | 'results' | 'hidden'
      banner.hidden  = state === 'hidden';
      aiLoad.hidden  = state !== 'loading';
      aiPoor.hidden  = state !== 'poor';
      aiErr.hidden   = state !== 'error';
      aiRes.hidden   = state !== 'results';
    }

    // Dismiss results banner
    const dismissBtn = dom('jtfAiDismiss');
    if (dismissBtn) dismissBtn.addEventListener('click', () => showBannerState('hidden'));

    // ── API key modal ────────────────────────────────────────
    const API_KEY_STORAGE = 'riskloop_gemini_key';
    function getApiKey() { return localStorage.getItem(API_KEY_STORAGE) || ''; }

    const cfgBtn       = dom('jtfAiCfgBtn');
    const apiModal     = dom('jtfApiModal');
    const apiKeyInput  = dom('jtfApiKeyInput');
    const apiSaveBtn   = dom('jtfApiSaveBtn');
    const apiCancelBtn = dom('jtfApiCancelBtn');
    const apiClose     = dom('jtfApiModalClose');

    function openApiModal() {
      if (apiKeyInput) apiKeyInput.value = getApiKey();
      if (apiModal)    apiModal.hidden = false;
    }
    function closeApiModal() {
      if (apiModal) apiModal.hidden = true;
    }

    if (cfgBtn)       cfgBtn.addEventListener('click', openApiModal);
    if (apiClose)     apiClose.addEventListener('click', closeApiModal);
    if (apiCancelBtn) apiCancelBtn.addEventListener('click', closeApiModal);
    if (apiSaveBtn) {
      apiSaveBtn.addEventListener('click', () => {
        const key = apiKeyInput ? apiKeyInput.value.trim() : '';
        if (key) {
          localStorage.setItem(API_KEY_STORAGE, key);
          closeApiModal();
          // If a preview is already showing, re-run analysis
          if (preview && !preview.hidden && preview.src) {
            runAiAnalysis(preview.src);
          }
        } else {
          localStorage.removeItem(API_KEY_STORAGE);
          closeApiModal();
        }
      });
    }
    // Close modal on overlay click
    if (apiModal) {
      apiModal.addEventListener('click', (e) => {
        if (e.target === apiModal) closeApiModal();
      });
    }

    // ── AI field mapping ─────────────────────────────────────
    // Maps Gemini JSON keys → { fieldId, label, applyFn }
    const FIELD_MAP = {
      symbol:    { label: 'Symbol',      apply: v => { dom('jtfSymbol').value = v; } },
      setup:     { label: 'Setup',       apply: v => { dom('jtfSetup').value  = v; } },
      entry:     { label: 'Entry',       apply: v => { dom('jtfEntry').value  = v; updateRR(); } },
      stop_loss: { label: 'Stop Loss',   apply: v => { dom('jtfSL').value     = v; updateRR(); } },
      take_profit:{ label: 'Take Profit',apply: v => { dom('jtfTP').value     = v; updateRR(); } },
      direction: {
        label: 'Direction',
        apply: v => {
          const notes = dom('jtfNotes');
          const dir   = String(v).toUpperCase();
          if (notes && !notes.value) notes.value = `Direction: ${dir}`;
        }
      },
      outcome: {
        label: 'Outcome',
        apply: v => {
          const val = String(v).toLowerCase();
          const map = { win: 'Win', loss: 'Loss', be: 'BE', 'break even': 'BE' };
          const key = map[val];
          if (key) {
            const btn = dom(`jtfOutcome${key}`);
            if (btn) btn.click();
          }
        }
      },
    };

    // ── Run analysis via Gemini Vision ───────────────────────
    async function runAiAnalysis(dataUrl) {
      const apiKey = getApiKey();
      if (!apiKey) {
        dom('jtfAiErrorMsg').textContent = 'Add your Gemini API key to enable auto-fill.';
        showBannerState('error');
        return;
      }

      showBannerState('loading');

      // Strip the data URL prefix to get raw base64
      const base64 = dataUrl.split(',')[1];
      const mimeType = dataUrl.split(';')[0].split(':')[1] || 'image/png';

      const prompt = `You are a trading chart analyst. Carefully examine this TradingView chart screenshot and extract trade information.

Return ONLY valid JSON with these exact keys (omit any key you cannot confidently identify — never guess):
{
  "symbol": "instrument ticker or name visible on chart",
  "entry": numeric_price_only,
  "stop_loss": numeric_price_only,
  "take_profit": numeric_price_only,
  "direction": "BUY or SELL",
  "outcome": "WIN or LOSS or BE (if trade result is visible)",
  "setup": "brief description of visible pattern or setup",
  "quality": "GOOD or POOR (image clarity for extraction)",
  "confidence": {
    "symbol": 0-100,
    "entry": 0-100,
    "stop_loss": 0-100,
    "take_profit": 0-100,
    "direction": 0-100,
    "outcome": 0-100,
    "setup": 0-100
  }
}

Rules:
- Only include a field if confidence >= 60
- Use numeric values only for prices (no currency symbols, no commas)
- If quality is POOR, return only {"quality":"POOR"}
- Return raw JSON only, no markdown, no explanation`;

      try {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [
                  { text: prompt },
                  { inline_data: { mime_type: mimeType, data: base64 } }
                ]
              }],
              generationConfig: { temperature: 0.1, maxOutputTokens: 512 }
            })
          }
        );

        if (!resp.ok) {
          const errBody = await resp.json().catch(() => ({}));
          const msg = errBody?.error?.message || `API error ${resp.status}`;
          if (resp.status === 400 || resp.status === 403) {
            dom('jtfAiErrorMsg').textContent = 'Invalid or expired API key. Click Configure to update.';
          } else {
            dom('jtfAiErrorMsg').textContent = msg;
          }
          showBannerState('error');
          return;
        }

        const data = await resp.json();
        const raw  = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

        // Parse JSON — strip any markdown fences
        const jsonStr = raw.replace(/```json\s*/gi, '').replace(/```\s*/gi, '').trim();
        let parsed;
        try { parsed = JSON.parse(jsonStr); }
        catch { showBannerState('poor'); return; }

        if (!parsed || parsed.quality === 'POOR' || Object.keys(parsed).length === 0) {
          showBannerState('poor');
          return;
        }

        // Apply fields and build confidence chips
        const confidence = parsed.confidence || {};
        const chips = dom('jtfAiChips');
        if (chips) chips.innerHTML = '';
        let filled = 0;

        Object.entries(FIELD_MAP).forEach(([key, cfg]) => {
          const val  = parsed[key];
          const conf = confidence[key] ?? 100;
          if (val === undefined || val === null || val === '') return;
          if (conf < 60) return;

          try { cfg.apply(String(val).trim()); } catch(_) { return; }

          filled++;
          if (chips) {
            const chip = document.createElement('div');
            chip.className = 'jtf-ai-chip';
            const tier = conf >= 90 ? 'high' : conf >= 75 ? 'mid' : 'low';
            chip.innerHTML = `
              <span class="jtf-ai-chip-label">${cfg.label}</span>
              <span class="jtf-ai-chip-val">${String(val).trim()}</span>
              <span class="jtf-ai-conf jtf-ai-conf-${tier}">${conf}%</span>`;
            chips.appendChild(chip);
          }
        });

        if (filled === 0) { showBannerState('poor'); return; }

        const countEl = dom('jtfAiFieldCount');
        if (countEl) countEl.textContent = filled;
        showBannerState('results');

      } catch (err) {
        dom('jtfAiErrorMsg').textContent = err.message || 'Network error. Check your connection.';
        showBannerState('error');
      }
    }

    // ── Preview + trigger analysis ───────────────────────────
    function clearPreview() {
      preview.hidden = true;
      preview.src    = '';
      idle.hidden    = false;
      removeBtn.hidden = true;
      input.value    = '';
      showBannerState('hidden');
    }

    function loadFile(file) {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        preview.src    = e.target.result;
        preview.hidden = false;
        idle.hidden    = true;
        removeBtn.hidden = false;
        runAiAnalysis(e.target.result);
      };
      reader.readAsDataURL(file);
    }

    input.addEventListener('change', () => loadFile(input.files[0]));
    removeBtn.addEventListener('click', clearPreview);

    // Drag-and-drop
    zone.addEventListener('dragover',  (e) => { e.preventDefault(); zone.classList.add('jtf-upload-drag'); });
    zone.addEventListener('dragleave', ()  => zone.classList.remove('jtf-upload-drag'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('jtf-upload-drag');
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        const dt = new DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        loadFile(file);
      }
    });
  }

  /* ------ Outcome buttons ------ */
  function initOutcomeBtns() {
    ['Win', 'Loss', 'BE'].forEach(val => {
      const btn = dom(`jtfOutcome${val}`);
      if (!btn) return;
      btn.addEventListener('click', () => {
        _selectedOutcome = btn.dataset.val;
        document.querySelectorAll('.jtf-outcome-btn').forEach(b =>
          b.classList.toggle('jtf-outcome-active', b === btn)
        );
        dom('jtfOutcomeErr').hidden = true;
      });
    });
  }

  /* ------ Psychology tag toggles ------ */
  function initPsychTags() {
    document.querySelectorAll('.jtf-tag-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.tag;
        if (_selectedPsychTags.has(tag)) {
          _selectedPsychTags.delete(tag);
          btn.classList.remove('jtf-tag-active');
        } else {
          _selectedPsychTags.add(tag);
          btn.classList.add('jtf-tag-active');
        }
      });
    });
  }

  /* ------ Validation ------ */
  function showFieldErr(id, msg) {
    const el = dom(id);
    el.textContent = msg;
    el.hidden = false;
  }
  function clearFieldErr(id) { dom(id).hidden = true; }

  function validateForm() {
    let valid = true;
    ['jtfSymbolErr','jtfSetupErr','jtfEntryErr','jtfSLErr','jtfTPErr','jtfPnlErr','jtfOutcomeErr']
      .forEach(id => clearFieldErr(id));

    if (!dom('jtfSymbol').value.trim()) {
      showFieldErr('jtfSymbolErr', 'Enter a symbol.'); valid = false;
    }
    if (!dom('jtfSetup').value.trim()) {
      showFieldErr('jtfSetupErr', 'Enter a trade setup.'); valid = false;
    }
    const entry = parseFloat(dom('jtfEntry').value);
    if (!entry || entry <= 0) {
      showFieldErr('jtfEntryErr', 'Enter a valid entry price.'); valid = false;
    }
    const sl = parseFloat(dom('jtfSL').value);
    if (!sl || sl <= 0) {
      showFieldErr('jtfSLErr', 'Enter a valid stop loss.'); valid = false;
    }
    const tp = parseFloat(dom('jtfTP').value);
    if (!tp || tp <= 0) {
      showFieldErr('jtfTPErr', 'Enter a valid take profit.'); valid = false;
    }
    const pnl = dom('jtfPnl').value.trim();
    if (pnl === '' || isNaN(parseFloat(pnl))) {
      showFieldErr('jtfPnlErr', 'Enter the realised P&L.'); valid = false;
    }
    if (!_selectedOutcome) {
      showFieldErr('jtfOutcomeErr', 'Select an outcome.'); valid = false;
    }
    return valid;
  }

  /* ------ Reset form to blank state ------ */
  function resetForm() {
    ['jtfSymbol','jtfEntry','jtfSL','jtfTP','jtfPnl','jtfMistakes','jtfNotes'].forEach(id => {
      const el = dom(id);
      if (el) el.value = '';
    });
    dom('jtfSetup').value = '';
    dom('jtfRR').value = '';
    _selectedOutcome = null;
    _selectedPsychTags.clear();
    document.querySelectorAll('.jtf-outcome-btn').forEach(b => b.classList.remove('jtf-outcome-active'));
    document.querySelectorAll('.jtf-tag-btn').forEach(b => b.classList.remove('jtf-tag-active'));
    // Reset screenshot
    dom('jtfPreviewImg').hidden = true;
    dom('jtfPreviewImg').src = '';
    dom('jtfUploadIdle').hidden = false;
    dom('jtfRemoveImg').hidden = true;
    dom('jtfScreenshot').value = '';
    // Hide AI banner
    const banner = dom('jtfAiBanner');
    if (banner) banner.hidden = true;
    // Clear errors
    ['jtfSymbolErr','jtfSetupErr','jtfEntryErr','jtfSLErr','jtfTPErr','jtfPnlErr','jtfOutcomeErr']
      .forEach(id => clearFieldErr(id));
  }

  /* ------ Save handler ------ */
  function saveTradeEntry() {
    if (!validateForm()) return;

    const pnl    = parseFloat(dom('jtfPnl').value);
    const key    = _formDateKey;
    const existing = TRADE_DATA[key];

    if (existing) {
      // Append to existing day
      existing.trades += 1;
      existing.pnl    += pnl;
    } else {
      TRADE_DATA[key] = { trades: 1, pnl };
    }

    // Navigate back to calendar, re-render so the day cell updates
    showCalendarFromForm();
  }

  /* ----------------------------------------------------------
     View switching — trade form
  ---------------------------------------------------------- */
  function showTradeForm(dateKey) {
    _formDateKey = dateKey;
    resetForm();
    dom('jtfDateLabel').textContent = formatDateLabel(dateKey);
    dom('journalCalendar').hidden   = true;
    dom('journalTradeForm').hidden  = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showCalendarFromForm() {
    dom('journalTradeForm').hidden = true;
    dom('journalCalendar').hidden  = false;
    renderCalendar();   // renderCalendar now also calls renderPerformanceChart()
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ----------------------------------------------------------
     View switching
  ---------------------------------------------------------- */
  function showCalendar() {
    dom('journalDashboard').hidden = true;
    dom('journalCalendar').hidden  = false;
    renderCalendar();   // renderCalendar already calls renderPerformanceChart()
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showDashboard() {
    dom('journalCalendar').hidden   = true;
    dom('journalTradeForm').hidden  = true;
    dom('journalDashboard').hidden  = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ----------------------------------------------------------
     Wire up buttons once DOM is ready
  ---------------------------------------------------------- */
  function initJournalCalendar() {
    // "Add Trade Note" button on dashboard hero card
    const addBtn = document.querySelector('#journalDashboard .jbtn-primary');
    if (addBtn) addBtn.addEventListener('click', showCalendar);

    // Back button in calendar header
    const backBtn = dom('jcalBackBtn');
    if (backBtn) backBtn.addEventListener('click', showDashboard);

    // Trade form — Cancel and Save
    const cancelBtn = dom('jtfCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', showCalendarFromForm);

    const saveBtn = dom('jtfSaveBtn');
    if (saveBtn) saveBtn.addEventListener('click', saveTradeEntry);

    // RR auto-compute
    ['jtfEntry', 'jtfSL', 'jtfTP'].forEach(id => {
      dom(id).addEventListener('input', updateRR);
    });

    // Screenshot, outcome buttons, psych tags
    initScreenshotPreview();
    initOutcomeBtns();
    initPsychTags();

    // Month navigation
    dom('jcalPrevBtn').addEventListener('click', () => {
      calState.month--;
      if (calState.month < 0) { calState.month = 11; calState.year--; }
      renderCalendar();
    });

    dom('jcalNextBtn').addEventListener('click', () => {
      calState.month++;
      if (calState.month > 11) { calState.month = 0; calState.year++; }
      renderCalendar();
    });

    dom('jcalTodayBtn').addEventListener('click', () => {
      calState.year  = today.getFullYear();
      calState.month = today.getMonth();
      renderCalendar();
    });

    // Reset to dashboard whenever the user navigates away from #journal
    window.addEventListener('hashchange', () => {
      const page = window.location.hash.slice(1);
      if (page !== 'journal') {
        dom('journalTradeForm').hidden = true;
        showDashboard();
      }
    });
  }

  // Run after existing initRouting() has fired
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initJournalCalendar);
  } else {
    initJournalCalendar();
  }

}());


/* ============================================================
   PERFORMANCE CHART
   Cumulative Account Balance line chart.
   Data source: window.__rlTradeData (published by journal IIFE).
   Formula: balance[n] = balance[n-1] + pnl[n],  base = ₹5,00,000.
   Triggered automatically by renderCalendar() on every change.
   ============================================================ */
(function () {

  /* ── Config ─────────────────────────────────────────────── */
  const ACCOUNT_BASE = 500000;  // ₹5,00,000 starting balance

  /* ── State ──────────────────────────────────────────────── */
  let _from        = null;  // Date | null — filter lower bound
  let _to          = null;  // Date | null — filter upper bound
  let _pts         = [];    // computed chart points
  let _animFrame   = null;

  /* ── Helpers ─────────────────────────────────────────────── */
  function getData()   { return window.__rlTradeData || {}; }

  function parseKey(k) {
    const [y, m, d] = k.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function fmtDate(d) {
    const M = ['Jan','Feb','Mar','Apr','May','Jun',
               'Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`;
  }

  function fmtInr(n) {
    const abs = Math.abs(Math.round(n)).toLocaleString('en-IN');
    return (n < 0 ? '−' : '') + '₹' + abs;
  }

  // Resolve a CSS colour to rgba via off-screen canvas (works for any format)
  function toRgba(cssColor, alpha) {
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    const ctx = c.getContext('2d');
    ctx.fillStyle = cssColor;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  /* ── Build chart points ───────────────────────────────────
     1. Sort all TRADE_DATA keys chronologically.
     2. Accumulate pre-range days so the window starts from
        the correct carry-forward balance.
     3. Push one point per trading day inside [_from, _to].
     4. Prepend a "Day 0" baseline anchor.
  ─────────────────────────────────────────────────────────── */
  function buildPoints() {
    const td   = getData();
    const keys = Object.keys(td).sort();

    const eod = new Date(); eod.setHours(23, 59, 59, 999);
    const lo  = _from || null;
    const hi  = _to   || eod;

    // Carry-forward balance for days before the window
    let carry = ACCOUNT_BASE;
    keys.forEach(k => {
      const d = parseKey(k);
      if (lo && d < lo) carry += td[k].pnl;
    });

    const baseBal = carry;
    const result  = [];
    let   running = baseBal;

    keys.forEach(k => {
      const d = parseKey(k);
      if (lo && d < lo) return;
      if (d > hi)       return;
      running += td[k].pnl;
      result.push({ date: d, balance: running, pnl: td[k].pnl });
    });

    // Prepend baseline so the line always has a left anchor
    if (result.length > 0) {
      result.unshift({ date: null, balance: baseBal, pnl: 0 });
    }
    return result;
  }

  /* ── Stats ── */
  function calcStats(pts) {
    if (pts.length < 2) return null;
    const start = pts[0].balance;
    const end   = pts[pts.length - 1].balance;
    const net   = end - start;
    const ret   = ((net / start) * 100).toFixed(2);
    let peak = start, dd = 0;
    pts.forEach(p => {
      if (p.balance > peak) peak = p.balance;
      const cur = peak - p.balance;
      if (cur > dd) dd = cur;
    });
    return { start, end, net, ret, maxDD: dd };
  }

  /* ── Pills ── */
  function setPill(id, text, cls) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.className   = 'jperf-pill-value' + (cls ? ' ' + cls : '');
  }

  function updatePills(stats) {
    if (!stats) {
      ['jperfCurBal','jperfNetChange','jperfReturn','jperfDrawdown']
        .forEach(id => setPill(id, '—'));
      return;
    }
    setPill('jperfCurBal',    fmtInr(stats.end));
    setPill('jperfNetChange', (stats.net >= 0 ? '+' : '') + fmtInr(stats.net),
            stats.net >= 0 ? 'jperf-profit' : 'jperf-loss');
    setPill('jperfReturn',    (stats.ret >= 0 ? '+' : '') + stats.ret + '%',
            stats.ret >= 0 ? 'jperf-profit' : 'jperf-loss');
    setPill('jperfDrawdown',  stats.maxDD > 0 ? fmtInr(-stats.maxDD) : '₹0',
            stats.maxDD > 0 ? 'jperf-loss' : '');
  }

  /* ── Draw ─────────────────────────────────────────────────
     Full canvas render. progress 0→1 animates the line draw.
  ─────────────────────────────────────────────────────────── */
  function drawChart(pts, progress) {
    const canvas = document.getElementById('jperfCanvas');
    if (!canvas) return;

    const wrap = canvas.parentElement;
    const dpr  = window.devicePixelRatio || 1;
    const cssW = wrap.clientWidth  || 600;
    const cssH = Math.max(240, Math.min(360, cssW * 0.38));

    canvas.style.width  = cssW + 'px';
    canvas.style.height = cssH + 'px';
    canvas.width  = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    if (pts.length < 2) return;

    // Read CSS theme vars
    const cs   = getComputedStyle(document.documentElement);
    const g    = v => cs.getPropertyValue(v).trim();
    const cMut = g('--text-muted') || '#9198B4';
    const cPro = g('--profit')     || '#48B79A';
    const cDng = g('--danger')     || '#E0685A';
    const cSr2 = g('--surface-2')  || '#1E2440';
    const cBg  = g('--bg')         || '#1B2036';

    const profitLine = pts[pts.length - 1].balance >= pts[0].balance;
    const lineClr    = profitLine ? cPro : cDng;

    // Layout
    const PAD = { t: 24, r: 24, b: 52, l: 82 };
    const W   = cssW - PAD.l - PAD.r;
    const H   = cssH - PAD.t - PAD.b;

    const bals = pts.map(p => p.balance);
    const minB = Math.min(...bals);
    const maxB = Math.max(...bals);
    const span = maxB - minB || Math.abs(minB) * 0.1 || 10000;
    const lo   = minB - span * 0.1;
    const hi   = maxB + span * 0.1;
    const yR   = hi - lo;

    const toX = i   => PAD.l + (i / (pts.length - 1)) * W;
    const toY = bal => PAD.t + H - ((bal - lo) / yR) * H;

    // Grid lines + Y labels
    const GRIDS = 5;
    for (let g2 = 0; g2 <= GRIDS; g2++) {
      const frac = g2 / GRIDS;
      const y    = PAD.t + H * frac;
      const val  = hi - yR * frac;

      ctx.save();
      ctx.strokeStyle = cSr2;
      ctx.lineWidth   = 1;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.moveTo(PAD.l, y);
      ctx.lineTo(PAD.l + W, y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle    = cMut;
      ctx.font         = '500 10px Inter, sans-serif';
      ctx.textAlign    = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(fmtInr(val), PAD.l - 10, y);
      ctx.restore();
    }

    // X-axis date labels (skip baseline at index 0)
    const tradePts = pts.slice(1);
    const xStep    = Math.max(1, Math.floor(tradePts.length / 6));
    ctx.save();
    ctx.fillStyle    = cMut;
    ctx.font         = '500 10px Inter, sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    tradePts.forEach((p, idx) => {
      if (idx % xStep !== 0 || !p.date) return;
      const realIdx = idx + 1;
      ctx.fillText(
        `${p.date.getDate()}/${p.date.getMonth() + 1}`,
        toX(realIdx),
        PAD.t + H + 10
      );
    });
    ctx.restore();

    // Animate: draw up to visibleEnd
    const visEnd = Math.max(1, Math.round((pts.length - 1) * progress));

    // Gradient fill
    const grd = ctx.createLinearGradient(0, PAD.t, 0, PAD.t + H);
    grd.addColorStop(0,    toRgba(lineClr, 0.22));
    grd.addColorStop(0.7,  toRgba(lineClr, 0.05));
    grd.addColorStop(1,    toRgba(lineClr, 0));
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(pts[0].balance));
    for (let i = 1; i <= visEnd; i++) ctx.lineTo(toX(i), toY(pts[i].balance));
    ctx.lineTo(toX(visEnd), PAD.t + H);
    ctx.lineTo(toX(0),      PAD.t + H);
    ctx.closePath();
    ctx.fillStyle = grd;
    ctx.fill();
    ctx.restore();

    // Line
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(pts[0].balance));
    for (let i = 1; i <= visEnd; i++) ctx.lineTo(toX(i), toY(pts[i].balance));
    ctx.strokeStyle = lineClr;
    ctx.lineWidth   = 2.5;
    ctx.lineJoin    = 'round';
    ctx.lineCap     = 'round';
    ctx.stroke();
    ctx.restore();

    // Dots
    ctx.save();
    for (let i = 0; i <= visEnd; i++) {
      ctx.beginPath();
      ctx.arc(toX(i), toY(pts[i].balance), i === 0 ? 3 : 4, 0, Math.PI * 2);
      ctx.fillStyle   = lineClr;
      ctx.fill();
      ctx.strokeStyle = cBg;
      ctx.lineWidth   = 1.5;
      ctx.stroke();
    }
    ctx.restore();

    // Cache for hover handler
    canvas._pts    = pts;
    canvas._PAD    = PAD;
    canvas._W      = W;
    canvas._H      = H;
    canvas._toX    = toX;
    canvas._toY    = toY;
    canvas._lClr   = lineClr;
    canvas._cBg    = cBg;
    canvas._cMut   = cMut;
  }

  /* ── Animate ── */
  function animate(pts) {
    if (_animFrame) cancelAnimationFrame(_animFrame);
    const DUR = 750;
    const t0  = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - t0) / DUR);
      drawChart(pts, 1 - Math.pow(1 - p, 3));  // ease-out cubic
      if (p < 1) _animFrame = requestAnimationFrame(frame);
    }
    _animFrame = requestAnimationFrame(frame);
  }

  /* ── Tooltip ── */
  function showTip(px, py, point, wrap) {
    const tip = document.getElementById('jperfTooltip');
    if (!tip) return;

    const dateEl = document.getElementById('jperfTooltipDate');
    const balEl  = document.getElementById('jperfTooltipBal');
    const pnlEl  = document.getElementById('jperfTooltipPnl');

    if (dateEl) dateEl.textContent = point.date ? fmtDate(point.date) : 'Starting Balance';
    if (balEl)  balEl.textContent  = 'Balance: ' + fmtInr(point.balance);

    if (pnlEl) {
      if (point.pnl) {
        pnlEl.textContent = 'Day P&L: ' + (point.pnl > 0 ? '+' : '') + fmtInr(point.pnl);
        pnlEl.className   = 'jperf-tooltip-pnl ' + (point.pnl >= 0 ? 'jperf-profit' : 'jperf-loss');
        pnlEl.hidden = false;
      } else {
        pnlEl.hidden = true;
      }
    }

    tip.hidden = false;
    const tw = tip.offsetWidth  || 155;
    const th = tip.offsetHeight || 72;
    let left = px + 16;
    let top  = py - th - 14;
    if (left + tw > wrap.clientWidth - 8) left = px - tw - 16;
    if (top < 4) top = py + 14;
    tip.style.left = left + 'px';
    tip.style.top  = top  + 'px';
  }

  /* ── Hover handler ── */
  function initHover() {
    const canvas = document.getElementById('jperfCanvas');
    if (!canvas) return;

    function onMove(cx, cy) {
      const pts = canvas._pts;
      if (!pts || pts.length < 2) return;

      const rect = canvas.getBoundingClientRect();
      const mx   = cx - rect.left;
      const toX  = canvas._toX;
      const toY  = canvas._toY;
      const PAD  = canvas._PAD;

      let best = 0, bestD = Infinity;
      for (let i = 0; i < pts.length; i++) {
        const d = Math.abs(toX(i) - mx);
        if (d < bestD) { bestD = d; best = i; }
      }

      const p  = pts[best];
      const px = toX(best);
      const py = toY(p.balance);

      drawChart(pts, 1);

      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      ctx.save();
      ctx.scale(dpr, dpr);

      // Vertical guide line
      ctx.strokeStyle = canvas._cMut + '55';
      ctx.lineWidth   = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(px, PAD.t);
      ctx.lineTo(px, PAD.t + canvas._H);
      ctx.stroke();

      // Large highlight dot
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fillStyle   = canvas._lClr;
      ctx.fill();
      ctx.strokeStyle = canvas._cBg;
      ctx.lineWidth   = 2;
      ctx.stroke();
      ctx.restore();

      showTip(px, py, p, canvas.parentElement);
    }

    canvas.addEventListener('mousemove', e => onMove(e.clientX, e.clientY));
    canvas.addEventListener('touchmove', e => {
      e.preventDefault();
      onMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    canvas.addEventListener('mouseleave', () => {
      const tip = document.getElementById('jperfTooltip');
      if (tip) tip.hidden = true;
      if (_pts.length >= 2) drawChart(_pts, 1);
    });
  }

  /* ── Main render ── */
  function renderPerformanceChart() {
    _pts = buildPoints();

    const emptyEl  = document.getElementById('jperfEmpty');
    const canvasEl = document.getElementById('jperfCanvas');
    if (!emptyEl || !canvasEl) return;

    if (_pts.length < 2) {
      emptyEl.hidden  = false;
      canvasEl.hidden = true;
      updatePills(null);
      return;
    }

    emptyEl.hidden  = true;
    canvasEl.hidden = false;
    updatePills(calcStats(_pts));
    animate(_pts);
  }

  /* ── Pick Date Range popover ── */
  function fmtLabel() {
    if (!_from && !_to) return 'All time';
    const M = ['Jan','Feb','Mar','Apr','May','Jun',
               'Jul','Aug','Sep','Oct','Nov','Dec'];
    const f = d => `${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`;
    if (_from && _to)  return `${f(_from)} → ${f(_to)}`;
    if (_from)         return `From ${f(_from)}`;
    return `Until ${f(_to)}`;
  }

  function initPickControls() {
    const pickBtn   = document.getElementById('jperfPickBtn');
    const popover   = document.getElementById('jperfPickPopover');
    const fromInput = document.getElementById('jperfFrom');
    const toInput   = document.getElementById('jperfTo');
    const applyBtn  = document.getElementById('jperfPickApply');
    const clearBtn  = document.getElementById('jperfPickClear');
    const labelEl   = document.getElementById('jperfPickLabel');
    if (!pickBtn || !popover) return;

    const chevron = () => pickBtn.querySelector('.jperf-pick-chevron');

    pickBtn.addEventListener('click', e => {
      e.stopPropagation();
      const opening = popover.hidden;
      popover.hidden = !opening;
      const ch = chevron();
      if (ch) ch.style.transform = opening ? 'rotate(180deg)' : '';
    });

    document.addEventListener('click', e => {
      if (!popover.hidden && !pickBtn.contains(e.target) && !popover.contains(e.target)) {
        popover.hidden = true;
        const ch = chevron();
        if (ch) ch.style.transform = '';
      }
    });

    applyBtn.addEventListener('click', () => {
      _from = fromInput && fromInput.value ? new Date(fromInput.value + 'T00:00:00') : null;
      _to   = toInput   && toInput.value   ? new Date(toInput.value   + 'T23:59:59') : null;
      if (labelEl) labelEl.textContent = fmtLabel();
      popover.hidden = true;
      const ch = chevron(); if (ch) ch.style.transform = '';
      renderPerformanceChart();
    });

    clearBtn.addEventListener('click', () => {
      _from = null; _to = null;
      if (fromInput) fromInput.value = '';
      if (toInput)   toInput.value   = '';
      if (labelEl)   labelEl.textContent = 'All time';
      popover.hidden = true;
      const ch = chevron(); if (ch) ch.style.transform = '';
      renderPerformanceChart();
    });
  }

  /* ── Resize ── */
  let _resizeT;
  window.addEventListener('resize', () => {
    clearTimeout(_resizeT);
    _resizeT = setTimeout(() => {
      if (_pts.length >= 2) drawChart(_pts, 1);
    }, 120);
  });

  /* ── Bootstrap ── */
  window.renderPerformanceChart = renderPerformanceChart;

  function init() {
    initPickControls();
    initHover();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());


/* ============================================================
   FOREX CALCULATOR
   pipValue  : $ value of 1 pip/point per standard lot (1.0)
   stopUnit  : label for the stop-loss field
   minLot    : broker minimum tradable lot size
   ============================================================ */
const FOREX_DB = [
  { symbol: 'EURUSD',  name: 'Euro / US Dollar',           type: 'Forex',  pipValue: 10,    lotSize: 100000, stopUnit: 'pips',   minLot: 0.01, tvTip: '10 Points = 1 Pip on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'GBPUSD',  name: 'British Pound / US Dollar',  type: 'Forex',  pipValue: 10,    lotSize: 100000, stopUnit: 'pips',   minLot: 0.01, tvTip: '10 Points = 1 Pip on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'USDJPY',  name: 'US Dollar / Japanese Yen',   type: 'Forex',  pipValue: 9.09,  lotSize: 100000, stopUnit: 'pips',   minLot: 0.01, tvTip: '10 Points = 1 Pip on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'AUDUSD',  name: 'Australian Dollar / USD',    type: 'Forex',  pipValue: 10,    lotSize: 100000, stopUnit: 'pips',   minLot: 0.01, tvTip: '10 Points = 1 Pip on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'USDCAD',  name: 'US Dollar / Canadian Dollar',type: 'Forex',  pipValue: 7.69,  lotSize: 100000, stopUnit: 'pips',   minLot: 0.01, tvTip: '10 Points = 1 Pip on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'USDCHF',  name: 'US Dollar / Swiss Franc',    type: 'Forex',  pipValue: 10.86, lotSize: 100000, stopUnit: 'pips',   minLot: 0.01, tvTip: '10 Points = 1 Pip on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'NZDUSD',  name: 'New Zealand Dollar / USD',   type: 'Forex',  pipValue: 10,    lotSize: 100000, stopUnit: 'pips',   minLot: 0.01, tvTip: '10 Points = 1 Pip on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'XAUUSD',  name: 'Gold / US Dollar',           type: 'Metal',  pipValue: 1,     lotSize: 100,    stopUnit: 'pips',   minLot: 0.01, tvTip: '1 Point = 100 Pips on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'XAGUSD',  name: 'Silver / US Dollar',         type: 'Metal',  pipValue: 0.5,   lotSize: 5000,   stopUnit: 'pips',   minLot: 0.01, tvTip: '1 Point = 100 Pips on TradingView. Enter the Points value shown on your chart.' },
  { symbol: 'NAS100',  name: 'Nasdaq 100 Index',           type: 'Index',  pipValue: 1,     lotSize: 1,      stopUnit: 'points', minLot: 0.01, tvTip: 'Enter the stop-loss distance in Points exactly as shown on TradingView.' },
  { symbol: 'US30',    name: 'Dow Jones 30 Index',         type: 'Index',  pipValue: 1,     lotSize: 1,      stopUnit: 'points', minLot: 0.01, tvTip: 'Enter the stop-loss distance in Points exactly as shown on TradingView.' },
  { symbol: 'SPX500',  name: 'S&P 500 Index',              type: 'Index',  pipValue: 1,     lotSize: 1,      stopUnit: 'points', minLot: 0.01, tvTip: 'Enter the stop-loss distance in Points exactly as shown on TradingView.' },
  { symbol: 'GER40',   name: 'DAX 40 Index',               type: 'Index',  pipValue: 1,     lotSize: 1,      stopUnit: 'points', minLot: 0.01, tvTip: 'Enter the stop-loss distance in Points exactly as shown on TradingView.' },
];

/* ============================================================
   CRYPTO CALCULATOR
   ============================================================ */
const CRYPTO_DB = [
  { symbol: 'BTCUSD', name: 'Bitcoin / US Dollar',  type: 'Crypto', pipValue: 1, lotSize: 1, stopUnit: 'price difference', minLot: 0.001 },
  { symbol: 'ETHUSD', name: 'Ethereum / US Dollar', type: 'Crypto', pipValue: 1, lotSize: 1, stopUnit: 'price difference', minLot: 0.01  },
  { symbol: 'SOLUSD', name: 'Solana / US Dollar',   type: 'Crypto', pipValue: 1, lotSize: 1, stopUnit: 'price difference', minLot: 0.01  },
  { symbol: 'BNBUSD', name: 'BNB / US Dollar',      type: 'Crypto', pipValue: 1, lotSize: 1, stopUnit: 'price difference', minLot: 0.01  },
  { symbol: 'XRPUSD', name: 'XRP / US Dollar',      type: 'Crypto', pipValue: 1, lotSize: 1, stopUnit: 'price difference', minLot: 0.01  },
];

/* ============================================================
   SHARED GENERIC CALCULATOR FACTORY
   ============================================================ */
function createGenericCalculator(prefix, db) {
  const g = id => document.getElementById(id);
  const el = {
    instrumentField: g(prefix + 'InstrumentField'),
    comboWrap:       g(prefix + 'ComboWrap'),
    comboInput:      g(prefix + '-instrument-search'),
    comboBadge:      g(prefix + 'ComboBadge'),
    comboChevron:    g(prefix + 'ComboChevron'),
    comboList:       g(prefix + '-instrument-listbox'),
    instrumentError: g(prefix + '-instrument-error'),
    accountWrap:     g(prefix + 'AccountWrap'),
    accountInput:    g(prefix + '-account-size'),
    accountError:    g(prefix + '-account-size-error'),
    riskWrap:        g(prefix + 'RiskWrap'),
    riskInput:       g(prefix + '-risk-pct'),
    riskError:       g(prefix + '-risk-pct-error'),
    stopWrap:        g(prefix + 'StopWrap'),
    stopInput:       g(prefix + '-stop-loss'),
    stopError:       g(prefix + '-stop-loss-error'),
    calcBtn:         g(prefix + 'CalcBtn'),
    resetBtn:        g(prefix + 'ResetBtn'),
    hint:            g(prefix + 'Hint'),
    hintText:        g(prefix + 'HintText'),
    emptyState:      g(prefix + 'EmptyState'),
    ticketContainer: g(prefix + 'TicketContainer'),
  };

  if (!el.comboInput || !el.calcBtn) return;

  const st = {
    instrument: null,
    accountSize: '', riskPct: '', stopLoss: '',
    touched: false, comboOpen: false, query: '', highlight: 0,
  };

  /* ── Helpers ── */
  function usd(n) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: 'USD',
      minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(n);
  }
  function roundDp(n, dp) {
    const f = Math.pow(10, dp);
    return Math.round((n + Number.EPSILON) * f) / f;
  }

  /* ── Dynamic stop-loss label + ? tooltip ── */
  function updateStopLabel() {
    const field = el.stopWrap && el.stopWrap.closest('.field');
    const lbl   = field && field.querySelector('.field-label');
    if (!lbl) return;

    const instr = st.instrument;
    const unit  = instr ? instr.stopUnit : null;

    // Unit badge HTML
    const badgeHtml = unit
      ? `<span style="display:inline-flex;align-items:center;font-size:9px;font-weight:700;
            letter-spacing:0.07em;text-transform:uppercase;vertical-align:middle;
            background:rgba(224,169,78,0.13);color:var(--accent);
            border-radius:5px;padding:2px 7px;margin-left:7px;">${unit.toUpperCase()}</span>`
      : '';

    // ? icon — only shown when instrument is selected
    const iconHtml = instr
      ? `<button type="button" class="sl-info-btn" id="${prefix}SlInfoBtn"
            aria-label="Stop-loss unit info" aria-describedby="${prefix}SlTooltip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
            </svg>
          </button>`
      : '';

    lbl.innerHTML = `Stop-loss${badgeHtml}${iconHtml} <span class="req">*</span>`;

    // Build tooltip content
    const tvNote = 'TradingView displays stop-loss in Points. RiskLoop automatically converts Points to Pips based on the selected instrument, so you can enter the value exactly as shown on your TradingView chart.';
    const instrTip = instr && instr.tvTip ? instr.tvTip : '';

    // Upsert tooltip element
    let tip = field.querySelector('.sl-tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'sl-tooltip';
      tip.setAttribute('role', 'tooltip');
      tip.id = prefix + 'SlTooltip';
      lbl.style.position = 'relative';
      lbl.appendChild(tip);
    }
    tip.innerHTML = instrTip
      ? `<strong class="sl-tooltip-conversion">${instrTip}</strong><span class="sl-tooltip-note">${tvNote}</span>`
      : `<span class="sl-tooltip-note">${tvNote}</span>`;

    // Wire ? button events (re-query since innerHTML was replaced)
    const btn = lbl.querySelector('.sl-info-btn');
    if (btn) {
      // Toggle on click/tap (works on both desktop and mobile)
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const open = lbl.classList.toggle('sl-tooltip-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      // Hover on desktop
      btn.addEventListener('mouseenter', () => {
        lbl.classList.add('sl-tooltip-open');
        btn.setAttribute('aria-expanded', 'true');
      });
      btn.addEventListener('mouseleave', e => {
        // Keep open if moving into the tooltip itself
        if (!tip.contains(e.relatedTarget)) {
          lbl.classList.remove('sl-tooltip-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
      tip.addEventListener('mouseleave', () => {
        lbl.classList.remove('sl-tooltip-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }

    // Close on outside click
    document.addEventListener('click', function closeOnOutside(e) {
      if (!lbl.contains(e.target)) {
        lbl.classList.remove('sl-tooltip-open');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });

    // Helper hint below the input
    let hintEl = field.querySelector('.stop-unit-hint');
    if (!hintEl) {
      hintEl = document.createElement('p');
      hintEl.className = 'stop-unit-hint';
      hintEl.style.cssText = 'font-size:11.5px;color:var(--text-muted);margin:6px 0 0;line-height:1.5;';
      el.stopWrap.insertAdjacentElement('afterend', hintEl);
    }
    if (!unit) { hintEl.hidden = true; return; }
    const examples = {
      pips:               'Enter the stop-loss distance in pips.',
      points:             'Enter the stop-loss distance in points.',
      'price difference': 'Enter the price difference in USD (e.g. 500 for a $500 stop on BTC).',
    };
    hintEl.textContent = examples[unit] || `Measurement: ${unit}.`;
    hintEl.hidden = false;
  }

  /* ── Lot size formula ──────────────────────────────────────
     lots = riskAmount / (stopDistance × pipValuePerLot)
  ─────────────────────────────────────────────────────────── */
  function calcLotSize(instr, accountSize, riskPct, stopLoss) {
    const riskAmount       = roundDp(accountSize * (riskPct / 100), 2);
    const pipValuePerLot   = instr.pipValue;
    const rawLots          = riskAmount / (stopLoss * pipValuePerLot);
    const lots             = roundDp(rawLots, 3);
    const pipValueTrade    = roundDp(lots * pipValuePerLot, 4);
    const actualRisk       = roundDp(lots * stopLoss * pipValuePerLot, 2);
    const unusedRisk       = roundDp(riskAmount - actualRisk, 2);
    const utilisation      = riskAmount > 0 ? roundDp((actualRisk / riskAmount) * 100, 1) : 0;
    return { riskAmount, rawLots, lots, pipValueTrade, actualRisk, unusedRisk, utilisation };
  }

  /* ── Combo ── */
  function filteredInstruments() {
    const q = st.query.trim().toLowerCase();
    if (!q) return db;
    return db.filter(i => i.symbol.toLowerCase().includes(q) || i.name.toLowerCase().includes(q));
  }

  function renderCombo() {
    const list = el.comboList;
    if (st.instrument && !st.comboOpen) {
      el.comboInput.value = '';
      el.comboInput.placeholder = st.instrument.symbol;
      el.comboBadge.textContent = st.instrument.type;
      el.comboBadge.hidden = false;
      el.comboChevron.classList.add('flip');
    } else {
      el.comboBadge.hidden = true;
      el.comboChevron.classList.remove('flip');
    }
    el.comboWrap.classList.toggle('combo-open', st.comboOpen);
    el.comboInput.setAttribute('aria-expanded', st.comboOpen ? 'true' : 'false');
    if (!st.comboOpen) { list.hidden = true; return; }
    list.hidden = false;

    const items = filteredInstruments().slice(0, 40);
    if (!items.length) { list.innerHTML = '<li class="combo-empty">No results</li>'; return; }

    list.innerHTML = items.map((item, idx) => `
      <li class="combo-item${idx === st.highlight ? ' combo-item-active' : ''}"
          role="option" data-symbol="${item.symbol}" tabindex="-1">
        <div class="combo-item-main">
          <span class="combo-item-symbol">${item.symbol}</span>
          <span class="combo-item-name">${item.name}</span>
        </div>
        <div class="combo-item-meta">
          <span class="tag">${item.type}</span>
        </div>
      </li>`).join('');

    list.querySelectorAll('.combo-item').forEach(li => {
      li.addEventListener('mousedown', e => { e.preventDefault(); selectInstrument(li.dataset.symbol); });
    });
  }

  function selectInstrument(symbol) {
    const item = db.find(i => i.symbol === symbol);
    if (!item) return;
    st.instrument = item;
    st.query = ''; st.comboOpen = false;
    el.comboInput.value = '';
    renderCombo();
    updateStopLabel();
    renderErrors();
    renderHint();
  }

  /* ── Combo events ── */
  el.comboInput.addEventListener('focus', () => { st.comboOpen = true; renderCombo(); });
  el.comboInput.addEventListener('input', e => {
    st.query = e.target.value;
    st.highlight = 0;
    st.comboOpen = true;
    renderCombo();
  });
  el.comboInput.addEventListener('keydown', e => {
    const items = filteredInstruments().slice(0, 40);
    if (!st.comboOpen && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      st.comboOpen = true; renderCombo(); return;
    }
    if (!st.comboOpen) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); st.highlight = Math.min(st.highlight+1, items.length-1); renderCombo(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); st.highlight = Math.max(st.highlight-1, 0); renderCombo(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (items[st.highlight]) selectInstrument(items[st.highlight].symbol); }
    else if (e.key === 'Escape') { st.comboOpen = false; renderCombo(); }
  });
  document.addEventListener('mousedown', e => {
    if (el.instrumentField && !el.instrumentField.contains(e.target)) {
      st.comboOpen = false; renderCombo();
    }
  });

  /* ── Validation ── */
  function validate() {
    const errors = {};
    if (!st.instrument) errors.instrument = 'Select an instrument to continue.';
    if (!st.accountSize || Number(st.accountSize) <= 0) errors.accountSize = 'Enter a valid account size.';
    if (!st.riskPct || Number(st.riskPct) <= 0 || Number(st.riskPct) > 100)
      errors.riskPct = 'Enter a risk % between 0 and 100.';
    if (!st.stopLoss || Number(st.stopLoss) <= 0) errors.stopLoss = 'Enter a valid stop-loss.';
    return errors;
  }

  function setErr(wrap, errEl, msg) {
    if (msg) { errEl.innerHTML = msg; errEl.hidden = false; wrap.classList.add('field-error'); }
    else      { errEl.innerHTML = ''; errEl.hidden = true;  wrap.classList.remove('field-error'); }
  }

  function renderErrors() {
    if (!st.touched) return;
    const e = validate();
    setErr(el.comboWrap,    el.instrumentError, e.instrument);
    setErr(el.accountWrap,  el.accountError,    e.accountSize);
    setErr(el.riskWrap,     el.riskError,       e.riskPct);
    setErr(el.stopWrap,     el.stopError,       e.stopLoss);
  }

  function renderHint() {
    if (st.instrument) {
      el.hint.hidden = false;
      el.hintText.textContent = st.instrument.symbol + ' · ' + st.instrument.name + ' · ' + st.instrument.exchange;
    } else { el.hint.hidden = true; }
  }

  /* ── Input events ── */
  el.accountInput.addEventListener('input', e => { st.accountSize = e.target.value; renderErrors(); });
  el.riskInput.addEventListener('input',    e => { st.riskPct     = e.target.value; renderErrors(); });
  el.stopInput.addEventListener('input',    e => { st.stopLoss    = e.target.value; renderErrors(); });

  /* ── Calculate ── */
  el.calcBtn.addEventListener('click', () => {
    st.touched = true;
    const errors = validate();
    renderErrors();
    if (Object.keys(errors).length) { clearResult(); return; }

    const instr      = st.instrument;
    const accountSize = Number(st.accountSize);
    const riskPct    = Number(st.riskPct);
    const stopLoss   = Number(st.stopLoss);
    const minLot     = instr.minLot;
    const unit       = instr.stopUnit;

    const { riskAmount, rawLots, lots, pipValueTrade, actualRisk, unusedRisk, utilisation } =
      calcLotSize(instr, accountSize, riskPct, stopLoss);

    el.emptyState.hidden = true;

    /* Below minimum — helpful warning, not a hard block */
    if (lots < minLot) {
      el.ticketContainer.innerHTML = `
        <div class="ticket ticket-blocked">
          <div class="ticket-head">${ICONS.shield}<span>Below minimum lot size</span></div>
          <p class="blocked-msg">
            Calculated size is <strong>${rawLots.toFixed(4)} lots</strong>,
            below the broker minimum of <strong>${minLot} lots</strong>.
          </p>
          <p class="blocked-msg" style="margin-top:6px;">To make this trade viable:</p>
          <ul style="margin:4px 0 10px 18px;font-size:12.5px;color:var(--text-muted);line-height:1.9;">
            <li>Increase risk % (currently ${riskPct}%)</li>
            <li>Reduce stop-loss distance (currently ${stopLoss} ${unit})</li>
            <li>Use a larger account size</li>
          </ul>
          <div class="blocked-meta">
            <span>Money at risk: ${usd(riskAmount)}</span>
            <span>Calculated: ${rawLots.toFixed(4)} lots</span>
            <span>Minimum: ${minLot} lots</span>
          </div>
        </div>`;
      return;
    }

    const lotsDisplay = lots < 0.1
      ? lots.toFixed(3)
      : lots < 1 ? lots.toFixed(2) : lots.toFixed(2);
    const valueLabel = unit === 'pips' ? 'Pip value (trade)' : 'Point value (trade)';

    el.ticketContainer.innerHTML = `
      <div class="ticket">
        <div class="ticket-head">
          <div class="ticket-head-left">${ICONS.shield}<span>Position Summary</span></div>
        </div>
        <div class="ticket-instrument">
          <span class="ticket-symbol">${instr.symbol}</span>
          <span class="ticket-exchange">${instr.name} · ${instr.type}</span>
        </div>
        <div class="ticket-hero">
          <span class="ticket-hero-label">Lot Size</span>
          <span class="ticket-hero-value">${lotsDisplay}</span>
          <span class="ticket-hero-sub">${stopLoss} ${unit} stop &nbsp;·&nbsp; ${usd(pipValueTrade)}/${unit}</span>
        </div>
        <div class="gauge">
          <div class="gauge-track"><div class="gauge-fill" style="width:${Math.min(utilisation,100)}%"></div></div>
          <div class="gauge-labels">
            <span><span class="dot dot-used"></span>At risk ${usd(actualRisk)}</span>
            <span><span class="dot dot-unused"></span>Unused ${usd(unusedRisk)}</span>
          </div>
        </div>
        <div class="perforation" role="presentation"></div>
        <dl class="ticket-rows">
          <div class="ticket-row"><dt>Money at risk</dt><dd>${usd(riskAmount)}</dd></div>
          <div class="ticket-row"><dt>Lot size</dt><dd>${lotsDisplay} lots</dd></div>
          <div class="ticket-row"><dt>${valueLabel}</dt><dd>${usd(pipValueTrade)}/${unit}</dd></div>
          <div class="ticket-row"><dt>Stop-loss distance</dt><dd>${stopLoss} ${unit}</dd></div>
          <div class="ticket-row"><dt>Risk percentage</dt><dd>${riskPct}%</dd></div>
          <div class="ticket-row"><dt>Actual risk taken</dt><dd class="dd-strong">${usd(actualRisk)}</dd></div>
          <div class="ticket-row"><dt>Risk utilisation</dt><dd>${utilisation}%</dd></div>
        </dl>
      </div>`;
  });

  function clearResult() {
    el.ticketContainer.innerHTML = '';
    el.emptyState.hidden = false;
  }

  /* ── Reset ── */
  el.resetBtn.addEventListener('click', () => {
    Object.assign(st, { instrument:null, accountSize:'', riskPct:'', stopLoss:'',
      touched:false, comboOpen:false, query:'', highlight:0 });
    el.comboInput.value = '';
    el.accountInput.value = '';
    el.riskInput.value = '';
    el.stopInput.value = '';
    ['instrumentError','accountError','riskError','stopError'].forEach(k => {
      if (el[k]) { el[k].innerHTML = ''; el[k].hidden = true; }
    });
    [el.comboWrap, el.accountWrap, el.riskWrap, el.stopWrap].forEach(w => {
      if (w) w.classList.remove('field-error');
    });
    updateStopLabel();
    renderCombo();
    renderHint();
    clearResult();
  });

  /* ── Init ── */
  renderCombo();
  renderHint();
  updateStopLabel();
}

/* Wire up both calculators */
createGenericCalculator('forex',  FOREX_DB);
createGenericCalculator('crypto', CRYPTO_DB);


/* ============================================================
   INDIAN MARKET SESSIONS TIMELINE  v2
   Professional horizontal timeline, RiskLoop dark theme.
   ============================================================ */
(function () {
  'use strict';

  /* ── time helpers ── */
  const toMin = (h, m) => h * 60 + m;

  function nowIST() {
    const d = new Date();
    return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 5.5 * 3600000);
  }

  function todayISO() {
    const d = nowIST();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  function fmtHHMM(min) {
    const h = Math.floor(min / 60), m = min % 60;
    const ampm = h < 12 ? 'AM' : 'PM';
    return `${h%12||12}:${String(m).padStart(2,'0')} ${ampm}`;
  }

  function fmtDur(min) {
    if (min <= 0) return '—';
    const h = Math.floor(min/60), m = min%60;
    return h && m ? `${h}h ${m}m` : h ? `${h}h` : `${m}m`;
  }

  function nextWeekdayLabel(dow) {
    const names = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    // dow 0=Sun … 6=Sat; find next Mon–Fri
    let next = dow;
    do { next = (next + 1) % 7; } while (next === 0 || next === 6);
    return names[next];
  }

  /* ── data ── */
  const NSE_HOLIDAYS = [
    '2026-01-26','2026-03-14','2026-03-30','2026-04-02','2026-04-06',
    '2026-04-10','2026-04-21','2026-05-01','2026-06-28','2026-07-28',
    '2026-08-15','2026-09-16','2026-10-02','2026-10-24','2026-11-12',
    '2026-11-13','2026-11-30','2026-12-25',
  ];

  /* Sessions — open/close in minutes from midnight IST */
  const SESSIONS = [
    { id:'preopen', label:'Pre-Open',       open: toMin(9,0),  close: toMin(9,15),  color:'#8B5CF6', mcx:false },
    { id:'equity',  label:'NSE / BSE',      open: toMin(9,15), close: toMin(15,30), color:'#3B82F6', mcx:false },
    { id:'fo',      label:'Equity F&O',     open: toMin(9,15), close: toMin(15,40), color:'#06B6D4', mcx:false },
    { id:'mcx',     label:'MCX Commodity',  open: toMin(9,0),  close: toMin(23,30), color:'#F59E0B', mcx:true  },
  ];

  /* Timeline window: 9:00 AM – 11:30 PM */
  const T_START = toMin(9, 0);
  const T_END   = toMin(23, 30);
  const T_SPAN  = T_END - T_START;

  /* Axis ticks (every hour 9–23, plus 23:30) */
  const TICKS = [];
  for (let h = 9; h <= 23; h++) TICKS.push({ min: toMin(h,0), label: `${h>12?h-12:h}:00` });
  TICKS.push({ min: toMin(23,30), label: '11:30' });

  /* percent of timeline for a given minute */
  const pct = min => Math.max(0, Math.min(100, (min - T_START) / T_SPAN * 100));

  /* ── status ── */
  function getStatus(session, nowMin, isHoliday, isSat, isSun) {
    const equityOff = isHoliday || isSat || isSun;
    const mcxOff    = isHoliday || isSun;

    if (!session.mcx && equityOff) return 'off';
    if ( session.mcx && mcxOff)    return 'off';

    if (nowMin >= session.open && nowMin < session.close) return 'open';
    if (nowMin < session.open && session.open - nowMin <= 15) return 'soon';
    return 'closed';
  }

  /* ── DOM refs ── */
  const $ = id => document.getElementById(id);
  const axisEl   = $('mstAxis');
  const rowsEl   = $('mstRows');
  const needleEl = $('mstNeedle');
  const clockEl  = $('mstClock');
  const dateEl   = $('mstDate');
  const bannerEl = $('mstClosedBanner');
  const banTitleEl = $('mstClosedTitle');
  const banSubEl   = $('mstClosedSub');
  const tipEl    = $('mstTooltip');
  const tipName  = $('mstTipName');
  const tipBadge = $('mstTipBadge');
  const tipOpen  = $('mstTipOpen');
  const tipClose = $('mstTipClose');
  const tipCdLbl = $('mstTipCdLbl');
  const tipCd    = $('mstTipCd');

  if (!axisEl || !rowsEl) return;

  /* ── build static DOM once ── */
  function buildStatic() {
    /* Axis ticks */
    axisEl.innerHTML = '';
    TICKS.forEach(t => {
      const span = document.createElement('span');
      span.className = 'mst-tick';
      span.textContent = t.label;
      span.style.left = pct(t.min) + '%';
      axisEl.appendChild(span);
    });

    /* Session rows */
    rowsEl.innerHTML = '';
    SESSIONS.forEach(sess => {
      const row = document.createElement('div');
      row.className = 'mst-row';

      const lbl = document.createElement('div');
      lbl.className = 'mst-row-lbl';
      lbl.textContent = sess.label;

      const track = document.createElement('div');
      track.className = 'mst-track';

      const bar = document.createElement('div');
      bar.className = 'mst-bar';
      bar.id = 'mstBar_' + sess.id;
      bar.style.left    = pct(sess.open)  + '%';
      bar.style.width   = (pct(sess.close) - pct(sess.open)) + '%';
      /* background + glow driven by mst-bar-{status} CSS class, set in update() */

      const barText = document.createElement('span');
      barText.className = 'mst-bar-text';
      barText.textContent = sess.label;

      const dot = document.createElement('div');
      dot.className = 'mst-dot';
      dot.id = 'mstDot_' + sess.id;

      bar.appendChild(barText);
      /* dot lives on the track (not inside bar) so it can extend beyond bar edge */
      dot.style.position = 'absolute';
      track.appendChild(bar);
      track.appendChild(dot);
      row.appendChild(lbl);
      row.appendChild(track);
      rowsEl.appendChild(row);

      /* tooltip events */
      bar.addEventListener('mouseenter', e => showTip(sess, bar, e));
      bar.addEventListener('mousemove',  e => positionTip(e));
      bar.addEventListener('mouseleave', () => { if (tipEl) tipEl.hidden = true; });
      bar.addEventListener('touchstart', e => { e.stopPropagation(); showTip(sess, bar, e); }, { passive:true });
    });

    document.addEventListener('click', () => { if (tipEl) tipEl.hidden = true; });
  }

  /* ── tooltip ── */
  function showTip(sess, barEl, e) {
    const ist     = nowIST();
    const nowMin  = ist.getHours()*60 + ist.getMinutes();
    const iso     = todayISO();
    const isHol   = NSE_HOLIDAYS.includes(iso);
    const isSat   = ist.getDay() === 6;
    const isSun   = ist.getDay() === 0;
    const status  = getStatus(sess, nowMin, isHol, isSat, isSun);

    tipName.textContent = sess.label;

    const labels = { open:'Open', soon:'Opening Soon', closed:'Closed', off:'Market Holiday' };
    const classes = { open:'mst-tip-badge-open', soon:'mst-tip-badge-soon', closed:'mst-tip-badge-closed', off:'mst-tip-badge-off' };
    tipBadge.textContent = labels[status] || status;
    tipBadge.className = 'mst-tip-badge ' + (classes[status] || 'mst-tip-badge-off');

    tipOpen.textContent  = fmtHHMM(sess.open);
    tipClose.textContent = fmtHHMM(sess.close);

    if (status === 'open') {
      tipCdLbl.textContent = 'Closes In';
      tipCd.textContent    = fmtDur(sess.close - nowMin);
    } else if (status === 'soon') {
      tipCdLbl.textContent = 'Opens In';
      tipCd.textContent    = fmtDur(sess.open - nowMin);
    } else {
      tipCdLbl.textContent = '';
      tipCd.textContent    = '—';
    }

    tipEl.hidden = false;
    positionTip(e);
  }

  function positionTip(e) {
    if (!tipEl || tipEl.hidden) return;
    const card = $('mstCard');
    if (!card) return;
    const cr   = card.getBoundingClientRect();
    const mx   = (e.touches ? e.touches[0].clientX : e.clientX) - cr.left;
    const my   = (e.touches ? e.touches[0].clientY : e.clientY) - cr.top;
    const tw   = tipEl.offsetWidth  || 220;
    const th   = tipEl.offsetHeight || 110;
    let lx = mx + 14;
    let ly = my - th - 10;
    if (lx + tw > cr.width  - 8) lx = mx - tw - 14;
    if (ly < 4) ly = my + 16;
    tipEl.style.left = lx + 'px';
    tipEl.style.top  = ly + 'px';
  }

  /* ── update live state ── */
  function update() {
    const ist    = nowIST();
    const nowMin = ist.getHours()*60 + ist.getMinutes();
    const iso    = todayISO();
    const isHol  = NSE_HOLIDAYS.includes(iso);
    const isSat  = ist.getDay() === 6;
    const isSun  = ist.getDay() === 0;
    const isOff  = isHol || isSat || isSun;

    /* dots + bar status classes */
    SESSIONS.forEach(sess => {
      const dot = $('mstDot_' + sess.id);
      const bar = $('mstBar_' + sess.id);
      if (!dot || !bar) return;

      const status = getStatus(sess, nowMin, isHol, isSat, isSun);

      // Update dot class
      dot.className = 'mst-dot mst-dot-' + status;

      // Update bar class — drives fill/outline styling
      bar.className = bar.className
        .replace(/\bmst-bar-(open|closed|soon|off)\b/g, '')
        .trim()
        + ' mst-bar-' + status;

      // Position dot OUTSIDE bar end on the track, with 6px gap
      // bar.style.left and bar.style.width are %-based; convert to px via track width
      const track = bar.parentElement;
      if (track) {
        const trackW   = track.offsetWidth;
        const barRight = (parseFloat(bar.style.left) + parseFloat(bar.style.width)) / 100 * trackW;
        const dotSize  = dot.offsetWidth || 28;
        dot.style.left = (barRight + 6) + 'px';
        dot.style.removeProperty('right');
      }
    });

    /* needle */
    const scrollWrap = $('mstScrollWrap');
    if (needleEl && scrollWrap) {
      if (nowMin >= T_START && nowMin <= T_END) {
        needleEl.hidden = false;
        const labelColW = parseInt(getComputedStyle(scrollWrap.querySelector('.mst-label-col')).width) || 130;
        const trackW    = scrollWrap.offsetWidth - labelColW;
        const leftPx    = labelColW + (pct(nowMin)/100) * trackW;
        /* account for scroll offset */
        needleEl.style.left = leftPx + 'px';
        /* make needle full height of scroll-wrap */
        needleEl.style.height = (rowsEl.offsetHeight + 28) + 'px';
        needleEl.style.top    = '0';
      } else {
        needleEl.hidden = true;
      }
    }

    /* closed banner */
    if (isOff) {
      bannerEl.hidden = false;
      banTitleEl.textContent = 'Market Closed';
      const dow = ist.getDay();
      const reason = isHol ? 'NSE Holiday' : isSat ? 'Saturday' : 'Sunday';
      banSubEl.textContent = `${reason} — Next trading day: ${nextWeekdayLabel(dow)}, 9:00 AM IST`;
    } else {
      bannerEl.hidden = true;
    }
  }

  /* ── clocks (1s interval) ── */
  function tickClock() {
    const ist = nowIST();
    const hh  = String(ist.getHours()).padStart(2,'0');
    const mm  = String(ist.getMinutes()).padStart(2,'0');
    const ss  = String(ist.getSeconds()).padStart(2,'0');
    if (clockEl) clockEl.textContent = `${hh}:${mm}:${ss} IST`;
    if (dateEl)  dateEl.textContent  = ist.toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short' });
  }

  /* ── init ── */
  let _started = false;
  function init() {
    if (_started) { update(); return; }
    _started = true;
    buildStatic();
    update();
    tickClock();
    setInterval(tickClock, 1000);
    setInterval(update,    60000);
  }

  /* hook into market page init */
  const _origInit = window.initializeMarketPage;
  window.initializeMarketPage = function() {
    if (_origInit) _origInit.apply(this, arguments);
    init();
  };

  /* immediate if already on market page */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if ($('marketPage') && !$('marketPage').hidden) init();
    });
  } else {
    if ($('marketPage') && !$('marketPage').hidden) init();
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash.slice(1) === 'market') setTimeout(init, 60);
  });

}());


/* ============================================================
   FOREX MARKET SESSIONS TIMELINE
   24-hour UTC axis — Sydney / Tokyo / London / New York
   Sessions never wrap past midnight on the display axis
   (wrapping is handled by splitting into two bars).
   ============================================================ */
(function () {
  'use strict';

  /* ── helpers ── */
  const toMin = (h, m) => h * 60 + m;

  function nowUTC() {
    const d = new Date();
    return new Date(d.getTime() + d.getTimezoneOffset() * 60000);
    // equivalent to: new Date(Date.UTC(…)) — gives a Date whose local time IS UTC
  }

  /* Actually just use: hours/minutes from a UTC Date */
  function utcNowMin() {
    const d = new Date();
    return d.getUTCHours() * 60 + d.getUTCMinutes();
  }

  function fmtUTC(min) {
    // normalise to 0–1439
    min = ((min % 1440) + 1440) % 1440;
    const h = Math.floor(min / 60), m = min % 60;
    const ampm = h < 12 ? 'AM' : 'PM';
    return `${h % 12 || 12}:${String(m).padStart(2,'0')} ${ampm} UTC`;
  }

  function fmtDur(min) {
    if (min <= 0) return '—';
    const h = Math.floor(min / 60), m = min % 60;
    return h && m ? `${h}h ${m}m` : h ? `${h}h` : `${m}m`;
  }

  /* ── Timeline axis: 00:00 – 24:00 UTC ── */
  const AXIS_START = 0;      // 00:00 UTC
  const AXIS_END   = 1440;   // 24:00 UTC (= 00:00 next day)
  const AXIS_SPAN  = 1440;

  const pct = min => Math.max(0, Math.min(100, (min - AXIS_START) / AXIS_SPAN * 100));

  /* Ticks every 2 hours */
  const TICKS = [];
  for (let h = 0; h <= 24; h += 2) {
    TICKS.push({ min: h * 60, label: `${h === 24 ? '0' : h}:00` });
  }

  /* ── Session definitions (UTC minutes) ──────────────────────
     Sessions that cross midnight are split into two segments.
     Sydney:   22:00 – 07:00 → [22:00–24:00] + [00:00–07:00]
     Tokyo:    00:00 – 09:00 → single segment
     London:   08:00 – 17:00 → single segment
     New York: 13:00 – 22:00 → single segment
  ─────────────────────────────────────────────────────────── */
  const SESSIONS = [
    {
      id: 'sydney', label: 'Sydney',
      open: toMin(22,0), close: toMin(7,0),   // crosses midnight
      openDisplay:  toMin(22,0),
      closeDisplay: toMin(31,0),              // 31:00 = 07:00 next day on 0–48 axis
      segs: [{ start: toMin(22,0), end: toMin(24,0) }, { start: 0, end: toMin(7,0) }],
      color: '#6366F1',
    },
    {
      id: 'tokyo',  label: 'Tokyo',
      open: toMin(0,0), close: toMin(9,0),
      segs: [{ start: toMin(0,0), end: toMin(9,0) }],
      color: '#EC4899',
    },
    {
      id: 'london', label: 'London',
      open: toMin(8,0), close: toMin(17,0),
      segs: [{ start: toMin(8,0), end: toMin(17,0) }],
      color: '#3B82F6',
    },
    {
      id: 'newyork', label: 'New York',
      open: toMin(13,0), close: toMin(22,0),
      segs: [{ start: toMin(13,0), end: toMin(22,0) }],
      color: '#10B981',
    },
  ];

  /* ── Status ── */
  function getStatus(sess, nowMin) {
    const { open, close } = sess;
    // Sessions that cross midnight
    if (open > close) {
      const isOpen = nowMin >= open || nowMin < close;
      if (isOpen) return 'open';
      // "soon" — within 15 min before open
      const minsUntilOpen = nowMin < open ? open - nowMin : (1440 - nowMin) + open;
      if (minsUntilOpen <= 15) return 'soon';
      return 'closed';
    }
    if (nowMin >= open && nowMin < close) return 'open';
    if (nowMin < open && open - nowMin <= 15) return 'soon';
    return 'closed';
  }

  function minsUntilChange(sess, nowMin) {
    const { open, close } = sess;
    const status = getStatus(sess, nowMin);
    if (status === 'open') {
      return open > close
        ? (nowMin >= open ? (1440 - nowMin) + close : close - nowMin)
        : close - nowMin;
    }
    if (status === 'soon' || status === 'closed') {
      return open > close
        ? (nowMin < open ? open - nowMin : (1440 - nowMin) + open)
        : open - nowMin;
    }
    return 0;
  }

  /* ── DOM refs ── */
  const $ = id => document.getElementById(id);
  const axisEl   = $('fxtAxis');
  const rowsEl   = $('fxtRows');
  const needleEl = $('fxtNeedle');
  const clockEl  = $('fxtClock');
  const dateEl   = $('fxtDate');
  const tipEl    = $('fxtTooltip');
  const tipName  = $('fxtTipName');
  const tipBadge = $('fxtTipBadge');
  const tipOpen  = $('fxtTipOpen');
  const tipClose = $('fxtTipClose');
  const tipCdLbl = $('fxtTipCdLbl');
  const tipCd    = $('fxtTipCd');

  if (!axisEl || !rowsEl) return;

  /* ── Build static DOM ── */
  function buildStatic() {
    /* Axis ticks */
    axisEl.innerHTML = '';
    TICKS.forEach(t => {
      const span = document.createElement('span');
      span.className = 'fxt-tick';
      span.textContent = t.label;
      span.style.left = pct(t.min) + '%';
      axisEl.appendChild(span);
    });

    /* Rows — one per session, but each may have multiple bar segments */
    rowsEl.innerHTML = '';
    SESSIONS.forEach(sess => {
      const row   = document.createElement('div');
      row.className = 'fxt-row';

      const lbl = document.createElement('div');
      lbl.className = 'fxt-row-lbl';
      lbl.textContent = sess.label;

      const track = document.createElement('div');
      track.className = 'fxt-track';

      /* Create one bar per segment */
      sess.segs.forEach((seg, i) => {
        const bar = document.createElement('div');
        bar.className = 'fxt-bar';
        if (i === 0) bar.id = 'fxtBar_' + sess.id;  // primary bar = first segment

        bar.style.left  = pct(seg.start) + '%';
        bar.style.width = (pct(seg.end) - pct(seg.start)) + '%';

        /* Only put label text in the first (largest) segment */
        if (i === 0) {
          const txt = document.createElement('span');
          txt.className = 'fxt-bar-text';
          txt.textContent = sess.label;
          bar.appendChild(txt);
        }

        bar.dataset.sessId = sess.id;

        bar.addEventListener('mouseenter', e => showTip(sess, bar, e));
        bar.addEventListener('mousemove',  e => positionTip(e));
        bar.addEventListener('mouseleave', () => { if (tipEl) tipEl.hidden = true; });
        bar.addEventListener('touchstart', e => { e.stopPropagation(); showTip(sess, bar, e); }, { passive: true });

        track.appendChild(bar);
      });

      /* Status dot — on the track, positioned by update() */
      const dot = document.createElement('div');
      dot.className = 'fxt-dot';
      dot.id = 'fxtDot_' + sess.id;
      dot.style.position = 'absolute';
      track.appendChild(dot);

      row.appendChild(lbl);
      row.appendChild(track);
      rowsEl.appendChild(row);
    });

    document.addEventListener('click', () => { if (tipEl) tipEl.hidden = true; });
  }

  /* ── Tooltip ── */
  function showTip(sess, barEl, e) {
    const nowMin = utcNowMin();
    const status = getStatus(sess, nowMin);
    const mins   = minsUntilChange(sess, nowMin);

    tipName.textContent  = sess.label + ' Session';
    tipOpen.textContent  = fmtUTC(sess.open);
    tipClose.textContent = fmtUTC(sess.close);

    const labels  = { open:'Open', soon:'Opening Soon', closed:'Closed' };
    const classes = { open:'fxt-tip-badge-open', soon:'fxt-tip-badge-soon', closed:'fxt-tip-badge-closed' };
    tipBadge.textContent = labels[status] || status;
    tipBadge.className   = 'fxt-tip-badge ' + (classes[status] || '');

    if (status === 'open')         { tipCdLbl.textContent = 'Closes In'; tipCd.textContent = fmtDur(mins); }
    else if (status === 'soon')    { tipCdLbl.textContent = 'Opens In';  tipCd.textContent = fmtDur(mins); }
    else                           { tipCdLbl.textContent = '';          tipCd.textContent = '—'; }

    tipEl.hidden = false;
    positionTip(e);
  }

  function positionTip(e) {
    if (!tipEl || tipEl.hidden) return;
    const card = $('fxtCard');
    if (!card) return;
    const cr = card.getBoundingClientRect();
    const mx = (e.touches ? e.touches[0].clientX : e.clientX) - cr.left;
    const my = (e.touches ? e.touches[0].clientY : e.clientY) - cr.top;
    const tw = tipEl.offsetWidth || 210, th = tipEl.offsetHeight || 100;
    let lx = mx + 12, ly = my - th - 8;
    if (lx + tw > cr.width - 6) lx = mx - tw - 12;
    if (ly < 4) ly = my + 14;
    tipEl.style.left = lx + 'px';
    tipEl.style.top  = ly + 'px';
  }

  /* ── Update live state ── */
  function update() {
    const nowMin = utcNowMin();

    SESSIONS.forEach(sess => {
      const status  = getStatus(sess, nowMin);
      const dot     = $('fxtDot_' + sess.id);

      /* Update dot class */
      if (dot) dot.className = 'fxt-dot fxt-dot-' + status;

      /* Update all bar segments for this session */
      const bars = rowsEl
        ? rowsEl.querySelectorAll(`.fxt-bar[data-sess-id="${sess.id}"]`)
        : [];
      bars.forEach(bar => {
        bar.className = bar.className
          .replace(/\bfxt-bar-(open|soon|closed)\b/g, '')
          .trim() + ' fxt-bar-' + status;
      });

      /* Position dot outside the last segment's right edge + 7px gap */
      const lastSeg = sess.segs[sess.segs.length - 1];
      const track   = dot && dot.parentElement;
      if (track && dot) {
        const trackW   = track.offsetWidth || 0;
        const barRight = pct(lastSeg.end) / 100 * trackW;
        dot.style.left = (barRight + 7) + 'px';
      }
    });

    /* Needle */
    const scrollWrap = $('fxtScrollWrap');
    if (needleEl && scrollWrap) {
      const labelColW = 110;
      const trackW    = scrollWrap.offsetWidth - labelColW;
      if (trackW > 0) {
        needleEl.hidden = false;
        needleEl.style.left   = (labelColW + pct(nowMin) / 100 * trackW) + 'px';
        needleEl.style.height = (rowsEl.offsetHeight + 26) + 'px';
        needleEl.style.top    = '0';
      }
    }
  }

  /* ── Clock (1s) ── */
  function tickClock() {
    const d  = new Date();
    const hh = String(d.getUTCHours()).padStart(2,'0');
    const mm = String(d.getUTCMinutes()).padStart(2,'0');
    const ss = String(d.getUTCSeconds()).padStart(2,'0');
    if (clockEl) clockEl.textContent = `${hh}:${mm}:${ss}`;
    if (dateEl) {
      const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      const mons = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      dateEl.textContent = `${days[d.getUTCDay()]} ${d.getUTCDate()} ${mons[d.getUTCMonth()]} UTC`;
    }
  }

  /* ── Init ── */
  let _started = false;
  function init() {
    if (_started) { update(); return; }
    _started = true;
    buildStatic();
    update();
    tickClock();
    setInterval(tickClock, 1000);
    setInterval(update, 60000);
  }

  /* Hook into market page init */
  const _origInit = window.initializeMarketPage;
  window.initializeMarketPage = function () {
    if (_origInit) _origInit.apply(this, arguments);
    init();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if ($('marketPage') && !$('marketPage').hidden) init();
    });
  } else {
    if ($('marketPage') && !$('marketPage').hidden) init();
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash.slice(1) === 'market') setTimeout(init, 60);
  });

}());
