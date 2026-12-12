const test = require('node:test'),
  assert = require('node:assert/strict')
const { quote, basket } = require('./pricing')
const a = [
    ['A', 90, 10],
    ['B', 92, 0],
  ],
  b = [
    ['B', 110, 0],
    ['C', 80, 0],
  ]
test('refund setting can change rank without mutating the catalogue', () => {
  assert.equal(quote(a, true)[0][0], 'A')
  assert.equal(quote(a, false)[0][0], 'B')
  assert.equal(quote(a, false)[1][1], 100)
  assert.equal(a[0][1], 90)
})
test('basket excludes markets without every configuration', () => {
  assert.deepEqual(basket([a, b], false), [['B', 202, 0]])
  assert.deepEqual(basket([], false), [])
})
test('all fixture prices have currency, positive amounts and plausible percentages', () => {
  const data = JSON.parse(
    require('fs').readFileSync('data.js', 'utf8').split('=').slice(1).join('=').trim().replace(/;$/, ''),
  )
  for (const item of data.items)
    for (const prices of [item.prices, ...item.choices.map((x) => x[1])]) {
      assert.equal(new Set(prices.map((row) => row[0])).size, prices.length)
      for (const [name, n, r] of prices) {
        assert.ok(data.rates[data.markets[name][1]] > 0)
        assert.ok(n > 0 && r >= 0 && r < 100)
      }
    }
})
