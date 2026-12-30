# Notes for AI agents — exoticfreshfruitsllc.com
- Client site: **Exotic Fresh Fruits LLC** (Ohio, charter 3870713), warehouse 3298 Sterlingwood Ln, Perrysburg, OH 43551, sales@exoticfreshfruitsllc.com. Phone/WhatsApp are placeholders in `src/site.ts` (hidden until filled). Never invent company details, reviews or certifications.
- Plain Cloudflare Worker (TypeScript, server-rendered HTML, no framework), D1 `exoticfreshfruitsllc`, static files in `public/`. English only (en-US), no language prefix.
- Routing, forms, emails, sitemap: `src/index.ts` · pages: `src/pages.ts` · layout + product card: `src/html.ts` · FAQ, terms, privacy + mini markdown: `src/content.ts` · business details and promises: `src/site.ts`.
- Catalog: `src/catalog.ts` — `PRODUCTS` (retail, prices shown, USD) and `CASES` (wholesale "from" prices per case supplied by the client). Slugs are permanent URLs — never rename; add a redirect if one must change.
- "Price on request" items: leave `price` out of a `PRODUCTS` entry. The item then shows "Price on request" with a price-request form, is never in the cart or `/api/order`, and gets no Product JSON-LD. Never invent a price. `npm test` covers this. Illustrations for fruit without a free photo live in `public/img/art/*.svg` (img: "art/<name>.svg").
- Business rules (client's decisions): consumer + wholesale; US (lower 48 + DC, no AK/HI, no P.O. boxes) and Canada (full service, consumer and trade). Payment is manual only (Zelle, Chime, Apple Pay, Cash App, bank transfer) — no card checkout. Consumer (shop) shipping is **free to the lower 48 + DC** (client decision 2026-12-30); **Canada is quoted by email after the order**; wholesale freight is quoted. Never publish a Canadian shipping fee or any delivery-time promise. Wholesale minimum **$1,000**; wholesale prices are "from" prices, confirmed by quote.
- Images: `public/img/*.webp` are Pexels photos (free licence) plus the client's own hero photo (`hero.webp`). Only add free-licence or client photos — never copy images from other shops (e.g. myexoticfruit.com, the design reference).
- Google Merchant Center: feed at `/merchant-feed.xml` (`merchantFeed()` in `src/index.ts`) = priced products without `photoPending`. Set `photoPending: true` on an item whose photo doesn't show exactly that item; remove it when a real photo is added. It carries free shipping per lower-48 state + DC and is for the US only (client decision). Refund rules: `/returns` (`RETURNS` in `src/content.ts`) must match `TERMS`. Don't use sales claims such as "best seller" without order data.
- Scroll animations: `public/motion.js` + the motion block at the end of `public/styles.css` (data-story/data-chap/data-fly/data-split/data-stagger/data-reveal).
- Run `npm run check` before committing. Bump `?v=` on styles.css/app.js in `src/html.ts` after changing them.

## SEO (automated tasks run on this repo)
- Deploys from `main` (Cloudflare Workers Builds: push = deploy).
- Guides: `src/guides.ts` (format notes at top). Served at `/guides/<slug>`. Append to `GUIDES` with `published: "YYYY-MM-DD"`, unique slug, title ≤ 65 chars, description 110–160 chars, `img` = an existing file in public/img.
- Real internal URLs: `/`, `/shop`, `/shop/exotic-fruit`, `/shop/everyday-fruit`, `/shop/fruit-boxes`, `/fruit/<slug>` (PRODUCTS), `/wholesale`, `/how-to-order`, `/shipping`, `/returns`, `/canada`, `/faq`, `/about`, `/contact`, `/guides`, `/guides/<slug>`.
- Sitemap `/sitemap.xml` is built in `src/index.ts`; static pages use `CONTENT_UPDATED` — bump it only when those pages really change. Guides use their own dates. /cart, /thanks, /terms, /privacy are noindex on purpose.
- Schema: GroceryStore (site-wide), WebSite, ItemList on listings, Product + Offer on /fruit pages, FAQPage on /faq and /wholesale, Article on guides, BreadcrumbList.
- Log every SEO change in `seo/log.md`. IndexNow key: `49adc5740592dd40e3f2b626bf9da8cd` (file in `public/`).
- Market: US + Canada consumers and trade buyers (American English). Topics: how to choose/eat/store each exotic fruit (mangosteen, rambutan, lychee, longan, dragon fruit, passion fruit, soursop, durian, jackfruit, guava, papaya, star fruit), fruit gift boxes and occasions, exotic fruit delivery to specific US states/cities and Canada, wholesale buying (case sizes, pallet counts, produce for juice bars/restaurants/grocery stores, seasonality).
- Never: health or cure claims, invented statistics, prices in guide text, shipping fees or delivery-time promises, promises beyond `PROMISES`, changing prices, payment methods, contact or company details, or URLs.

## Local
`npm install && npx wrangler d1 migrations apply exoticfreshfruitsllc --local && npx wrangler dev --port 8787 --ip 127.0.0.1` · `npm run check`
