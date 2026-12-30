const $ = id => document.getElementById(id);
const FRAMES = { "1m": ["M1", "1"], "5m": ["M5", "5"], "15m": ["M15", "15"], "30m": ["M30", "30"], "1h": ["H1", "60"], "4h": ["H4", "240"], "1d": ["D", "D"], "1w": ["W", "W"] };
const LANGS = { uz: ["UZ", "O'zbekcha"], ru: ["RU", "Русский"], en: ["EN", "English"], kaa: ["QQ", "Qaraqalpaqsha"] };
// Windows bayroq emojilarini chizmaydi, shuning uchun ular shu yerda: [rang, shakl]
const MOON = [["#fff", "M8.200 4.200a2.700 2.700 0 1 0 0 4.900 2.300 2.300 0 1 1 0-4.900z"]], star = (x, y) => ["#fff", `M${x} ${y - .75}l.45.95 1 .1-.75.7.2 1-.9-.5-.9.5.2-1-.75-.7 1-.1z`];
const FLAGS = {
  uz: [["#0099b5", "M0 0h24v8H0z"], ["#ce1126", "M0 7.500h24v9H0z"], ["#fff", "M0 8.200h24v7.600H0z"], ["#1eb53a", "M0 16.500h24V24H0z"], ...MOON, star(11.5, 7), star(14, 7), star(16.5, 7), star(14, 4.6), star(16.5, 4.6)],
  ru: [["#fff", "M0 0h24v8H0z"], ["#0039a6", "M0 8h24v8H0z"], ["#d52b1e", "M0 16h24v8H0z"]],
  en: [["#012169", "M0 0h24v24H0z"], ["#fff", "M0 3 3 0l21 21-3 3zM21 0l3 3L3 24l-3-3z"], ["#c8102e", "M0 1.300 1.300 0 24 22.700 22.700 24zM22.700 0 24 1.300 1.300 24 0 22.700z"], ["#fff", "M8.500 0h7v24h-7zM0 8.500h24v7H0z"], ["#c8102e", "M10 0h4v24h-4zM0 10h24v4H0z"]],
  kaa: [["#0099b5", "M0 0h24v8H0z"], ["#fff", "M0 7h24v10H0z"], ["#ce1126", "M0 7.700h24v8.600H0z"], ["#fff", "M0 8.300h24v7.400H0z"], ["#ffd100", "M0 9h24v6H0z"], ["#1eb53a", "M0 17h24v7H0z"], ...MOON, star(11.5, 6), star(14, 6), star(16.5, 6), star(12.7, 3.8), star(15.3, 3.8)],
};
const BIG = ["4h", "1d", "1w"];
const CITIES = [["sydney", "Australia/Sydney", 151, -34], ["tokyo", "Asia/Tokyo", 140, 36], ["london", "Europe/London", 0, 51], ["newyork", "America/New_York", -74, 41]];
const LAND = "0000000007f1fffe00000000000000000000,00000001ffc7ffff00000000000180000000,000000ffffe1ffff00000000003ff8000000,0000003e20f07ffe000000003fffffff0000,01ffff003c181ff80000f800fffffffffffc,07fffffffe041fc00007ffffffffffffffff,07fffffff8000f80c01fbffffffffffffffe,03ffffffe0100300003f7fffffffffffffe0,00607fffe07c0000003e7fffffffffffff80,00001ffff07e0000020cffffffffffff0380,00000ffffeff80000d1ffffffffffffc0300,000007ffffff8000037fffffffffffff0000,000003fffffc000001ffffffffffffff0000,000003fffffc000001fffffffffffffe0000,000003fffff8000000fffffffffffffc0000,000003ffffe000000f86fffffffffff08000,000001ffffc000000f02dfffffffffe08000,000000ffffc0000004100fffffffffa30000,0000007fff80000007fc03ffffffff840000,0000007fff0000000fff03ffffffff000000,0000003ff10000000ffffbf7ffffff000000,0000001f800000001ffffff1ffffff000000,00000007800000003ffffdfe3ffffe000000,00000003800000007ffffffe0ff7f0000000,00000001d80000007ffffefc07c3e0000000,00000000780000007fffff780781e0800000,000000001e0000003fffffe00301e0800000,00000000061000003fffffe0030160400000,0000000001ff00001ffffff0000100400000,00000000007fc0000fffffe0000000000000,0000000000ffe000000fffc0000206000000,0000000000fff000000fffc000010e000000,0000000000fff800000fff8000008ec00000,0000000000ffff00000fff00000044878000,0000000000ffffc00007ff0000000003c000,0000000000ffff800007ff0000000c00e000,00000000007fff800007ff00000000000000,00000000007fff000007ff000000001e8000,00000000001fff000007ff100000003ec000,00000000000fff000007fe30000000ffc000,00000000000fff000007fc20000003ffe000,00000000000ffe000003fc20000003fff000,00000000000ff8000003f800000003fff800,00000000001ff0000003f800000003fff800,00000000001fe0000001f000000003fff800,00000000001fe0000001e00000000303f000,00000000001fc0000000000000000000f004,00000000001f000000000000000000000002,00000000001e000000000000000000000004,00000000003c000000000000000000000000,000000000038000000000000000000000000,000000000038000000000000000000000000,000000000038000000000000000000000000,000000000000000000000000000000000000".split(",");
const ICONS = {
  signal: "M3 17l5-6 4 4 8-10M15 5h5v5", chart: "M7 4v3M7 16v4M4.500 7h5v9h-5zM17 3v4M17 14v6M14.500 7h5v7h-5z",
  journal: "M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6zM6 3v18M10 8h5M10 12h5", lab: "M9 3h6M10 3v6L5 18a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8", market: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" };
const RULES = { trend: { n: 200 }, cross: { fast: 20, slow: 50 }, rsi: { n: 30 }, breakout: { n: 20 }, touch: { n: 50 }, engulf: {}, fvg: {}, order_block: {}, sweep: {}, london: {}, newyork: {} };
const store = (k, v) => v === undefined ? localStorage.getItem("ne." + k) : localStorage.setItem("ne." + k, v);
const saved = (k, fallback) => { try { return JSON.parse(store(k)) ?? fallback; } catch { return fallback; } };
const state = { symbol: store("symbol") || "EURUSD", frame: FRAMES[store("frame")] ? store("frame") : "4h", lang: TEXT[store("lang")] ? store("lang") : "uz", view: "signal", book: "site",
  chart: store("chart") || "own", zones: store("zones") !== "0", turn: 0, data: null, board: null, overview: null, journal: null, macro: null, lab: null, fund: null, news: null, newsTab: "pair", newsCount: 12, frames: {}, shots: [], saved: null, shotCount: 12, drawn: "" };

/* Yordamchilar */
const t = (key, args = {}) => TEXT[state.lang][key].replace(/{(\w+)}/g, (_, k) => args[k]);
const say = v => v === "KUTISH" ? t("wait") : v;
const word = side => side > 0 ? "BUY" : "SELL";
const signed = (v, d = 2) => (v < 0 ? "−" : "+") + Math.abs(v).toFixed(d);
const money = v => (v < 0 ? "−$" : "+$") + Math.abs(v).toFixed(2);
const tone = v => v < 0 ? "down" : "up";
const two = n => String(n).padStart(2, "0");
const local = iso => new Date(iso.endsWith("Z") ? iso : iso + "Z");
const day = iso => { const d = local(iso); return `${two(d.getDate())}.${two(d.getMonth() + 1)}.${d.getFullYear()}`; };
const clock = iso => { const d = local(iso); return `${two(d.getDate())}.${two(d.getMonth() + 1)}, ${two(d.getHours())}:${two(d.getMinutes())}`; };
const neat = v => Number(v.toPrecision(v > 1000 ? 7 : 6)).toString();
const riskMoney = () => (+$("balance").value || 10000) * (+$("risk").value || .5) / 100;
function el(tag, text, cls, ...kids) { const n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; n.append(...kids); return n; }
function svg(tag, attrs, ...kids) { const n = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const k in attrs) n.setAttribute(k, attrs[k]); n.append(...kids); return n; }
function button(text, cls, act) { const b = el("button", text, cls); b.type = "button"; b.onclick = act; return b; }
const card = (title, ...kids) => el("section", null, "card", ...(title ? [el("h2", title)] : []), ...kids);
let noteTimer;
function note(text) { $("note").hidden = true; void $("note").offsetWidth; $("note").textContent = text; $("note").hidden = false; clearTimeout(noteTimer); noteTimer = setTimeout(() => $("note").hidden = true, 6000); }

