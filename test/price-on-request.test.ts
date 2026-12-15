// Run with `npm test`: bundles this file with esbuild and runs it with node:test.
// Covers the optional "Price on request" path: products without a price can never reach the cart or checkout.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BY_SLUG, PRODUCTS, hasPrice, orderable } from "../src/catalog";
import { card } from "../src/html";
import { catalogData, product, category } from "../src/pages";

const priced = PRODUCTS.filter(hasPrice);
const onRequest = PRODUCTS.filter((p) => !hasPrice(p));

test("existing priced products keep working (backwards compatible)", () => {
  assert.ok(priced.length >= 29);
  for (const p of priced) {
    assert.equal(orderable(p.slug), p);
    const html = card(p, "USD");
    assert.match(html, new RegExp(`data-add="${p.slug}"`));
    const pg = product("USD", p.slug)!;
    assert.match(pg.body, /Add to cart/);
    assert.ok(pg.jsonLd!.some((j) => (j as { "@type": string })["@type"] === "Product"), `${p.slug} keeps Product + Offer`);
  }
  assert.deepEqual(Object.keys(catalogData()).sort(), priced.map((p) => p.slug).sort());
});

test("price-on-request products cannot be added to the cart or ordered", () => {
  assert.ok(onRequest.length > 0);
  const cat = catalogData();
  for (const p of onRequest) {
    assert.equal(orderable(p.slug), undefined, `${p.slug} must not be orderable`);
    assert.equal(cat[p.slug], undefined, `${p.slug} must not be in the cart catalog`);
    const html = card(p, "CAD");
    assert.doesNotMatch(html, /data-add=/);
    assert.match(html, /Price on request/);
    assert.match(html, new RegExp(`href="/fruit/${p.slug}#quote"`));
    assert.doesNotMatch(html, /\$|NaN|undefined/);
    const pg = product("USD", p.slug)!;
    const main = pg.body.split("You may also like")[0]!; // related cards below may be priced items
    assert.doesNotMatch(main, /data-add=|Add to cart|\bin stock\b/i);
    assert.doesNotMatch(pg.body, /\bNaN\b|\bundefined\b/);
    assert.match(pg.body, /id="quote"/);
    assert.match(pg.body, /data-contact/);
    assert.ok(!pg.jsonLd!.some((j) => (j as { "@type": string })["@type"] === "Product"), `${p.slug} has no Product markup without offers`);
    assert.ok(pg.title.length <= 65, `${p.slug} title ≤ 65`);
    assert.ok(pg.description.length >= 140 && pg.description.length <= 160, `${p.slug} description 140–160 (${pg.description.length})`);
  }
});

test("unknown or price-less slugs are rejected like before", () => {
  assert.equal(orderable("no-such-fruit"), undefined);
  assert.equal(orderable("cherimoya"), undefined);
  assert.equal(orderable("mangosteen"), BY_SLUG.get("mangosteen"));
});

test("frozen category lists only quote items", () => {
  const pg = category("USD", "frozen-fruit")!;
  assert.match(pg.body, /Price on request/);
  assert.doesNotMatch(pg.body, /data-add=/);
});
