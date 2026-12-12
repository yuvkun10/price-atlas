# Price Atlas

Explore the same device across markets, switch currency and compare a whole bag of configurations. The initial market is Australia.

[Open Price Atlas](https://yuvkun.me/price-atlas/index.html) · [Watch a comparison](https://yuvkun.me/media/price-atlas.mp4)

![Price Atlas in Australian dollars](preview.jpg)

## Run

Serve this directory with `python3 -m http.server 8080 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8080). Run `node --test` with Node 24 or newer. There is no install step.

Choose a configuration, add it to the bag and repeat with a second product. The bag only ranks markets with prices for every configuration. The URL preserves a product selection and local storage holds the bag.

## Data and assumptions

The portfolio catalogue is an illustrative snapshot dated 12 December 2026. Markets and models have different coverage. Figures are estimates, not live offers. Some devices have no price data. Currency data credits [ExchangeRate-API](https://www.exchangerate-api.com/). Refresh and verify data independently for any real-world use.

- Each fixture row contains a market, an estimated net AUD amount and a refund percentage. With refunds off, the app divides the amount by one minus the refund fraction. It then converts to the selected currency and rounds for display.
- Rankings use unrounded values. Comparisons omit shipping, FX fees, duty, eligibility checks and warranty differences.
- The bag represents a single trip. A cheaper price on a partial set of products cannot win.

## Contribute

The calculations live in `pricing.js`. Add a test covering missing markets and refund behaviour for calculation changes. Check both appearance modes and a 375 px viewport. The catalogue references product photography and starting prices from [Apple Australia](https://www.apple.com/au/store) in store.js. The starting price is for a product family and may differ from a selected configuration. The app loads external photos from Apple’s CDN and falls back to CSS drawings if an image is unavailable. The catalogue shows products with prices.

MIT covers the application code. The sample data and third-party images are separate. Apple retains rights to its images. Geist carries its [OFL notice](Geist-OFL.txt). Independent project with no Apple affiliation.
