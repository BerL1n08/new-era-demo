/* Demo: server o'rnida ishlaydi. Narxlar namuna, hech narsa hech qayerga yuborilmaydi. */
(() => {
  const CONTACT = "https://t.me/Pulatov_0827", files = {}, trades = [];
  const WORDS = {
    uz: ["Demo: narxlar namuna, signal haqiqiy emas.", "To'liq versiya", "Bu imkoniyat to'liq versiyada ishlaydi."],
    ru: ["Демо: цены учебные, сигналы не настоящие.", "Полная версия", "Эта функция работает в полной версии."],
    en: ["Demo: sample prices, signals are not real.", "Full version", "This feature works in the full version."],
    kaa: ["Demo: bahalar úlgi, signal haqıyqıy emes.", "Tolıq versiya", "Bul múmkinshilik tolıq versiyada isleydi."] };
  for (const [lang, w] of Object.entries(WORDS)) TEXT[lang].e_demo_only = w[2];
  const load = name => files[name] ||= realFetch(`data/${name}.json`).then(r => { if (!r.ok) throw 0; return r.json(); });
  const realFetch = window.fetch.bind(window), reply = (body, status = 200) => new Response(JSON.stringify(body), { status }), only = () => reply({ error: WORDS.uz[2], code: "demo_only", args: {} }, 400);
  // Sanalar bugungidek ko'rinsin: butun kunlarga suriladi
  let days = 0; const move = iso => new Date(new Date(/Z$/.test(iso) ? iso : iso + "Z").getTime() + days * 1000).toISOString().replace(/\.000Z$/, "Z");
  const TIMES = new Set(["time", "price_time", "opened", "closed", "created", "since", "until", "updated"]);
  const shift = o => { if (Array.isArray(o)) o.forEach(shift); else if (o && typeof o === "object") for (const k in o) { if (TIMES.has(k) && typeof o[k] === "string") o[k] = move(o[k]); else shift(o[k]); } return o; };
  const common = load("common").then(c => { days = Math.floor((Date.now() / 1000 - c.now) / 86400) * 86400; return shift(c); });
  const market = async (symbol, frame) => { await common; const name = `${symbol}_${frame}`, fresh = !(name in files), f = await load(name); if (fresh) { shift(f.d); for (const b of f.bars.bars) b[0] += days; for (const z of f.bars.zones) z.start += days; } return f; };
  const known = async text => { const s = text.toUpperCase().replace(/[^A-Z0-9]/g, ""), c = await common; return c.board.watch.find(w => w.symbol === ({ GOLD: "XAUUSD", BTC: "BTCUSD", NAS100: "US100" }[s] || s))?.symbol; };
  const sized = (L, balance, risk) => { const loss = L.loss / L.counted, gain = L.profit / L.counted, lots = Math.floor(balance * risk / 100 / loss * 100 + 1e-9) / 100, counted = lots || .01; return { ...L, lots, counted, loss: loss * counted, profit: gain * counted, risk_money: balance * risk / 100 }; };
  async function journal() {
    const c = await common, done = trades.filter(x => x.closed), found = done.flatMap(x => x.mistakes);
    return reply({ ...c.journal, trades: [...trades].reverse(), trade_stats: { closed: done.length, net: done.reduce((s, x) => s + x.pnl, 0), win_rate: done.length ? done.filter(x => x.pnl > 0).length / done.length : null, avg_r: null,
      mistakes: Object.fromEntries([...new Set(found)].map(m => [m, { count: found.filter(x => x === m).length, cost: done.filter(x => x.mistakes.includes(m)).reduce((s, x) => s + x.pnl, 0) }])) } });
  }
  async function change(b) {
    if (b.action === "add") {
      if (!((b.entry - b.stop) * b.side > 0 && (b.target - b.entry) * b.side > 0 && b.lots > 0)) return reply({ code: "bad_trade", args: {} }, 400);
      const L = (await market(b.symbol, b.frame)).d.levels, value = (L.profit + L.loss) / (Math.abs(L.target - L.entry) + Math.abs(L.stop - L.entry)) / L.counted;
      const risk = Math.abs(b.entry - b.stop) * value * b.lots;
      trades.push({ ...b, id: Date.now(), value, opened: new Date().toISOString(), closed: null, price: b.entry, floating: 0, risk, mistakes: [...(b.confirmed ? [] : ["no_signal"]), ...(risk / b.balance > .02 ? ["high_risk"] : [])] });
    }
    const i = trades.findIndex(x => x.id === b.id), x = trades[i];
    if (b.action === "close" && x) { Object.assign(x, { closed: new Date().toISOString(), exit: b.price, pnl: (b.price - x.entry) * x.side * x.value * x.lots }); if (x.pnl > 0 && (b.price - x.entry) * x.side < .7 * Math.abs(x.target - x.entry)) x.mistakes.push("early_exit"); if ((b.price - x.stop) * x.side < 0) x.mistakes.push("past_stop"); }
    if (b.action === "delete" && x) trades.splice(i, 1);
    return journal();
  }
  async function test(b) {
    const name = await known(b.symbol), f = name && await market(name, b.frame), ids = b.rules.map(r => r.id).sort().join(); if (!f?.lab || ids !== "breakout,trend" || b.stop_atr !== 2 || b.target_r !== 1.5) return only();
    const side = f.lab.side, L = f.d.levels, plan = sized(L, b.balance, b.risk), stop = Math.abs(L.stop - L.entry); return reply({ ...f.lab, plan: { ...plan, stop: L.entry - side * stop, target: L.entry + side * stop * 1.5 } });
  }
  window.fetch = async (address, options = {}) => {
    const url = new URL(address, "https://demo.local/"), q = Object.fromEntries(url.searchParams), path = url.pathname; if (!path.startsWith("/api/")) return realFetch(address, options);
    const c = await common, body = typeof options.body === "string" ? JSON.parse(options.body) : null;
    switch (path) {
      case "/api/analyze": { const s = await known(q.symbol); if (!s) return only(); const d = (await market(s, q.frame)).d; return reply({ ...d, levels: sized(d.levels, +q.balance, +q.risk) }); }
      case "/api/bars": return reply((await market(q.symbol, q.frame)).bars);
      case "/api/price": { const w = c.board.watch.find(x => x.symbol === q.symbol); return reply({ symbol: q.symbol, price: w ? w.price * (1 + (Math.random() - .5) * .00012) : null }); }
      case "/api/board": return reply(c.board); case "/api/overview": return reply(c.overview); case "/api/macro": return reply(c.macro); case "/api/news": return reply({ items: c.news });
      case "/api/fundamental": return c.fundamental[q.symbol] ? reply(c.fundamental[q.symbol]) : only();
      case "/api/journal": return journal(); case "/api/trades": return change(body); case "/api/lab": return test(body);
      case "/api/shots": return options.method === "POST" ? only() : reply({ items: c.shots });
      case "/api/shots/delete": c.shots = c.shots.filter(s => s.id !== body.id); return reply({ items: c.shots });
      default: return only();
    }
  };
  addEventListener("DOMContentLoaded", () => {
    const strip = document.createElement("p"), link = document.createElement("a"), say = document.createElement("span"); strip.className = "demostrip"; link.href = CONTACT; link.target = "_blank"; link.rel = "noopener"; strip.append(say, link); document.body.prepend(strip);
    const words = () => { const w = WORDS[document.documentElement.lang] || WORDS.uz; say.textContent = w[0] + " "; link.textContent = w[1]; }; words(); new MutationObserver(words).observe(document.documentElement, { attributeFilter: ["lang"] });
    const css = document.createElement("style"); css.textContent = ".demostrip{padding:9px 16px;text-align:center;font-size:15px;color:#1c1003;background:linear-gradient(180deg,#f8dd9c,#dba648)}.demostrip a{color:inherit;font-weight:700}"; document.head.append(css);
    document.addEventListener("click", e => { if (e.target.closest(".story")) e.preventDefault(); }, true);
  });
})();