/* Suriladigan shisha */
function slide(box) { const on = box.querySelector("[aria-pressed=true]"); if (on && on.offsetWidth) { box.style.setProperty("--l", on.offsetLeft + "px"); box.style.setProperty("--w", on.offsetWidth + "px"); } }
function segment(box, items, active, choose) {
  if (box.children.length !== items.length) box.replaceChildren(...items.map(() => button("", "", null)));
  items.forEach(([key, label, icon], i) => { const b = box.children[i]; b.replaceChildren(...(icon ? [svg("svg", { viewBox: "0 0 24 24", "aria-hidden": true }, svg("path", { d: icon }))] : []), label);
    b.setAttribute("aria-pressed", key === active); b.onclick = () => { for (const x of box.children) x.setAttribute("aria-pressed", x === b); slide(box); choose(key); }; });
  slide(box);
}
addEventListener("pointermove", glint, { passive: true }); addEventListener("pointerdown", glint, { passive: true });
function glint(e) { const b = e.target.closest?.(".btn"); if (b) { const r = b.getBoundingClientRect(); b.style.setProperty("--x", e.clientX - r.left + "px"); b.style.setProperty("--y", e.clientY - r.top + "px"); } }

async function api(path, body) {
  let reply;
  try { reply = await fetch(path, body === undefined ? undefined : { method: "POST", body: body instanceof Blob ? body : JSON.stringify(body) }); } catch { throw new Error(t("e_stopped")); }
  const data = await reply.json();
  if (!reply.ok) throw new Error(TEXT[state.lang]["e_" + data.code] ? t("e_" + data.code, data.args) : data.error);
  return data;
}
const ask = (symbol, frame = state.frame) => api("/api/analyze?" + new URLSearchParams({ symbol, frame, balance: $("balance").value || 10000, risk: $("risk").value || 0.5 }));

/* Bo'limlar */
function show(view) {
  state.view = view;
  document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== "v-" + view);
  renderTabs(); scrollTo(0, 0);
  if (view === "journal") { renderBook(); loadJournal(); }
  if (view === "lab") loadShots();
  if (view === "chart") { renderPairs($("cpairs")); slide($("cframes")); slide($("charts")); drawChart(); }
  if (view === "market") { drawWorld(); renderMarket(); loadMacro(); loadFund(); loadNews(); }
  if (view === "signal") { drawCandles(false); slide($("frames")); }
}
const renderTabs = () => segment($("tabs"), Object.keys(ICONS).map(k => [k, t("tab_" + k), ICONS[k]]), state.view, show);

