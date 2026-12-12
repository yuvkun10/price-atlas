import { useEffect, useRef, useState } from "react";
import { usePreferences } from "./layout";
import { useMeta } from "../api";
import { getProduct } from "../data";
import { rankPrices } from "../pricing";
import type { Variant } from "../types";
import { RefundToggle } from "./prices";
type Entry = { key: string; name: string; variant: Variant };
const key = "atlas-configurations-v2";
const event = "price-atlas:add";
export function addConfiguration(id: string, variant: string) {
  window.dispatchEvent(new CustomEvent(event, { detail: id + "/" + variant }));
}
export function Bag() {
  const dialog = useRef<HTMLDialogElement>(null);
  function openBag() {
    const el = dialog.current;
    if (!el) return;
    el.showModal();
    el.scrollTop = 0;
  }
  const { country, currency, refund } = usePreferences();
  const { data } = useMeta();
  const [ids, update] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [lines, show] = useState<Entry[]>([]);
  const [pending, busy] = useState(true);
  const [warning, warn] = useState("");
  const [fee, setFee] = useState("");
  const [cost, setCost] = useState("");
  const [destination, choose] = useState("");
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(saved))
        update(saved.filter((x) => typeof x === "string").slice(0, 100));
    } catch {
      warn("Local storage unavailable. This bag will last for this visit.");
    }
    setLoaded(true);
    function add(e: Event) {
      const id = (e as CustomEvent<string>).detail;
      update((prev) => [...new Set([...prev, id])]);
      openBag();
    }
    window.addEventListener(event, add);
    return () => window.removeEventListener(event, add);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    let live = true;
    busy(true);
    Promise.all(
      ids.map(async (key) => {
        const [id, vid] = key.split("/");
        const item = await getProduct(id);
        const variant = item?.variants.find((v) => v.id === vid);
        return item && variant ? { key, name: item.name, variant } : null;
      }),
    )
      .then((values) => {
        if (!live) return;
        const next = values.filter((v): v is Entry => !!v);
        show(next);
        if (next.length !== ids.length)
          warn("A saved configuration is unavailable in this snapshot.");
        try {
          localStorage.setItem(key, JSON.stringify(ids));
        } catch {
          warn("Could not save the bag on this device.");
        }
      })
      .catch(() => {
        if (live)
          warn("Could not load your saved configurations. Try reloading.");
      })
      .finally(() => {
        if (live) busy(false);
      });
    return () => {
      live = false;
    };
  }, [ids, loaded]);
  const rates = data?.rates?.rates || {};
  const stores = Object.fromEntries(data.stores.map((s) => [s.code, s]));
  const prices = lines.map(({ variant }) => {
    const full = rankPrices(variant, stores, rates, {
      refund: false,
      now: Date.now(),
    });
    const estimated = rankPrices(variant, stores, rates, {
      refund,
      now: Date.now(),
    });
    return new Map(
      estimated.map((row) => [
        row.code,
        Math.round(
          100 *
            rates[currency] *
            (row.code === country
              ? full.find((r) => r.code === country)!.usd
              : row.usd),
        ),
      ]),
    );
  });
  const valid =
    Number(fee) >= 0 &&
    Number(fee) <= 100 &&
    Number(cost) >= 0 &&
    Number(cost) < 1e9;
  const rows = Object.keys(stores)
    .filter((c) => prices.length && prices.every((p) => p.has(c)))
    .map((c) => {
      const parts = prices.map((p) => p.get(c)!);
      const base = parts.reduce((a, b) => a + b, 0);
      const card = c === country ? 0 : Math.round((base * Number(fee)) / 100);
      const other = c === country ? 0 : Math.round(100 * Number(cost));
      return { c, parts, card, other, total: base + card + other };
    })
    .sort((a, b) => a.total - b.total);
  const home = rows.find((r) => r.c === country);
  const away = rows.filter((r) => r.c !== country);
  const selected = away.find((r) => r.c === destination) || away[0];
  const money = (n: number) =>
    new Intl.NumberFormat("en-AU", {
      currency,
      style: "currency",
      currencyDisplay: "code",
      maximumFractionDigits: 2,
    }).format(n / 100);
  return (
    <>
      <button
        className="basket-link"
        onClick={openBag}
      >
        Bag ({ids.length})
      </button>
      <dialog className="atlas-bag" ref={dialog} aria-labelledby="bag-title">
        <div className="bag-heading">
          <h2 id="bag-title">Your bag</h2>
          <button
            aria-label="Close bag"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        {warning && <p role="status">{warning}</p>}
        {pending ? (
          <p>Loading configurations…</p>
        ) : !lines.length ? (
          <p>
            Open a device, choose a configuration and add it to compare markets.
          </p>
        ) : (
          <>
            {lines.map((item, i) => (
              <div className="bag-item" key={item.key}>
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.variant.label}</small>
                </div>
                <button
                  aria-label={"Remove " + item.name}
                  onClick={() => update(ids.filter((id) => id !== item.key))}
                >
                  Remove
                </button>
              </div>
            ))}
            {selected ? (
              <>
                <label>
                  Destination
                  <select
                    value={selected.c}
                    onChange={(e) => choose(e.target.value)}
                  >
                    {away.map(({ c }) => (
                      <option key={c} value={c}>
                        {stores[c].name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="fee-pair">
                  <label>
                    Card fee (%)
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={fee}
                      onChange={(e) => setFee(e.target.value)}
                      placeholder="0"
                    />
                  </label>
                  <label>
                    Other costs ({currency})
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={cost}
                      onChange={(e) => setCost(e.target.value)}
                      placeholder="0"
                    />
                  </label>
                </div>
                <RefundToggle id="bag-refund" />
                {valid ? (
                  <>
                    <h3 aria-live="polite">
                      {!home
                        ? "No home comparison"
                        : home.total === selected.total
                          ? "Same price as home"
                          : money(Math.abs(home.total - selected.total)) +
                            (home.total > selected.total ? " less" : " more") +
                            " than " +
                            stores[country].name}
                    </h3>
                    {selected.parts.map((v, i) => (
                      <div className="bag-item" key={lines[i].key}>
                        {lines[i].name}
                        <b>{money(v)}</b>
                      </div>
                    ))}
                    <div className="bag-item">
                      Fees and costs
                      <b>{money(selected.card + selected.other)}</b>
                    </div>
                    <div className="bag-item">
                      {stores[selected.c].name}
                      <b>{money(selected.total)}</b>
                    </div>
                    {home && (
                      <div className="bag-item">
                        {stores[country].name}
                        <b>{money(home.total)}</b>
                      </div>
                    )}
                    <small>
                      Overseas totals include one card fee after any refund and
                      one fixed cost per bag. Home prices exclude tourist
                      refunds.
                    </small>
                    <details>
                      <summary>All markets ({rows.length})</summary>
                      {rows.map(({ c, total }) => (
                        <div key={c} className="bag-item">
                          {stores[c].name}
                          <b>{money(total)}</b>
                        </div>
                      ))}
                    </details>
                  </>
                ) : (
                  <p>
                    Enter a fee from 0 to 100% and non-negative costs below one
                    billion.
                  </p>
                )}
              </>
            ) : (
              <p>
                No overseas market currently lists every configuration in this
                bag.
              </p>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
