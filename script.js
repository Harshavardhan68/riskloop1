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

  // Hide all pages
  homePage.hidden = true;
  marketPage.hidden = true;
  calculatorPage.hidden = true;
  strategiesPage.hidden = true;
  portfolioPage.hidden = true;
  journalPage.hidden = true;
  aboutPage.hidden = true;
  calculatorDisclaimer.hidden = true;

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
      foCalculator.hidden = true;
      break;
    case 'calculator-fo':
      calculatorPage.hidden = false;
      calculatorDisclaimer.hidden = false;
      stockCalculator.hidden = true;
      foCalculator.hidden = false;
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
      foCalculator.hidden = true;
  }

  // Update active nav tab
  const isCalculatorPage = pageName === 'calculator-stock' || pageName === 'calculator-fo';
  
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

  /* ------ Screenshot preview ------ */
  function initScreenshotPreview() {
    const input    = dom('jtfScreenshot');
    const preview  = dom('jtfPreviewImg');
    const idle     = dom('jtfUploadIdle');
    const removeBtn = dom('jtfRemoveImg');

    function clearPreview() {
      preview.hidden = true;
      preview.src = '';
      idle.hidden = false;
      removeBtn.hidden = true;
      input.value = '';
    }

    input.addEventListener('change', () => {
      const file = input.files[0];
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        preview.src = e.target.result;
        preview.hidden = false;
        idle.hidden = true;
        removeBtn.hidden = false;
      };
      reader.readAsDataURL(file);
    });

    removeBtn.addEventListener('click', clearPreview);

    // Drag-and-drop on the zone
    const zone = dom('jtfUploadZone');
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('jtf-upload-drag');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('jtf-upload-drag'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('jtf-upload-drag');
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        const dt = new DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        input.dispatchEvent(new Event('change'));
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
    if (!dom('jtfSetup').value) {
      showFieldErr('jtfSetupErr', 'Select a trade setup.'); valid = false;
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
    dom('jtfInstrType').value = '';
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