/* Signal */
async function analyze(symbol = state.symbol, quiet = false) {
  const turn = ++state.turn;
  if (!quiet) $("hero").classList.add("loading");
  try {
    const d = await ask(symbol); if (turn !== state.turn) return;
    const fresh = !state.data || state.data.symbol !== d.symbol || state.data.frame !== d.frame;
    if (!state.data || state.data.symbol !== d.symbol) state.frames = {};
    Object.assign(state, { symbol: d.symbol, data: d }); state.frames[d.frame] = d; store("symbol", d.symbol); store("frame", d.frame);
    render(fresh); drawChart(); if (fresh) loadFrames(); if (state.view === "market" && state.fund?.symbol !== d.symbol) loadFund();
  } catch (error) { if (turn === state.turn && !quiet) { note(error.message); if (!state.data) $("why").textContent = error.message; } }
  finally { if (turn === state.turn) $("hero").classList.remove("loading"); }
}
function reason(d) {
  const lean = d.strength >= 15 ? t("lean", { side: word(d.side), n: d.strength }) : t("unclear"), out = [];
  if (d.news.blocking) out.push(t("news_block", { title: d.news.blocking }), lean);
  else if (d.verdict === "KUTISH") out.push(t("weak"), lean); else out.push(t("strong", { n: d.strength }));
  if (!d.market_open) out.push(t("closed"));
  const far = v => Math.abs(v - d.levels.entry).toFixed(d.digits);
  if (d.futures) out.push(t("futures", { stop: far(d.levels.stop), target: far(d.levels.target) }));
  return out.join(" ");
}
function render(fresh) {
  const d = state.data; if (!d) return;
  const price = v => v.toFixed(d.digits), L = d.levels, side = word(d.side), live = d.verdict !== "KUTISH";
  document.title = `${say(d.verdict)} ${d.symbol} ${price(d.price)}`;
  if (document.activeElement !== $("symbol")) $("symbol").value = d.symbol;
  $("hero").dataset.v = d.verdict; $("name").textContent = `${d.symbol}, ${FRAMES[d.frame][0]}`; $("price").textContent = price(d.price);
  $("word").textContent = say(d.verdict); $("word").classList.toggle("long", say(d.verdict).length > 4); $("why").textContent = reason(d);
  $("agree").hidden = !(state.overview?.strong.includes(d.symbol) && BIG.includes(d.frame));
  $("side").textContent = side; $("side").className = `side ${side}${live ? "" : " maybe"}`;
  $("state").textContent = t(live ? "plan_on" : "plan_wait"); $("state").className = "state" + (live ? " on" : ""); labButton(); if (state.view === "chart") renderPairs($("cpairs")); $("lots").textContent = L.lots ? L.lots.toFixed(2) : "< 0.01";
  $("earn").replaceChildren(...earn(L));
  const top = Math.max(L.stop, L.target), span = Math.abs(L.stop - L.target), at = v => 6 + (top - v) / span * 88;
  const zone = (a, b, cls) => { const z = el("div", null, "zone " + cls); z.style.top = Math.min(at(a), at(b)) + "%"; z.style.height = Math.abs(at(a) - at(b)) + "%"; return z; };
  const rung = (key, v) => { const name = el("b", t(key)); if (key === "entry") name.append(el("em", side, side)); const r = el("div", null, "rung", el("span", null, "", name, el("strong", price(v)))); r.style.top = at(v) + "%"; return r; };
  $("ladder").replaceChildren(zone(L.entry, L.target, "gain"), zone(L.entry, L.stop, "loss"), rung("target", L.target), rung("entry", L.entry), rung("stop", L.stop));
  $("glance").replaceChildren(...figures([["day_change", d.change === null ? "0%" : signed(d.change) + "%", tone(d.change)], ["g_strength", d.strength + "/100"],
    ["g_win", d.history.trades ? Math.round(d.history.win_rate * 100) + "%" : "0"], ["g_rr", "1 : 1.5"]]));
  $("technical").replaceChildren(...scale(d.technical.score), el("p", t(d.technical.strategy), "soft"), el("ul", null, "facts", ...d.technical.facts.map(f =>
    el("li", null, "", el("span", f.side > 0 ? "▲" : f.side < 0 ? "▼" : "", f.side > 0 ? "up" : "down"), el("span", t(f.code, f))))));
  const F = d.fundamental;
  $("fundamental").replaceChildren(...(F.score === null ? [el("p", t("no_rates"), "soft")] : [...scale(F.score), ...F.rates.map(r =>
    el("div", null, "rate", el("span", t("rate", r)), el("small", t("six", { change: signed(r.change) }), "soft"), el("b", r.now.toFixed(2) + "%")))]),
    ...(F.bias ? [el("p", t(F.bias > 0 ? "bias_up" : "bias_down"), "soft")] : []), button(t("full_fund"), "btn small more", () => show("market")));
  renderHistory(d); renderFrames(); renderTicker(); if (fresh) drawCandles(true);
}
const earn = L => [el("div", null, "", el("small", t("if_target")), el("b", money(L.profit), tone(L.profit))), el("div", null, "", el("small", t("if_stop")), el("b", money(-L.loss), "down")), ...(L.lots ? [] : [el("p", t("min_lot"))])];
const figures = rows => rows.map(([key, value, cls]) => el("div", null, "", el("dt", t(key)), el("dd", value, cls)));
function bar(score) { const pin = el("i"); pin.style.left = (score + 100) / 2 + "%"; return el("div", null, "scale", pin); }
const scale = score => [bar(score), el("div", null, "ends", el("span", "SELL"), el("span", (score > 0 ? "+" : "") + score), el("span", "BUY"))];
function track(v, most, plain) { const f = el("i"), w = Math.min(Math.abs(v) / most, 1) * 50; f.style.cssText = `width:${w}%;left:${v < 0 ? 50 - w : 50}%;background:${v < 0 && !plain ? "linear-gradient(90deg,#f4705a,#8c3a2c)" : "linear-gradient(90deg,#c98d31,#f6d58c)"}`; return el("div", null, "track", f); }
let fills = 0;
function curve(values, title, split) {
  const W = 900, H = 230, lo = Math.min(0, ...values), hi = Math.max(0, ...values), px = i => i / Math.max(values.length - 1, 1) * (W - 96), py = v => 12 + (hi - v) / (hi - lo || 1) * (H - 24);
  const line = values.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(""), end = values.at(-1), id = "fill" + ++fills;
  const label = v => { const n = svg("text", { x: W - 84, y: py(v) + 5, fill: "#bbb0a0", "font-size": 16 }); n.textContent = v === 0 ? "$0" : money(v).replace(/\.\d+$/, ""); return n; };
  return svg("svg", { class: "curve", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": `${title}: ${money(end)}` },
    svg("defs", {}, svg("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, svg("stop", { "stop-color": "#dba648", "stop-opacity": .5 }), svg("stop", { offset: 1, "stop-color": "#dba648", "stop-opacity": 0 }))),
    svg("path", { d: `${line}L${px(values.length - 1)} ${H}L0 ${H}Z`, fill: `url(#${id})` }), svg("line", { x1: 0, x2: W - 96, y1: py(0), y2: py(0), stroke: "#7a684c", "stroke-dasharray": "3 6" }),
    ...(split ? [svg("line", { x1: px(split), x2: px(split), y1: 0, y2: H, stroke: "#f8dda0", "stroke-dasharray": "2 5" })] : []),
    svg("path", { d: line, fill: "none", stroke: "#f3cd7f", "stroke-width": 2.5, "stroke-linejoin": "round" }), svg("circle", { cx: px(values.length - 1), cy: py(end), r: 5, fill: "#fff2cd" }), label(end), ...(Math.abs(py(0) - py(end)) > 20 ? [label(0)] : []));
}
function renderHistory(d) {
  const h = d.history, since = day(h.since); if (!h.trades) return $("history").replaceChildren(el("p", t("no_trades", { since }), "soft"));
  const risk = d.levels.risk_money, avg = h.avg_r * risk, ring = 2 * Math.PI * 50;
  const donut = el("div", null, "donut", svg("svg", { viewBox: "0 0 124 124" }, svg("circle", { cx: 62, cy: 62, r: 50, fill: "none", stroke: "#3a2f21", "stroke-width": 15 }),
    svg("circle", { cx: 62, cy: 62, r: 50, fill: "none", stroke: "url(#g1)", "stroke-width": 15, "stroke-dasharray": `${ring * h.win_rate} ${ring}`, transform: "rotate(-90 62 62)" })), el("b", Math.round(h.win_rate * 100) + "%"));
  $("history").replaceChildren(curve(h.curve.map(v => v * risk), t("history_title")), el("div", null, "sum", donut, el("div", null, "", el("p", money(avg), "big " + tone(avg)), el("p", t("per_trade", { risk: risk.toFixed(0) }), "soft")),
    el("dl", null, "", el("dt", t("trades")), el("dd", h.trades), el("dt", t("losing")), el("dd", h.losing_streak))), el("p", t("history_note", { since }), "soft"));
}
async function loadFrames() {
  const symbol = state.symbol, queue = Object.keys(FRAMES).filter(f => !state.frames[f]);
  const work = async () => { for (let f; symbol === state.symbol && (f = queue.shift());) try { const d = await ask(symbol, f); if (symbol === state.symbol) { state.frames[f] = d; renderFrames(); } } catch { /* qator bo'sh qoladi */ } };
  await Promise.all([work(), work()]);
}
function renderFrames() {
  $("allframes").replaceChildren(...Object.keys(FRAMES).map(f => { const d = state.frames[f], b = button(null, "", () => { setFrame(f); analyze(); });
    b.append(el("span", FRAMES[f][0]), d ? bar(d.side * d.strength) : el("span"), el("strong", d ? say(d.verdict) : "", d?.verdict)); return b; }));
}
function renderTicker() {
  if (!state.board) return;
  $("ticker").replaceChildren(...state.board.watch.map(w => {
    const call = w.symbol === state.symbol ? state.data?.verdict : state.overview?.markets[w.symbol]?.[state.frame]?.verdict, b = button(null, "", () => { if (state.view === "journal") show("signal"); analyze(w.symbol); });
    b.append(el("b", w.symbol), el("em", call && call !== "KUTISH" ? call : "", call), el("small", w.price.toFixed(w.digits) + " ", "", el("span", (w.change < 0 ? "▼" : "▲") + Math.abs(w.change).toFixed(2) + "%", tone(w.change))));
    b.setAttribute("aria-current", w.symbol === state.symbol); return b;
  }));
}
function setFrame(frame) { state.frame = frame; for (const box of [$("frames"), $("cframes")]) segment(box, Object.keys(FRAMES).map(f => [f, FRAMES[f][0]]), frame, f => { setFrame(f); analyze(); }); renderTicker(); }
function renderPairs(box) {  // mashhur juftliklar va hozir tanlangani
  const names = [...new Set([...(state.board?.watch.map(w => w.symbol) || []), state.symbol])];
  box.replaceChildren(...names.map(n => { const b = button(n, "btn small", () => { state.symbol = n; for (const x of box.children) x.setAttribute("aria-pressed", x === b); analyze(n); if (state.view === "market") loadFund(); }); b.setAttribute("aria-pressed", n === state.symbol); return b; }));
}

/* Grafik */
let own;
const LOOKS = { gold: ["#f0c566", "#8a5a24", "#f8dda0"], classic: ["#26a69a", "#ef5350", "#9db7ff"], blue: ["#5aa9ff", "#e9eef7", "#ffd166"], mono: ["#ffffff", "#5c6470", "#f0c566"] };
const DEFAULTS = { up: LOOKS.gold[0], down: LOOKS.gold[1], price: LOOKS.gold[2],
  averages: [{ on: true, type: "EMA", n: 200, color: "#d9d3c7" }, { on: false, type: "EMA", n: 50, color: "#5aa9ff" }, { on: false, type: "SMA", n: 20, color: "#ff8fd0" }],
  alligator: { on: false, jaw: "#4d8dff", teeth: "#ff5a52", lips: "#4ddb7f" }, rsi: { on: false, n: 14, color: "#c79bff" } };
const set = { ...structuredClone(DEFAULTS), ...saved("chartset", {}) };
function paintChart() { own?.series.applyOptions({ upColor: set.up, borderUpColor: set.up, wickUpColor: set.up, downColor: set.down, borderDownColor: set.down, wickDownColor: set.down, priceLineColor: set.price }); own?.lines[1]?.applyOptions({ color: set.price }); }
function drawIndicators() {
  if (!own?.rows) return; const LC = LightweightCharts, legend = [], digits = state.data.digits;
  own.extra.forEach(s => own.chart.removeSeries(s)); own.extra = [];
  const add = (color, data, pane = 0, more = {}) => { const s = own.chart.addSeries(LC.LineSeries, { color, lineWidth: 2, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false, ...(pane ? {} : { autoscaleInfoProvider: () => null }), ...more }, pane); s.setData(data); own.extra.push(s); return s; };
  const label = (color, name, data, d) => { const n = el("span", `${name} ${data.at(-1).value.toFixed(d)}`); n.style.color = color; legend.push(n); };
  for (const m of set.averages) if (m.on) { const data = Indicators.average(own.rows, m.type, m.n); if (data.length) { add(m.color, data); label(m.color, `${m.type} ${m.n}`, data, digits); } }
  if (set.alligator.on) { const a = Indicators.alligator(own.rows, MINUTES[own.frame] * 60); for (const k of ["jaw", "teeth", "lips"]) if (a[k].length) { add(set.alligator[k], a[k]); label(set.alligator[k], t("al_" + k), a[k], digits); } }
  $("chart").classList.toggle("tall", set.rsi.on);
  if (set.rsi.on) {
    const data = Indicators.rsi(own.rows, set.rsi.n); if (data.length) {
      const s = add(set.rsi.color, data, 1, { lastValueVisible: true, priceFormat: { type: "price", precision: 1, minMove: .1 }, autoscaleInfoProvider: () => ({ priceRange: { minValue: 10, maxValue: 90 } }) });
      for (const price of [30, 70]) s.createPriceLine({ price, color: "rgba(255,236,200,.4)", lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: "" });
      const [main, low] = own.chart.panes(); main.setStretchFactor(3.4); low?.setStretchFactor(1); label(set.rsi.color, `RSI ${set.rsi.n}`, data, 1);
    }
  }
  own.legend.replaceChildren(...legend);
}
function openSettings() {
  const box = $("box"), keep = () => { store("chartset", JSON.stringify(set)); paintChart(); drawIndicators(); };
  const swatch = (get, put, mini) => { const i = el("input", null, "swatch" + (mini ? " mini" : "")); i.type = "color"; i.value = get(); i.oninput = () => { put(i.value); keep(); }; return i; };
  const colors = el("div", null, "colors", ...[["up", "set_up"], ["down", "set_down"], ["price", "set_price"]].map(([k, name]) => el("label", null, "", swatch(() => set[k], v => { set[k] = v; looks(); }), el("span", t(name)))));
  const seg = el("div", null, "seg"), looks = () => segment(seg, Object.keys(LOOKS).map(k => [k, t("look_" + k)]), Object.keys(LOOKS).find(k => LOOKS[k].join() === [set.up, set.down, set.price].join()), k => { [set.up, set.down, set.price] = LOOKS[k]; colors.querySelectorAll("input").forEach((i, n) => i.value = LOOKS[k][n]); keep(); });
  const number = (o, low, high) => { const i = el("input"); Object.assign(i, { type: "number", min: low, max: high, value: o.n, inputMode: "numeric" }); i.onchange = () => { o.n = Math.min(high, Math.max(low, Math.round(+i.value) || o.n)); i.value = o.n; keep(); }; return el("label", t("set_period"), "", i); };
  const block = (name, o, ...knobs) => { const on = el("input", null, "switch"), row = el("div", null, "knobs", ...knobs); on.type = "checkbox"; on.checked = o.on; row.hidden = !o.on; on.onchange = () => { o.on = on.checked; row.hidden = !o.on; row.querySelectorAll(".seg").forEach(slide); keep(); }; return el("div", null, "ind", el("label", name, "", on), row); };
  const kinds = m => { const s = el("div", null, "seg"); segment(s, [["EMA", "EMA"], ["SMA", "SMA"]], m.type, k => { m.type = k; keep(); }); return s; };
  $("boxform").replaceChildren(el("h2", t("set_title")), seg, colors, el("h3", t("set_ind")),
    ...set.averages.map((m, i) => block(`Moving Average ${i + 1}`, m, kinds(m), number(m, 2, 400), swatch(() => m.color, v => m.color = v, true))),
    block("Alligator", set.alligator, ...["jaw", "teeth", "lips"].map(k => el("label", t("al_" + k), "", swatch(() => set.alligator[k], v => set.alligator[k] = v, true)))),
    block("RSI", set.rsi, number(set.rsi, 2, 100), swatch(() => set.rsi.color, v => set.rsi.color = v, true)),
    el("div", null, "acts", button(t("set_reset"), "btn", () => { Object.assign(set, structuredClone(DEFAULTS)); keep(); openSettings(); }), button(t("done"), "btn tint", () => box.close())));
  $("boxform").onsubmit = e => { e.preventDefault(); box.close(); }; box.className = "sets"; if (!box.open) box.showModal(); looks(); box.querySelectorAll(".seg").forEach(slide);
}
$("gear").onclick = openSettings; $("tochart").onclick = () => show("chart");
$("box").addEventListener("pointerdown", e => { if (e.target === $("box") && $("box").className) $("box").close(); });  // tashqarisiga bosilsa yopiladi
class Zones {
  constructor() { this.list = []; }
  attached({ chart, series, requestUpdate }) { Object.assign(this, { chart, series, requestUpdate }); }
  updateAllViews() {}
  paneViews() { return [{ zOrder: () => "bottom", renderer: () => ({ draw: target => target.useMediaCoordinateSpace(({ context: g, mediaSize }) => {
    const names = [];
    for (const z of this.list) {
      const x = Math.max(this.chart.timeScale().timeToCoordinate(z.start) ?? 0, 0), a = this.series.priceToCoordinate(z.top), b = this.series.priceToCoordinate(z.bottom); if (a === null || b === null) continue;
      const color = z.side > 0 ? "69,211,148" : "244,112,90";
      if (z.kind === "liq") { g.strokeStyle = `rgba(${color},.8)`; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(x, a); g.lineTo(mediaSize.width, a); g.stroke(); g.setLineDash([]); }
      else { g.fillStyle = `rgba(${color},${z.kind === "ob" ? .24 : .13})`; g.fillRect(x, a, mediaSize.width - x, Math.max(b - a, 2)); }
      if (names.some(([u, v]) => Math.abs(u - x) < 76 && Math.abs(v - a) < 14)) continue; names.push([x, a]);  // yozuvlar ustma-ust tushmasin
      g.fillStyle = `rgba(${color},1)`; g.font = "12px Manrope"; g.fillText({ fvg: "FVG", ob: "Order block", liq: "Liquidity" }[z.kind], x + 5, a - 4);
    }
  }) }) }]; }
}
async function drawChart() {
  const d = state.data; if (!d || state.view !== "chart") return;
  const key = [state.chart, d.symbol, d.frame, state.lang].join(), again = key === state.drawn; state.drawn = key;
  $("gear").hidden = $("zones").hidden = $("zonesnote").hidden = state.chart !== "own"; if (!state.zones) $("zonesnote").hidden = true;
  if (state.chart === "tv") { own = null; $("chart").classList.remove("tall"); if (!again) drawWidget(d); return; }
  let data; try { data = await api("/api/bars?" + new URLSearchParams({ symbol: d.symbol, frame: d.frame })); } catch (error) { if (!again) $("chart").replaceChildren(el("p", error.message, "soft")); return; }
  if (key !== state.drawn) return;
  state.barStart = data.bars.at(-1)[0];
  const shift = s => s - new Date(s * 1000).getTimezoneOffset() * 60;
  if (!own || !again) {
    const box = el("div"); $("chart").replaceChildren(box);
    const LC = LightweightCharts, chart = LC.createChart(box, { autoSize: true, layout: { background: { color: "transparent" }, textColor: "#bbb0a0", fontFamily: "Manrope", fontSize: 13 },
      grid: { vertLines: { color: "rgba(255,236,200,.05)" }, horzLines: { color: "rgba(255,236,200,.05)" } }, crosshair: { mode: 0 }, rightPriceScale: { borderVisible: false }, timeScale: { borderVisible: false, timeVisible: !["1d", "1w"].includes(d.frame), rightOffset: 6 } });
    const series = chart.addSeries(LC.CandlestickSeries, { upColor: "#f0c566", borderUpColor: "#ffe2a0", wickUpColor: "#f0c566", downColor: "#3a2a17", borderDownColor: "#b07a35", wickDownColor: "#b07a35", priceFormat: { type: "price", precision: data.digits, minMove: 10 ** -data.digits } });
    const zones = new Zones();
    series.attachPrimitive(zones); own = { chart, series, zones, lines: [], extra: [], legend: el("div", null, "legend") }; $("chart").append(own.legend);
  }
  const rows = data.bars.map(([time, open, high, low, close]) => ({ time: shift(time), open, high, low, close })); own.series.setData(rows); own.rows = rows;
  Object.assign(own, { last: { ...rows.at(-1) }, symbol: d.symbol, frame: d.frame });
  own.zones.list = state.zones ? data.zones.map(z => ({ ...z, start: shift(z.start) })) : []; own.zones.requestUpdate?.();
  paintChart(); drawIndicators();
  own.lines.forEach(l => own.series.removePriceLine(l));
  own.lines = [["target", d.levels.target, "#45d394"], ["entry", d.levels.entry, set.price], ["stop", d.levels.stop, "#f4705a"]].map(([k, price, color]) =>
    own.series.createPriceLine({ price, color, lineWidth: 2, lineStyle: k === "entry" ? 0 : 2, axisLabelVisible: true, title: k === "entry" ? `${word(d.side)} ${t(k)}` : t(k) }));
  const L = d.levels; own.series.applyOptions({ autoscaleInfoProvider: base => { const r = base(); if (r) { r.priceRange.minValue = Math.min(r.priceRange.minValue, L.stop, L.target); r.priceRange.maxValue = Math.max(r.priceRange.maxValue, L.stop, L.target); } return r; } });
  if (!again) own.chart.timeScale().setVisibleLogicalRange({ from: data.bars.length - ($("chart").clientWidth < 600 ? 60 : 130), to: data.bars.length + 6 });
}
function drawWidget(d) {
  const script = el("script"); script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"; script.async = true;
  script.textContent = JSON.stringify({ autosize: true, symbol: d.tradingview, interval: FRAMES[d.frame][1], timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, theme: "dark", backgroundColor: "#0c0a08",
    gridColor: "rgba(219,166,72,0.08)", style: "1", locale: state.lang === "ru" ? "ru" : "en", allow_symbol_change: false, studies: ["STD;EMA"], hide_side_toolbar: true });
  $("chart").replaceChildren(el("p", t("chart_loading"), "soft"), el("div", null, "tradingview-widget-container", el("div", null, "tradingview-widget-container__widget"), script), ...probe());
}
/* Ba'zi brauzer panellari telefon rejimida begona ichki oynaga noto'g'ri (kichik) o'lcham beradi va grafik kesilib qoladi.
   Yashirin namuna oyna o'z enini aytadi, farq bo'lsa vidjet shuncha kattalashtiriladi. Faqat shu kompyuterda ishlaydi. */
let sample;
function probe() {
  const twin = { localhost: "127.0.0.1", "127.0.0.1": "localhost" }[location.hostname]; sample = null; if (!twin) return [];
  sample = el("iframe", null, "probe"); sample.src = `${location.protocol}//${twin}:${location.port}/probe`; sample.tabIndex = -1; sample.setAttribute("aria-hidden", true); return [sample];
}
function fitWidget(ratio) { const box = $("chart").querySelector(".tradingview-widget-container"); if (box) box.style.cssText = ratio > .15 && ratio < .97 ? `right:auto;bottom:auto;width:${100 / ratio}%;height:${100 / ratio}%` : "width:100%;height:100%"; }
addEventListener("message", e => { if (sample && e.source === sample.contentWindow && e.data?.inner) fitWidget(e.data.inner / sample.clientWidth); });
const renderCharts = () => segment($("charts"), [["own", t("own_chart")], ["tv", "TradingView"]], state.chart, k => { state.chart = k; store("chart", k); drawChart(); });

function fit(canvas) { const r = canvas.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2), g = canvas.getContext("2d"); canvas.width = r.width * k; canvas.height = r.height * k; g.scale(k, k); return [g, r.width, r.height]; }
let drawing;
function drawCandles(animate) {
  if (!state.data || state.view !== "signal") return;
  const [g, W, H] = fit($("candles")), C = state.data.candles, n = C.length, step = W * .84 / n, left = W * .16, lo = Math.min(...C.map(c => c[2])), hi = Math.max(...C.map(c => c[1])), y = v => H * .07 + (hi - v) / (hi - lo) * H * .7;
  const start = performance.now(), still = !animate || matchMedia("(prefers-reduced-motion: reduce)").matches; cancelAnimationFrame(drawing);
  (function paint(now) {
    const done = still ? n : Math.min(n, Math.max(now - start, 0) / 900 * n); g.clearRect(0, 0, W, H);
    for (let i = 0; i < done; i++) {
      const [o, h, l, c] = C[i], x = left + i * step, up = c >= o; g.globalAlpha = .14 + .66 * (i / n) ** 1.5; g.shadowColor = "#f0a030"; g.shadowBlur = i > n * .55 ? 16 * i / n : 0;
      const a = Math.min(y(o), y(c)), b = Math.max(Math.abs(y(o) - y(c)), 1.5), fill = g.createLinearGradient(0, a, 0, a + b); fill.addColorStop(0, up ? "#ffe6ad" : "#a06a20"); fill.addColorStop(1, up ? "#c78a2c" : "#4a2d0c");
      g.fillStyle = fill; g.fillRect(x + step * .44, y(h), Math.max(step * .1, 1), y(l) - y(h)); g.fillRect(x + step * .14, a, step * .7, b);
    }
    g.globalAlpha = 1; if (done < n) drawing = requestAnimationFrame(paint);
  })(start);
}

/* Sekundlar: sham yopilishiga qolgan vaqt va jonli narx */
const MINUTES = { "1m": 1, "5m": 5, "15m": 15, "30m": 30, "1h": 60, "4h": 240, "1d": 1440, "1w": 10080 };
function tick() {
  const d = state.data, box = $("timer"); if (!d || !d.market_open) { box.hidden = true; return; }
  const length = MINUTES[d.frame] * 60, now = Date.now() / 1000, from = state.barStart, first = MINUTES[d.frame] < 240 ? Math.floor(now / length) * length : from && from + Math.floor((now - from) / length) * length;
  const left = first ? Math.floor(first + length - now) : -1; box.hidden = left < 0; if (left < 0) return;
  const days = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
  $("left").textContent = (days ? t("days_left", { n: days }) + " " : "") + (days || h ? two(h) + ":" : "") + `${two(m)}:${two(s)}`;
}
async function livePrice() {
  const d = state.data; if (!d || !["signal", "chart"].includes(state.view)) return;
  let q; try { q = await api("/api/price?" + new URLSearchParams({ symbol: d.symbol })); } catch { return; }
  if (q.price === null || q.symbol !== state.data.symbol) return;
  $("price").textContent = q.price.toFixed(d.digits); const last = own?.last;
  if (last && own.symbol === q.symbol && own.frame === state.data.frame) { Object.assign(last, { close: q.price, high: Math.max(last.high, q.price), low: Math.min(last.low, q.price) }); own.series.update({ ...last }); }
}

/* Jurnal */
async function loadJournal() { try { state.journal = await api("/api/journal"); } catch { return; } if (state.view === "journal") renderBook(); }
function renderBook() {
  segment($("books"), [["site", t("j_site")], ["mine", t("j_mine")]], state.book, k => { state.book = k; renderBook(); });
  const j = state.journal; if (!j) return $("book").replaceChildren(el("p", t("loading"), "blank"));
  const risk = riskMoney();
  if (state.book === "site") {
    const all = j.stats.total, group = part => Object.entries(part).sort((a, b) => b[1].avg_r - a[1].avg_r).map(([k, v]) => el("div", null, "line", el("span", `${FRAMES[k]?.[0] || k}, ${v.closed}`), track(v.avg_r, 1.5), el("span", money(v.avg_r * risk), tone(v.avg_r))));
    $("book").replaceChildren(
      card(null, el("dl", null, "figs", ...figures([["j_open", all.open], ["j_closed", all.closed], ["j_win", all.closed ? Math.round(all.win_rate * 100) + "%" : "0"], ["j_total", money(all.sum_r * risk), tone(all.sum_r)]])), el("p", t("j_note"), "soft hint")),
      ...(all.closed ? [el("div", null, "row two", card(t("by_frame"), ...group(j.stats.frames)), card(t("by_symbol"), ...group(j.stats.symbols)))] : [el("p", t("j_empty"), "blank")]),
      ...(j.signals.length ? [card(t("last_signals"), el("div", null, "items", ...j.signals.map(s => el("article", null, "item",
        el("header", null, "", el("strong", word(s.side), word(s.side)), el("b", `${s.symbol}, ${FRAMES[s.frame][0]}`), el("span", s.closed ? money(s.r * risk) : t("s_open"), s.closed ? tone(s.r) : "soft")),
        el("small", `${t("entry")} ${neat(s.entry)}, ${t("stop")} ${neat(s.stop)}, ${t("target")} ${neat(s.target)}`), el("small", clock(s.opened) + (s.closed ? `, ${t("s_" + s.reason)}` : ""))))))] : []));
    return;
  }
  const s = j.trade_stats, wrong = Object.entries(s.mistakes);
  $("book").replaceChildren(...(j.trades.length ? [
    card(null, el("dl", null, "figs", ...figures([["j_closed", s.closed], ["j_win", s.closed ? Math.round(s.win_rate * 100) + "%" : "0"], ["j_total", money(s.net), tone(s.net)], ["j_each", money(s.closed ? s.net / s.closed : 0), tone(s.net)]])),
      el("h3", t("t_mistakes")), ...(wrong.length ? wrong.map(([k, v]) => el("div", null, "rate", el("span", `${t("m_" + k)}: ${v.count}`), el("b", money(v.cost), tone(v.cost)))) : [el("p", t("t_no_mistakes"), "soft")])),
    card(t("j_mine"), el("div", null, "items", ...j.trades.map(x => { const p = x.closed ? x.pnl : x.floating;
      return el("article", null, "item", el("header", null, "", el("strong", word(x.side), word(x.side)), el("b", `${x.symbol}, ${x.lots}`), el("span", p === null ? "" : money(p), p === null ? "" : tone(p))),
        el("small", `${t("entry")} ${neat(x.entry)}, ${x.closed ? t("close_price").toLowerCase() + " " + neat(x.exit) : `${t("stop")} ${neat(x.stop)}, ${t("target")} ${neat(x.target)}`}`), el("small", clock(x.opened)), ...x.mistakes.map(m => el("small", t("m_" + m), "bad")),
        el("footer", null, "", ...(x.closed ? [] : [button(t("close"), "btn small", () => closeBox(x))]), button(t("delete"), "btn small", () => dialog(`${word(x.side)} ${x.symbol}`, [el("p", `${t("entry")} ${neat(x.entry)}, ${clock(x.opened)}`, "soft")], () => change({ action: "delete", id: x.id }), "delete")))); })))] : [el("p", t("t_empty"), "blank")]));
}
async function change(body) { try { state.journal = await api("/api/trades", body); renderBook(); return true; } catch (error) { note(error.message); return false; } }
function dialog(title, kids, save, label = "save") {
  const ok = el("button", t(label), "btn tint"); ok.type = "submit";
  $("box").className = ""; $("boxform").replaceChildren(el("h2", title), ...kids, el("div", null, "acts", button(t("cancel"), "btn", () => $("box").close()), ok));
  $("boxform").onsubmit = async e => { e.preventDefault(); ok.disabled = true; if (await save()) $("box").close(); ok.disabled = false; }; $("box").showModal();
}
function field(key, value) { const i = el("input"); Object.assign(i, { type: "number", step: "any", min: 0, inputMode: "decimal", value, required: true }); return [i, el("label", null, "field", el("span", t(key)), i)]; }
$("log").onclick = () => {
  const d = state.data; if (!d) return; let side = d.side; const f = v => v.toFixed(d.digits), L = d.levels, seg = el("div", null, "seg");
  const [entry, a] = field("entry", f(L.entry)), [stop, b] = field("stop", f(L.stop)), [target, c] = field("target", f(L.target)), [lots, e] = field("lot", L.lots || 0.01);
  dialog(`${d.symbol}, ${FRAMES[d.frame][0]}`, [seg, a, b, c, e], async () => { const done = await change({ action: "add", symbol: d.symbol, frame: d.frame, side, entry: +entry.value, stop: +stop.value, target: +target.value, lots: +lots.value, balance: +$("balance").value || 10000, confirmed: d.verdict !== "KUTISH" && side === d.side }); if (done) note(t("saved")); return done; });
  segment(seg, [[1, "BUY"], [-1, "SELL"]], side, k => { if (k !== side) { const m = 2 * +entry.value; [stop.value, target.value] = [f(m - stop.value), f(m - target.value)]; } side = k; });
};
function closeBox(x) { const [price, row] = field("close_price", neat(x.price ?? x.entry)); dialog(`${word(x.side)} ${x.symbol}`, [row], () => change({ action: "close", id: x.id, price: +price.value })); }

/* Strategiya sinovi */
const picked = saved("rules", { trend: { n: 200 }, breakout: { n: 20 } });
function renderRules() {
  $("rules").replaceChildren(...Object.entries(RULES).map(([id, args]) => {
    const on = el("input", null, "switch"); on.type = "checkbox"; on.checked = id in picked;
    const row = el("div", null, "rule", el("label", null, "pick1", el("span", t("r_" + id)), on)), box = el("div", null, "args");
    const fields = () => { box.replaceChildren(...(on.checked ? Object.entries(args).map(([k, v]) => { const i = el("input"); Object.assign(i, { type: "number", value: picked[id]?.[k] ?? v, inputMode: "numeric" }); i.onchange = () => { picked[id][k] = +i.value; keep(); }; return el("label", t("p_" + k), "", i); }) : [])); box.hidden = !box.children.length; };
    on.onchange = () => { if (on.checked) picked[id] = { ...args }; else delete picked[id]; fields(); keep(); }; fields(); row.append(box); return row;
  }));
}
const keep = () => store("rules", JSON.stringify(picked));
$("labform").onsubmit = async e => {
  e.preventDefault(); $("labrun").disabled = true; $("labrun").textContent = t("lab_running");
  try { state.lab = await api("/api/lab", { symbol: state.symbol, frame: state.frame, rules: Object.entries(picked).map(([id, a]) => ({ id, ...a })), stop_atr: +$("labstop").value, target_r: +$("labtarget").value, balance: +$("labbalance").value, risk: +$("labrisk").value }); renderLab(); if (innerWidth < 860) $("labresult").scrollIntoView({ behavior: "smooth" }); } catch (error) { note(error.message); }
  $("labrun").disabled = false; labButton();
};
const labButton = () => { if (!$("labrun").disabled) $("labrun").textContent = `${t("lab_run")}: ${state.symbol}, ${FRAMES[state.frame][0]}`; };
function renderLab() {
  const r = state.lab; labButton(); $("labcard").hidden = !r; if (!r) return; const risk = riskMoney(), parts = [["lab_early", r.early], ["lab_late", r.late], ["lab_hard", r.late_double_cost]], good = parts.every(([, p]) => p.avg_r > 0);
  $("labresult").replaceChildren(el("h2", `${r.symbol}, ${FRAMES[r.frame][0]}`), el("p", good ? t(r.early.trades + r.late.trades < 100 ? "lab_few" : "lab_good") : t("lab_bad"), "verdictline " + (good ? "up" : "down")),
    el("section", null, "enter", el("header", null, "", el("span", t(r.now ? "enter_now" : "enter_later")), el("b", word(r.side), `${word(r.side)} ${r.now ? "" : "maybe"}`)), el("div", null, "earn", ...earn(r.plan)),
      el("div", null, "levels", ...[["entry", r.plan.entry.toFixed(r.digits)], ["stop", r.plan.stop.toFixed(r.digits)], ["target", r.plan.target.toFixed(r.digits)], ["lot", r.plan.counted.toFixed(2)]].map(([k, v]) => el("div", null, "", el("small", t(k)), el("b", v)))), el("p", t("money_hint"), "soft hint")),
    el("div", null, "parts", ...parts.map(([k, p]) => el("div", null, "", el("small", t(k)), el("b", p.trades ? money(p.avg_r * risk) : "$0", tone(p.avg_r ?? 0)), el("small", `${t("trades")}: ${p.trades}`), el("small", `${t("j_win")}: ${Math.round((p.win_rate || 0) * 100)}%`)))),
    ...(r.curve.length > 1 ? [curve(r.curve.map(v => v * risk), t("lab_title"), r.split)] : []), el("p", t("per_trade", { risk: risk.toFixed(0) }), "soft"), el("div", null, "rate", el("span", t("lab_now")), el("b", r.now ? word(r.now) : t("wait"), r.now ? word(r.now) : "")));
}

/* Bozor */
async function loadBoard() { try { state.board = await api("/api/board"); } catch { return; } renderTicker(); if (state.view === "market") renderMarket(); }
async function loadOverview() { try { state.overview = await api("/api/overview"); } catch { return; } renderTicker(); if (state.data) $("agree").hidden = !(state.overview.strong.includes(state.symbol) && BIG.includes(state.frame)); if (state.view === "market") renderMarket(); }
async function loadMacro() { try { state.macro = await api("/api/macro"); } catch { return; } renderMarket(); }
async function loadFund() {
  const symbol = state.symbol; if (state.fund?.symbol !== symbol) { state.fund = null; renderFund(); }
  try { const f = await api("/api/fundamental?" + new URLSearchParams({ symbol })); if (symbol === state.symbol) { state.fund = f; renderFund(); } } catch (error) { note(error.message); }
}
async function loadNews() { try { state.news = (await api("/api/news")).items; } catch { return; } if (state.view === "market") renderNews(); }
const PLAIN = { rate: "%", real_rate: "%", gdp: "%", real_yield: "%" };
const amount = (key, v) => key in PLAIN ? v.toFixed(2) + "%" : key === "cot" ? signed(v, 0) + "%" : signed(v);
function renderFund() {
  const f = state.fund; renderPairs($("pairs"));
  $("ftitle").textContent = t("f_title", { symbol: state.symbol }); renderNews();
  if (!f) { $("fbody").replaceChildren(el("p", t("reading"), "soft")); $("calendar").replaceChildren(el("p", t("reading"), "soft")); return; }
  const fx = f.kind === "fx", list = f.main.map(k => t("k_" + k).toLowerCase()).join(", ");
  const lead = f.score === null ? t("f_none") : Math.abs(f.score) < 10 ? t("f_even") : fx ? t("f_fx", { c: f.score > 0 ? f.base : f.quote, list }) : t(f.score > 0 ? "f_up" : "f_down", { symbol: f.symbol, list });
  $("fbody").replaceChildren(...(f.score === null ? [] : [bar(f.score), el("div", null, "ends", el("span", fx ? f.quote : t("presses")), el("span", (f.score > 0 ? "+" : "") + f.score), el("span", fx ? f.base : t("helps")))]), el("p", lead, "lead"),
    ...f.rows.map(r => { const flat = Math.abs(r.lean) < .05, up = r.lean > 0;
      return el("div", null, "factor", el("header", null, "", el("span", t("k_" + r.key)), el("span", flat ? t("even") : fx ? t("favours", { c: up ? f.base : f.quote }) : t(up ? "helps" : "presses"), flat ? "soft" : fx ? "" : tone(r.lean))),
        fx ? el("div", null, "sides", el("span", `${f.quote} ${amount(r.key, r.quote)}`, !flat && !up ? "win" : "soft"), track(r.lean, 1, true), el("span", `${f.base} ${amount(r.key, r.base)}`, !flat && up ? "win" : "soft"))
          : el("div", null, "sides", el("span", amount(r.key, r.base)), track(r.lean, 1), el("span"))); }),
    ...(f.score === null ? [] : [el("p", t("f_note"), "soft hint")]));
  const E = f.events; if (!E || !E.length) return $("calendar").replaceChildren(el("p", t(E ? "no_events" : "no_calendar"), "soft"));
  $("calendar").replaceChildren(el("ul", null, "events", ...E.map(e => el("li", null, e.past ? "past" : "", el("span", `${e.currency} ${e.title}`, e.impact === "High" ? "high" : e.impact),
    el("small", [clock(e.time), t("i_" + e.impact), e.forecast && t("forecast", { value: e.forecast }), e.previous && t("was", { value: e.previous })].filter(Boolean).join(", "))))));
  const next = $("calendar").querySelector("li:not(.past)"); if (next) $("calendar").scrollTop = next.offsetTop - $("calendar").offsetTop - 4;
}
function ago(time) { const m = Math.max(1, Math.round((Date.now() - new Date(time)) / 60000)); return m < 60 ? t("ago_min", { n: m }) : m < 1440 ? t("ago_hour", { n: Math.round(m / 60) }) : t("ago_day", { n: Math.round(m / 1440) }); }
function renderNews() {
  segment($("newsseg"), [["pair", state.symbol], ["world", t("n_world")], ["banks", t("n_banks")]], state.newsTab, k => { state.newsTab = k; state.newsCount = 12; renderNews(); });
  if (!state.news) return $("newslist").replaceChildren(el("p", t("reading"), "blank"));
  const f = state.fund, mine = f ? f.kind === "energy" ? ["OIL", "USD"] : f.kind === "index" ? ["INDEX", "USD"] : [f.base, f.quote] : [state.symbol.slice(0, 3), state.symbol.slice(3, 6)];
  const found = state.news.filter(n => (n.lang === "en" || state.lang !== "en") && (state.newsTab === "banks" ? n.official : state.newsTab === "pair" ? n.assets.some(a => mine.includes(a)) : n.topics.some(x => ["war", "sanctions", "trade", "energy", "politics"].includes(x))));
  $("newslist").replaceChildren(...(found.length ? found.slice(0, state.newsCount).map(n => { const a = el("a", null, "story", el("b", n.title), el("small", `${n.source}, ${ago(n.time)}`, "", ...(n.assets.length || n.topics.length ? [". ", el("em", [...n.assets, ...n.topics.map(x => t("tp_" + x))].join(", "))] : []))); a.href = n.link; a.target = "_blank"; a.rel = "noopener noreferrer"; return a; }) : [el("p", t("n_empty"), "blank")]),
    ...(found.length > state.newsCount ? [button(t("more"), "btn small", () => { state.newsCount += 12; renderNews(); })] : []));
}
function renderMarket() {
  renderFund();
  const o = state.overview, b = state.board, m = state.macro, lines = [];
  if (b) {
    const rank = Object.entries(b.strength).sort((x, y) => y[1] - x[1]), moves = [...b.watch].sort((x, y) => Math.abs(y.change) - Math.abs(x.change)).slice(0, 3);
    if (rank.length) lines.push(t("d_strong", { a: rank[0][0], b: rank.at(-1)[0] }));
    lines.push(t("d_moves", { list: moves.map(w => `${w.symbol} ${signed(w.change)}%`).join(", ") }));
    const most = Math.max(...rank.map(r => Math.abs(r[1])), .01); $("money").replaceChildren(...rank.map(([c, v]) => el("div", null, "money", el("b", c), track(v, most), el("span", signed(v) + "%"))), el("p", t("money_note"), "soft"));
  }
  if (o) {
    lines.splice(1, 0, !o.updated ? t("d_wait") : o.strong.length ? t("d_agree", { list: o.strong.map(s => `${s} ${word(o.markets[s]["4h"].side)}`).join(", ") }) : t("d_no_agree"));
    lines.push(o.news.length ? t("d_news", { list: o.news.map(n => `${n.currency} ${n.title} (${clock(n.time).slice(-5)})`).join(", ") }) : t("d_no_news"));
  }
  $("daily").replaceChildren(...lines.map(x => el("p", x)));
  if (!m) return $("macro").replaceChildren(el("p", t("loading"), "soft"));
  const names = ["USD", "EUR", "GBP", "JPY", "CHF", "CAD", "AUD", "NZD"], keys = ["rate", "cpi", "unemployment", "gdp"];
  const cell = v => { const c = el("td", v ? v.now.toFixed(1) + "%" : "–"); if (v && v.before != null && Math.abs(v.now - v.before) >= .05) c.append(el("i", v.now > v.before ? "▲" : "▼")); return c; };
  const box = (k, v, d = 2) => v ? [el("div", null, "rate", el("span", t(k)), el("small", k === "payrolls" ? t("before", { value: signed(v.before, 0) }) : t("week", { change: signed(v.week) }), "soft"), el("b", k === "payrolls" ? signed(v.now, 0) : v.now.toFixed(d) + (k === "yield10" ? "%" : "")))] : [];
  $("macro").replaceChildren(el("div", null, "table", el("table", null, "", el("thead", null, "", el("tr", null, "", el("th"), ...keys.map(k => el("th", t("c_" + k))))), el("tbody", null, "", ...names.map(n => el("tr", null, state.symbol.includes(n) ? "mine" : "", el("td", n), ...keys.map(k => cell(m[k]?.[n]))))))),
    el("p", t("macro_note"), "soft hint"), el("h3", t("drivers")), ...box("dollar", m.dollar), ...box("yield10", m.yield10), ...box("payrolls", m.payrolls));
  const cot = m.cot && Object.entries(m.cot).sort((x, y) => y[1].share - x[1].share);
  $("cot").replaceChildren(...(cot ? [...cot.map(([c, v]) => el("div", null, "money", el("b", c), track(v.share, 60), el("span", signed(v.share, 0) + "%"))), el("p", t("cot_note", { date: day(cot[0][1].date + "T12:00:00") }), "soft hint")] : [el("p", t("no_data"), "soft")]));
}
function drawWorld() { if (state.view !== "market") return; const [g, W] = fit($("world")), s = W / 144; g.fillStyle = "#a3752f"; LAND.forEach((hex, r) => { const bits = BigInt("0x" + hex).toString(2).padStart(144, "0"); for (let c = 0; c < 144; c++) if (bits[c] === "1") { g.beginPath(); g.arc((c + .5) * s, (r + .5) * s, s * .33, 0, 7); g.fill(); } }); }
function renderSessions() {
  document.querySelectorAll(".pin").forEach(p => p.remove());
  $("cities").replaceChildren(...CITIES.map(([key, zone, lon, lat]) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "short", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date()).map(x => [x.type, x.value])), on = !["Sat", "Sun"].includes(p.weekday) && +p.hour >= 8 && +p.hour < 17;
    const pin = el("i", null, "pin" + (on ? " on" : "")); pin.style.left = (lon + 180) / 3.6 + "%"; pin.style.top = (80.25 - lat) / 1.35 + "%"; $("map").append(pin);
    return el("li", null, on ? "on" : "", el("span", t(key)), el("b", `${p.hour}:${p.minute}`), el("span", t(on ? "open" : "shut"), on ? "up" : "soft"));
  }));
}

