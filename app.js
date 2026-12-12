const $ = (s) => document.querySelector(s),
  main = $('main'),
  market = $('#market'),
  priced = items.filter((x) => x.prices.length)
priced.unshift(
  ...priced.splice(
    priced.findIndex((item) => item.id === 'iphone-17'),
    1,
  ),
)
const categories = [
  'All products',
  'Laptops',
  'Computers',
  'Phones',
  'Tablets',
  'Audio',
  'Watches',
  'Gaming',
  'Displays',
  'TV & Home',
]
let country = 'Australia',
  featured = 0,
  category = categories[0],
  brand = '',
  query = '',
  refund = false
let bag = []
try {
  bag = JSON.parse(localStorage.atlasBag || '[]').filter(
    (key) => typeof key === 'string' && configuration(key),
  )
} catch {}
function configuration(key) {
  const [id, pos] = key.split('/'),
    item = items.find((i) => i.id === id)
  if (!item) return
  const entry = [[item.spec, item.prices], ...item.choices][Number(pos)]
  return entry?.[1]?.length ? { item, spec: entry[0], prices: entry[1] } : null
}
function sync() {
  $('#bag').textContent = 'Bag (' + bag.length + ')'
  try {
    localStorage.atlasBag = JSON.stringify(bag)
  } catch {}
}
sync()
market.innerHTML = Object.entries(markets)
  .map(
    ([name, [flag, c]]) => '<option value="' + name + '">' + flag + ' ' + name + ' · ' + c + '</option>',
  )
  .join('')
