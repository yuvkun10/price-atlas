function quote(prices, includeRefund, cost = 0) {
  return prices
    .map(([name, aud, pct]) => [name, (includeRefund ? aud : aud / (1 - pct / 100)) + cost, pct])
    .sort((a, b) => a[1] - b[1])
}
function basket(entries, refund) {
  const rows = entries.map(
    (prices) => new Map(quote(prices, refund).map(([country, amount]) => [country, amount])),
  )
  if (!rows.length) return []
  return [...rows[0].keys()]
    .filter((c) => rows.every((r) => r.has(c)))
    .map((c) => [c, rows.reduce((n, r) => n + r.get(c), 0), 0])
    .sort((a, b) => a[1] - b[1])
}
if (typeof module !== 'undefined') module.exports = { quote, basket }