/* Rasm bo'limi */
async function loadShots() { try { state.saved = (await api("/api/shots")).items; } catch { return; } renderShots(); }
async function addShot(blob, found) {
  const shot = { url: URL.createObjectURL(blob) }; state.shots.unshift(shot); renderShots();
  try {
    found ||= await api("/api/screenshot", blob);
    const saved = await api("/api/shots?" + new URLSearchParams({ symbol: found.symbol, frame: found.frame || state.frame, balance: $("balance").value || 10000, risk: $("risk").value || 0.5 }), blob);
    (state.saved ||= []).unshift(saved); state.shots.splice(state.shots.indexOf(shot), 1); URL.revokeObjectURL(shot.url); renderShots(); return saved;
  } catch (error) { shot.error = error.message; renderShots(); return null; }
}
async function addAll(files) {
  const images = [...files].filter(f => f.type.startsWith("image/")); if (!images.length) return note(t("e_bad_image")); if (state.view !== "lab") show("lab"); $("shots").scrollIntoView({ behavior: "smooth", block: "nearest" });
  let first; for (const f of images) first = await addShot(f) || first; if (first) open(first);
}
function open(d) { setFrame(d.frame); analyze(d.symbol); }
function ending(s) {  // tahlildan keyin nima bo'ldi
  if (s.verdict === "KUTISH") return null;
  if (!s.closed) return el("small", t("shot_watch"), "end");
  const won = s.reason === "target", loss = s.loss * Math.max(1, Math.abs(s.exit - s.entry) / Math.abs(s.stop - s.entry));
  return el("small", `${t("s_" + s.reason)}, ${money(won ? s.profit : -loss)}`, "end " + (won ? "up" : "down"));
}
function renderShots() {
  const list = state.saved || [], closed = r => list.filter(s => s.reason === r).length; $("shotcount").hidden = !list.length; $("shotcount").textContent = t("shots_count", { n: list.length, a: closed("target"), b: closed("stop") });
  if (!list.length && !state.shots.length) return $("results").replaceChildren(el("p", t("shots_empty")));
  const picture = url => { const i = el("img"); i.src = url; i.alt = ""; i.loading = "lazy"; return i; };
  $("results").replaceChildren(...state.shots.map(s => el("div", null, "shot", picture(s.url), el("div", null, "", el("small", s.error || t("reading"))))),
    ...list.slice(0, state.shotCount).map(s => { const v = x => x.toFixed(s.digits), b = button(null, "shot", () => viewShot(s)), end = ending(s);
      b.append(picture(`shots/${s.id}.webp`), el("div", null, "", el("strong", say(s.verdict), s.verdict), el("b", `${s.symbol}, ${FRAMES[s.frame][0]}`), el("small", clock(s.created)), el("small", `${word(s.side)}, ${t("entry")} ${v(s.entry)}`), el("small", `${t("stop")} ${v(s.stop)}, ${t("target")} ${v(s.target)}`), ...(end ? [end] : []))); return b; }),
    ...(list.length > state.shotCount ? [button(t("more"), "btn small", () => { state.shotCount += 12; renderShots(); })] : []));
}
function viewShot(s) {
  const v = x => x.toFixed(s.digits), big = el("img", null, "bigshot"), box = $("box"), end = ending(s); big.src = `shots/${s.id}.webp`; big.alt = `${s.symbol}, ${FRAMES[s.frame][0]}`;
  const drop = async () => { try { state.saved = (await api("/api/shots/delete", { id: s.id })).items; renderShots(); return true; } catch (error) { note(error.message); return false; } };
  $("boxform").replaceChildren(big, el("div", null, "about", el("strong", say(s.verdict), s.verdict), el("b", `${s.symbol}, ${FRAMES[s.frame][0]}`), el("span", clock(s.created)), el("span", `${t("g_strength")} ${s.strength}/100`), ...(end ? [end] : [])),
    el("div", null, "earn", ...earn({ ...s, lots: 1 })), el("div", null, "levels", ...[["entry", `${word(s.side)} ${v(s.entry)}`], ["stop", v(s.stop)], ["target", v(s.target)], ["lot", s.lots.toFixed(2)]].map(([k, x]) => el("div", null, "", el("small", t(k)), el("b", x)))),
    el("div", null, "acts", button(t("delete"), "btn", () => { box.close(); dialog(`${s.symbol}, ${FRAMES[s.frame][0]}`, [el("p", t("shot_ask"), "soft")], drop, "delete"); }), button(t("close"), "btn", () => box.close()), button(t("open_chart"), "btn tint", () => { box.close(); show("chart"); open(s); })));
  $("boxform").onsubmit = e => e.preventDefault(); box.className = "wide"; box.showModal(); box.scrollTop = 0;
}
let stream, video, follow, seen;
async function capture(quiet) {
  if (!video.videoWidth) return; const c = el("canvas"); c.width = video.videoWidth; c.height = video.videoHeight; c.getContext("2d").drawImage(video, 0, 0);
  const blob = await new Promise(done => c.toBlob(done, "image/png")); let found; try { found = await api("/api/screenshot", blob); } catch (error) { if (!quiet) note(error.message); return; }
  const key = found.symbol + (found.frame || ""); if (quiet && key === seen) return; seen = key; const s = await addShot(blob, found); if (s) open(s);
}
function shotLabel() { $("shot").setAttribute("aria-pressed", !!stream); $("shot").textContent = t(stream ? "stop_capture" : "capture"); }
function stopFollow() { clearInterval(follow); stream?.getTracks().forEach(x => x.stop()); stream = null; shotLabel(); }
$("shot").onclick = async () => {
  if (stream) return stopFollow();
  try { stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 2 }, audio: false }); } catch { return note(t("window_none")); }
  stream.getVideoTracks()[0].onended = stopFollow; shotLabel(); video = el("video"); video.muted = true; video.srcObject = stream; await video.play();
  await new Promise(done => setTimeout(done, 700)); await capture(false); if (stream) follow = setInterval(() => capture(true), 15000);
};
if (!navigator.mediaDevices?.getDisplayMedia) { $("shot").hidden = $("capnote").hidden = true; $("choose").classList.add("tint"); }  // telefonda ekranni olish yo'q, rasm tanlanadi
$("choose").onclick = () => $("file").click();
$("file").onchange = e => { addAll([...e.target.files]); e.target.value = ""; };
addEventListener("paste", e => { if (e.clipboardData.files.length) { e.preventDefault(); addAll(e.clipboardData.files); } });
addEventListener("dragover", e => { e.preventDefault(); $("shots").classList.add("dropping"); });
addEventListener("dragleave", e => { if (!e.relatedTarget) $("shots").classList.remove("dropping"); });
addEventListener("drop", e => { e.preventDefault(); $("shots").classList.remove("dropping"); if (e.dataTransfer.files.length) addAll(e.dataTransfer.files); });