market.onchange = () => {
  country = market.value
  extra = 0
  render()
}
function money(n) {
  const currency = markets[country][1]
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency, maximumFractionDigits: 0 })
    .format(n * rates[currency])
    .replace(/^\$/, currency === 'AUD' ? 'A$' : '$')
}
function sorted(prices) {
  return quote(prices, refund, 0, country)
}
function ranks(rows, limit = rows.length, combined = false) {
  const base = rows.find(([name]) => country === name)?.[1]
  return rows
    .slice(0, limit)
    .map(
      ([name, n, r], i) =>
        '<div class="rank"><span>' +
        String(i + 1).padStart(2, '0') +
        '</span><div><b>' +
        markets[name][0] +
        '　' +
        name +
        '</b><br><i>' +
        (combined
          ? 'Bag total with costs'
          : r && refund && name !== country
            ? '−' + r + '% tourist refund (est.)'
            : 'Listed price estimate') +
        '</i></div><div><b>' +
        money(n) +
        '</b><br><i class="save">' +
        (name === country ? 'Your benchmark' : base ? ((n / base - 1) * 100).toFixed(1) + '%' : '') +
        '</i></div></div>',
    )
    .join('')
}
function art(item, spec = item.spec) {
  const source = catalogue[item.id]
  if (!source) return drawing(item)
  return `<div class="photo art"><img alt="${item.title}" loading="lazy" referrerpolicy="no-referrer" src="${source.finishes?.[spec.split(' · ').at(-1).toLowerCase().replaceAll(' ', '')] || source.image}"></div>`
}
document.addEventListener(
  'error',
  (event) => {
    const img = event.target
    if (!(img instanceof HTMLImageElement) || !img.closest('.photo')) return
    const item = items.find((i) => i.title === img.alt)
    if (item) img.closest('.photo').outerHTML = drawing(item)
  },
  true,
)
function storeLink(item) {
  const offer = catalogue[item.id]
  if (!offer) return ''
  return `<a class="store" href="${offer.link}" target="_blank" rel="noreferrer">Apple AU from A$${offer.from.toLocaleString('en-AU')} ↗</a>`
}
function drawing(item) {
  const model = items.indexOf(item)
  const hue = ['#6af6fa', '#fc88d5', '#858996', '#dcc3ff', '#fd984c', '#4e86f1'][model % 6]
  if (
    ['Laptops', 'Displays', 'Phones', 'Tablets', 'Watches'].includes(item.category) ||
    item.title === 'iMac'
  ) {
    const kind = item.title === 'iMac' ? 'Displays' : item.category
    const shapes = {
      Laptops: [192, 121, 7],
      Displays: [208, 125, 5],
      Phones: [81, 160, 16],
      Tablets: [121, 159, 8],
      Watches: [97, 112, 26],
    }
    const [w, h, r] = shapes[kind],
      x = (360 - w) / 2,
      y = kind === 'Displays' ? 25 : (212 - h) / 2
    const outer =
      kind === 'Laptops'
        ? '<div class="hinge"></div>'
        : kind === 'Displays'
          ? '<div class="stand"></div>'
          : kind === 'Watches'
            ? '<div class="strap"></div>'
            : ''
    return (
      '<div class="art"><div class="product ' +
      kind +
      '" style="--tone:' +
      hue +
      ';width:' +
      w / 3.6 +
      '%;height:' +
      h / 2.12 +
      '%;left:' +
      x / 3.6 +
      '%;top:' +
      y / 2.12 +
      '%;border-radius:' +
      r / 3.6 +
      'cqw">' +
      outer +
      '<div class="glass"></div></div></div>'
    )
  }
  return (
    '<div class="art"><div class="device ' +
    item.category.split(' ')[0] +
    '" style="--tint:' +
    ['#55cbd5', '#f692ce', '#666678', '#7e97f6'][items.indexOf(item) % 4] +
    '"></div></div>'
  )
}
function showFeatured() {
  const item = priced[featured],
    rows = sorted(item.prices),
    [best, n] = rows[0],
    base = rows.find((x) => x[0] === country)
  $('.feature').innerHTML = `
   <div class="statement"><small>${item.brand}　 /　 ${item.category}</small><h1>${item.title}</h1>
   <p>${item.spec}</p><strong>${money(n)}</strong>
   <p>Lowest in ${markets[best][0]} ${best}${base && best !== country ? ' · ' + money(base[1] - n) + ' below ' + country : ''}</p>
   <a class="btn" href="#${item.id}">Compare ${rows.length} markets</a>
   ${storeLink(item)}</div>
   ${art(item)}
   <div class="controls"><button aria-label="Previous">‹</button><span>${featured + 1} / ${priced.length}</span><button aria-label="Next">›</button></div>`
  $('.feature .controls').insertAdjacentHTML(
    'afterbegin',
    '<select aria-label="Featured product" id="featured">' +
      priced
        .map(
          (v, i) =>
            '<option value="' +
            i +
            '" ' +
            (i === featured ? 'selected' : '') +
            '>' +
            v.title +
            '</option>',
        )
        .join('') +
      '</select>',
  )
  $('#featured').onchange = (e) => {
    featured = Number(e.target.value)
    showFeatured()
    $('#featured').focus({ preventScroll: true })
  }
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
    $('.feature .art').animate(
      [
        { opacity: 0.35, transform: 'translateX(6px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 260 },
    )
  document.querySelectorAll('.controls button').forEach(
    (b, i) =>
      (b.onclick = () => {
        featured = (featured + (i ? 1 : -1) + priced.length) % priced.length
        showFeatured()
        document.querySelectorAll('.controls button')[i]?.focus({ preventScroll: true })
      }),
  )
}
function filter() {
  const results = priced.filter(
    (i) =>
      (category === categories[0] || i.category === category) &&
      (!brand || i.brand === brand) &&
      (i.title + ' ' + i.spec + ' ' + i.brand).toLowerCase().includes(query.trim().toLowerCase()),
  )
  $('#count').textContent = results.length + ' products'
  $('.grid').innerHTML =
    results
      .map((item) => {
        const rows = sorted(item.prices)
        return (
          '<a class="card" href="#' +
          item.id +
          '"><div class="row"><small>' +
          item.brand +
          ' · ' +
          item.category +
          ' · ' +
          (item.choices.length + 1) +
          (item.choices.length ? ' configurations' : ' configuration') +
          '</small>↗</div><h3>' +
          item.title +
          '</h3><div class="spec">' +
          item.spec +
          '</div>' +
          art(item) +
          (rows.length
            ? '<hr><div class="row"><small>LOWEST TRACKED PRICE</small><b>' +
              money(rows[0][1]) +
              '</b></div>' +
              '' +
              '<div class="compare-cta">Compare ' +
              rows.length +
              ' countries <span>→</span></div>'
            : '<p>Prices pending</p>') +
          '</a>'
        )
      })
      .join('') || '<p>No matching devices.</p>'
}
const toggle = () =>
  '<label><input id="refund" type="checkbox" ' +
  (refund ? 'checked' : '') +
  '>Estimate overseas tourist refunds</label>'
function home() {
  main.innerHTML =
    '<section class="hero"><div class="feature"></div></section><section id="index"><small>Sample prices · 12 Dec 2026</small><div class="row"><h2>Explore the range.</h2><span class="spec">Compared with <b>' +
    country +
    ' ' +
    markets[country][0] +
    '</b></span></div><div class="tabs">' +
    categories
      .filter((c) => c === categories[0] || priced.some((item) => item.category === c))
      .map((c) => '<button class="' + (c === category ? 'active' : '') + '">' + c + '</button>')
      .join('') +
    '</div><div class="filters"><select aria-label="Brand" id="brand"><option value="">All brands</option>' +
    [...new Set(priced.map((i) => i.brand))]
      .sort()
      .map((b) => '<option>' + b + '</option>')
      .join('') +
    '</select><input type="search" placeholder="Find a product" aria-label="Find a product"></div><div class="row count"><span id="count"></span>' +
    toggle() +
    '</div><div class="grid"></div></section>'
  showFeatured()
  filter()
  const search = $('[type=search]')
  search.value = query
  search.oninput = () => {
    query = search.value
    filter()
  }
  $('#brand').value = brand
  $('#brand').onchange = (e) => {
    brand = e.target.value
    filter()
  }
  document.querySelectorAll('.tabs button').forEach(
    (b) =>
      (b.onclick = () => {
        $('.tabs .active').classList.remove('active')
        category = b.textContent
        b.classList.add('active')
        filter()
      }),
  )
}
let destination = '',
  fee = 0,
  extra = 0
function showBag() {
  const entries = bag.map(configuration),
    currency = markets[country][1]
  const formatted = (n) =>
    new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
      .format(n / 100)
      .replace(/^\$/, currency === 'AUD' ? 'A$' : '$')
  const prices = entries.map((e) => e.prices)
  function calculate() {
    return compareBag(prices, country, refund, rates[currency], fee, extra)
  }
  const marketsWithPrices = calculate().filter((r) => r.name !== country)
  if (!marketsWithPrices.some((x) => x.name === destination))
    destination = marketsWithPrices[0]?.name || ''
  main.innerHTML = `<section class="list"><h2>Your bag.</h2><p>Compare the cost of buying these configurations in one market.</p>
 ${entries.map(({ item, spec }, n) => `<div class="bagrow"><a href="#${bag[n]}"><b>${item.title}</b><br>${spec}</a><button data-remove="${n}">Remove</button></div>`).join('')}
 <a href="#index" class="btn">Explore products</a><div class="count">${toggle()}</div>
 ${
   destination
     ? `<div class="compare"><h3>Is it worth buying overseas?</h3>
 <div class="inputs"><label>Compare with<select id="target">${marketsWithPrices.map(({ name }) => `<option value="${name}" ${name === destination ? 'selected' : ''}>${markets[name][0]} ${name}</option>`).join('')}</select></label>
 <label>Card fee (%)<input id="fee" type="number" inputmode="decimal" min="0" max="100" step="0.01" value="${fee}"></label>
 <label>Other costs (${currency})<input type="number" inputmode="decimal" id="extra" min="0" max="100000000" step="0.01" value="${extra}"></label></div>
 <div id="comparison" aria-live="polite"></div><small>We apply the card fee to the estimated overseas subtotal after any refund. Add shipping, duties or other costs once per bag. Estimates in ${currency}.</small></div>`
     : ''
 }<div id="rankings"></div></section>`
  function refresh() {
    if (destination) {
      if (!$('#fee').validity.valid || !$('#extra').validity.valid) {
        $('#comparison').textContent =
          'Check both costs. Use a fee from 0 to 100% and non-negative costs with up to two decimal places.'
        $('#rankings').textContent = ''
        return
      }
      destination = $('#target').value
      fee = Number($('#fee').value)
      extra = Number($('#extra').value)
    }
    const rows = calculate(),
      home = rows.find((r) => r.name === country),
      abroad = rows.find((r) => r.name === destination)
    if (abroad) {
      const saving = home?.total - abroad.total
      $('#comparison').innerHTML =
        `<strong>${!home ? 'No complete price for ' + country : saving === 0 ? 'Same total as ' + country : formatted(Math.abs(saving)) + (saving > 0 ? ' less' : ' more') + ' than ' + country}</strong>
 <dl>${abroad.parts.map((part, i) => `<div><dt>${entries[i].item.title}</dt><dd>${formatted(part)}</dd></div>`).join('')}
 <div><dt>Card fee</dt><dd>${formatted(abroad.conversion)}</dd></div>
 <div><dt>Other costs</dt><dd>${formatted(abroad.costs)}</dd></div>
 <div><dt>${destination}</dt><dd>${formatted(abroad.total)}</dd></div>
 ${home ? `<div><dt>${country}</dt><dd>${formatted(home.total)}</dd></div>` : ''}</dl>`
    }
    $('#rankings').innerHTML = rows.length
      ? ranks(
          rows.map((r) => [r.name, r.total / 100 / rates[currency], 0]),
          rows.length,
          true,
        )
      : entries.length
        ? 'No market has all these configurations.'
        : 'Add a configuration from a product page.'
  }
  document.querySelectorAll('.inputs input,.inputs select').forEach((el) => (el.oninput = refresh))
  refresh()
  document.querySelectorAll('[data-remove]').forEach(
    (b) =>
      (b.onclick = () => {
        bag.splice(Number(b.dataset.remove), 1)
        sync()
        render()
      }),
  )
}
function detail(item, index) {
  if (!Number.isInteger(index) || index < 0 || index > item.choices.length) index = 0
  const key = item.id + '/' + index

  const options = [[item.spec, item.prices], ...item.choices]
  const [spec, prices] = options[index] || options[0]
  const parts = options.map(([s]) => s.split(' · '))
  const selectors =
    item.id === 'macbook-air'
      ? [0, 3, 5, 6, 4]
          .map(
            (j, k) =>
              '<h4>' +
              ['Size', 'GPU', 'Memory', 'Storage', 'Colour'][k] +
              '</h4>' +
              [...new Set(parts.map((p) => p[j]))]
                .map((value) => {
                  const active = spec.split(' · '),
                    score = (p) => p.filter((x, i) => x === active[i]).length
                  const nearest = parts
                    .filter((p) => p[j] === value)
                    .sort((a, b) => score(b) - score(a))[0]
                  return (
                    '<button class="' +
                    (active[j] === value ? 'active' : '') +
                    '" data-index="' +
                    parts.indexOf(nearest) +
                    '">' +
                    value +
                    '</button>'
                  )
                })
                .join(''),
          )
          .join('')
      : ''
  main.innerHTML =
    '<p><a href="#index">← All products</a></p><section class="details"><div><small>' +
    item.brand +
    ' / ' +
    item.category +
    '</small><h1>' +
    item.title +
    '</h1><p>' +
    spec +
    '</p>' +
    storeLink(item) +
    selectors +
    (options.length > 1
      ? '<h4>Available configurations</h4><select aria-label="Configuration" id="config">' +
        options
          .map(
            ([s], i) =>
              '<option value="' + i + '" ' + (s === spec ? 'selected' : '') + '>' + s + '</option>',
          )
          .join('') +
        '</select>'
      : '') +
    (prices.length
      ? '<button class="btn" id="add">' + (bag.includes(key) ? 'View bag' : 'Add to bag') + '</button>'
      : '') +
    '</div>' +
    art(item, spec) +
    '</section><section class="list"><div class="count"><b>' +
    item.title +
    '</b>' +
    toggle() +
    '</div><h2>Prices around the world</h2>' +
    (prices.length ? ranks(sorted(prices)) : '<p>Prices pending for this configuration.</p>') +
    '</section>'
  if ($('#add'))
    $('#add').onclick = () => {
      if (!bag.includes(key)) {
        bag.push(key)
        sync()
      }
      location.hash = 'bag'
    }
  const choose = (n) => (location.hash = item.id + '/' + n)
  if ($('#config')) $('#config').onchange = (e) => choose(e.target.value)
  document.querySelectorAll('[data-index]').forEach((b) => (b.onclick = () => choose(b.dataset.index)))
}
function render() {
  const [id, index] = location.hash.slice(1).split('/'),
    item = items.find((i) => i.id === id)
  if (id === 'bag') showBag()
  else if (item) detail(item, Number(index))
  else home()
  $('#refund').onchange = (e) => {
    refund = e.target.checked
    const y = scrollY
    render()
    scrollTo(0, y)
    $('#refund').focus({ preventScroll: true })
  }
}
window.onhashchange = (e) => {
  render()
  if (location.hash === '#index') $('#index').scrollIntoView()
  else if (!e || new URL(e.oldURL).hash.split('/')[0] !== location.hash.split('/')[0]) scrollTo(0, 0)
}
window.onhashchange()
const compactMarket = matchMedia('(max-width:480px)')
function labelMarkets() {
  for (const option of market.options) {
    const [flag, code] = markets[option.value]
    option.textContent =
      compactMarket.matches && option.selected
        ? flag + ' ' + code
        : flag + ' ' + option.value + ' · ' + code
  }
}
compactMarket.addEventListener('change', labelMarkets)
market.addEventListener('change', labelMarkets)
labelMarkets()
