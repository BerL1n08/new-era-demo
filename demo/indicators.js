/* Indikatorlar. Kirish: barlar {time, open, high, low, close}, chiqish: {time, value} */
const Indicators = (() => {
  const line = (rows, values) => rows.map((r, i) => ({ time: r.time, value: values[i] })).filter(p => p.value !== null);
  function sma(x, n) { let sum = 0; return x.map((v, i) => { sum += v - (i >= n ? x[i - n] : 0); return i >= n - 1 ? sum / n : null; }); }
  // Birinchi qiymat oddiy o'rtacha, keyin silliqlanadi (TradingView kabi)
  function smooth(x, n, weight) { let last = null, sum = 0; return x.map((v, i) => { if (i < n - 1) { sum += v; return null; } last = i === n - 1 ? (sum + v) / n : last + (v - last) * weight; return last; }); }
  const ema = (x, n) => smooth(x, n, 2 / (n + 1)), smma = (x, n) => smooth(x, n, 1 / n);
  function average(rows, type, n) { const x = rows.map(r => r.close); return line(rows, type === "SMA" ? sma(x, n) : ema(x, n)); }
  function rsi(rows, n) {
    const step = rows.slice(1).map((r, i) => r.close - rows[i].close), up = smma(step.map(v => Math.max(v, 0)), n), down = smma(step.map(v => Math.max(-v, 0)), n);
    return line(rows.slice(1), up.map((u, i) => u === null ? null : u + down[i] === 0 ? 50 : 100 * u / (u + down[i])));
  }
  // Bill Williams: jag' 13/8, tish 8/5, lab 5/3, o'rta narxdan, oldinga surilgan
  function alligator(rows, seconds) {
    const middle = rows.map(r => (r.high + r.low) / 2), last = rows.at(-1).time;
    const shifted = (n, by) => smma(middle, n).map((value, i) => ({ time: i + by < rows.length ? rows[i + by].time : last + (i + by - rows.length + 1) * seconds, value })).filter(p => p.value !== null);
    return { jaw: shifted(13, 8), teeth: shifted(8, 5), lips: shifted(5, 3) };
  }
  return { average, rsi, alligator };
})();
if (typeof module !== "undefined") module.exports = Indicators;