/* Xabarnoma */
const bellOn = () => store("bell") === "1" && "Notification" in window && Notification.permission === "granted";
function renderBell() { const on = bellOn(); $("bell").setAttribute("aria-pressed", on); $("bell").title = t(on ? "bell_off" : "bell_on"); $("bell").setAttribute("aria-label", $("bell").title); }
$("bell").onclick = async () => {
  if (bellOn()) { store("bell", "0"); return renderBell(); }
  const ok = "Notification" in window && await Notification.requestPermission() === "granted"; if (ok) { store("bell", "1"); store("lastsignal", ""); } renderBell(); note(t(ok ? "bell_yes" : "bell_no"));
};
function alertUser(title, body) { new Notification(title, { body, icon: "logo.svg" }); note(`${title}. ${body}`); }
async function checkAlerts() {
  if (!bellOn()) return; await loadJournal(); const list = state.journal?.signals || [], newest = Math.max(0, ...list.map(s => s.id)), last = store("lastsignal");
  if (last) list.filter(s => s.id > +last && !s.closed && BIG.includes(s.frame)).forEach(s => alertUser(`${word(s.side)} ${s.symbol}, ${FRAMES[s.frame][0]}`, `${t("entry")} ${neat(s.entry)}, ${t("stop")} ${neat(s.stop)}, ${t("target")} ${neat(s.target)}`));
  store("lastsignal", newest || "0"); const told = saved("toldnews", []);
  for (const n of state.overview?.news || []) { const minutes = Math.round((local(n.time) - Date.now()) / 60000), key = n.time + n.title; if (minutes > 0 && minutes <= 30 && !told.includes(key)) { alertUser(n.currency, t("news_soon", { minutes, title: n.title })); told.push(key); } }
  store("toldnews", JSON.stringify(told.slice(-30)));
}

