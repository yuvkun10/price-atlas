function quote(prices, includeRefund, cost = 0, home) {
  return prices
    .map(([name, aud, pct]) => [
      name,
      (includeRefund && name !== home ? aud : aud / (1 - pct / 100)) + cost,
      pct,
    ])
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
// Catalogue values are AUD. Convert and round per item before adding one fee per bag.
function compareBag(entries, home, refund, rate, fee, extra) {
  if (![rate, fee, extra].every(Number.isFinite) || rate <= 0 || fee < 0 || extra < 0)
    throw RangeError('Enter positive costs and a valid rate.')
  const lines = entries.map(
    (prices) =>
      new Map(
        quote(prices, refund, 0, home).map(([name, amount]) => [name, Math.round(amount * rate * 100)]),
      ),
  )
  if (!lines.length) return []
  return [...lines[0].keys()]
    .filter((name) => lines.every((line) => line.has(name)))
    .map((name) => {
      const parts = lines.map((line) => line.get(name))
      const subtotal = parts.reduce((sum, n) => sum + n, 0)
      const conversion = name === home ? 0 : Math.round((subtotal * fee) / 100)
      const costs = name === home ? 0 : Math.round(extra * 100)
      return { name, parts, subtotal, conversion, costs, total: subtotal + conversion + costs }
    })
    .sort((a, b) => a.total - b.total)
}
if (typeof module !== 'undefined') module.exports = { quote, basket, compareBag }
