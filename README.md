# Price Atlas

Explore the same device across markets, switch currency and compare a whole bag of configurations. The initial market is Australia.

[Open Price Atlas](https://yuvkun.me/price-atlas/index.html) · [Watch a comparison](https://yuvkun.me/media/price-atlas.mp4)

![Price Atlas in Australian dollars](preview.jpg)

## Run the portfolio version

The primary application is in [index](index/). It adapts [the-device-index at 2f6f6f1](https://github.com/yc-codes/the-device-index/tree/2f6f6f1e415c68de7eed25a7bd066ad141c1aeb6), republished with the author's permission. The collected data snapshot is from revision `ab01830cf5ae0acbe0967ea4c680d75c215f23f1`. No collector or schedule is required to run the site.

```sh
cd index
bun install --frozen-lockfile
bun run typecheck
bun run test
bun run portfolio
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [the local app](http://127.0.0.1:8080/index.html). The static build uses hash navigation and the included data. Choose a product configuration and use the bag to compare markets where every item has a price. The initial region is Australia. Select a destination to factor in a card percentage and one-off costs. Configurations persist in local storage.

Prices, exchange rates and refund assumptions reflect a snapshot. Check the store and eligibility rules before purchase. Availability differs by configuration. The independent vanilla JS prototype at the root uses illustrative fixtures and has separate tests in `pricing.test.cjs`.

## Source and rights

The root MIT licence covers original Price Atlas code only. The imported Device Index source is republished with permission and is outside that grant. Data, manufacturer images and branding remain subject to their respective terms. Product photography loads from manufacturer CDNs including [Apple Australia](https://www.apple.com/au/store). Geist carries its [OFL notice](Geist-OFL.txt). Independent project with no Apple affiliation.