function setLang(lang) {
  state.lang = lang; store("lang", lang); document.documentElement.lang = lang; document.querySelectorAll("[data-t]").forEach(n => n.textContent = t(n.dataset.t));
  $("symbol").placeholder = t("pair_ph"); $("symbol").setAttribute("aria-label", t("pair_ph")); renderLang();
  renderTabs(); renderCharts(); $("gear").setAttribute("aria-label", t("set_title")); $("gear").title = t("set_title"); shotLabel(); renderShots(); renderSessions(); renderBell(); renderRules(); renderLab(); if (state.view === "journal") renderBook(); if (state.view === "market") renderMarket();
  if (state.data) { render(false); drawChart(); } else $("why").textContent = t("loading");
}
const flag = k => svg("svg", { viewBox: "0 0 24 24", class: "flag", "aria-hidden": true }, ...FLAGS[k].map(([fill, d]) => svg("path", { fill, d })));
function renderLang() {
  $("lang").replaceChildren(flag(state.lang), LANGS[state.lang][0]); $("lang").setAttribute("aria-label", `${t("language")}: ${LANGS[state.lang][1]}`);
  $("langs").replaceChildren(...Object.entries(LANGS).map(([k, [, name]]) => { const b = button(null, "", () => { toggleLang(false); setLang(k); $("lang").focus(); }); b.append(flag(k), name); b.lang = k; b.setAttribute("role", "menuitemradio"); b.setAttribute("aria-checked", k === state.lang); return b; }));
}
function toggleLang(open) { $("langs").hidden = !open; $("lang").setAttribute("aria-expanded", open); if (open) $("langs").querySelector("[aria-checked=true]").focus(); }
$("lang").onclick = () => toggleLang($("langs").hidden);
addEventListener("pointerdown", e => { if (!e.target.closest(".langbox")) toggleLang(false); });
$("langs").onkeydown = e => { const all = [...$("langs").children], i = all.indexOf(document.activeElement); if (e.key === "Escape") { toggleLang(false); $("lang").focus(); } if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); all.at((i + (e.key === "ArrowDown" ? 1 : -1)) % all.length).focus(); } };
$("find").onsubmit = e => { e.preventDefault(); $("symbol").blur(); analyze($("symbol").value); }; $("symbol").onfocus = e => e.target.select();
$("zones").onclick = () => { state.zones = !state.zones; store("zones", state.zones ? "1" : "0"); $("zones").setAttribute("aria-pressed", state.zones); drawChart(); }; $("zones").setAttribute("aria-pressed", state.zones);
for (const [id, first] of [["balance", 10000], ["risk", 0.5]]) {  // ikkala bo'limdagi maydon bitta qiymatni ko'rsatadi
  const twins = [$(id), $("lab" + id)];
  twins.forEach(x => { x.value = store(id) || first; x.onchange = () => { store(id, x.value); twins.forEach(y => y.value = x.value); state.frames = {}; analyze().then(loadFrames); }; });
}
let resizeTimer, lastWidth = innerWidth;
addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { document.querySelectorAll(".seg").forEach(slide); if (innerWidth === lastWidth) return; drawCandles(false); drawWorld(); if (Math.abs(innerWidth - lastWidth) > 40) { state.drawn = ""; drawChart(); } lastWidth = innerWidth; }, 200); });
const watchSegs = new ResizeObserver(all => all.forEach(x => slide(x.target))); document.querySelectorAll(".seg").forEach(x => watchSegs.observe(x));  // eni o'zgarsa, shisha joyiga qaytadi
document.fonts.ready.then(() => document.querySelectorAll(".seg").forEach(slide));
setFrame(state.frame); setLang(state.lang); analyze(); loadBoard(); loadOverview();
const every = (seconds, work) => setInterval(() => { if (!document.hidden || bellOn()) work(); }, seconds * 1000);
every(1, tick); every(5, livePrice); every(20, () => analyze(state.symbol, true)); every(60, loadBoard); every(30, () => loadOverview().then(checkAlerts)); every(30, renderSessions); every(300, () => { if (state.view === "market") { loadNews(); loadFund(); } }); every(60, () => { if ($("box").open) return; if (state.view === "journal") loadJournal(); if (state.view === "lab") loadShots(); });
