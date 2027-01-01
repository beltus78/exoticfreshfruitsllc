# SEO log — exoticfreshfruitsllc.com

Every SEO change goes here (newest first): date, what changed, why.

## 2026-12-28 — Lead conversion: mobile CTA bar, shorter wholesale form
- Why: GA4 28 days — 26 real Google sessions (engaged ~164 s) but 5 form_start and 1 lead. On a phone (iPhone 13) the home page, product pages, category/area pages and /wholesale showed no Shop / Order / Quote button on the first screen (home hero picture + headline fill it).
- Sticky mobile CTA bar (≤760 px only, `.mcta` in src/html.ts + styles.css; body gets bottom padding so it never covers content; slides away while a lead form or the footer is on screen — app.js): default "Shop fruit" + "Wholesale quote"; priced product pages "Add to cart · <price>" + "Checkout"; price-on-request pages "Request a price" (#quote) + "Wholesale quote"; /wholesale "Start my wholesale quote" (#quote-form, also a hero button). Not shown on /cart, /thanks, /contact, /terms, /privacy. styles.css ?v=5, app.js ?v=5.
- /wholesale form: required fields 5 → 2 (contact name, email; plus cases or a list of fruit, as before). Business name and delivery city now optional; phone, business type, country, resale cert, timing and message grouped under "Optional details". Same fields and DB columns stored; emails handle blanks.
- Tested locally (Playwright, mobile): cart → order (row in orders, /thanks, generate_lead order), /wholesale with list and with cases ≥ $1,000 (rows, /thanks, generate_lead wholesale), /contact and the price-request form (rows, success message, generate_lead contact); invalid email/missing fields show a clear message and keep typed data; no console errors. Checkout, prices, payment methods, shipping wording and GA4/lead-event code unchanged.

## 2026-12-15 — Gap products added
- 16 new listings, all **Price on request** (no prices invented): exotic — cherimoya, sapodilla (chico/chikoo), mamey sapote, kiwano, feijoa, Buddha's hand, finger limes, yellow dragon fruit (pitahaya); boxes — mangosteen box (bulk), dragon fruit box, custom holiday exotic fruit gift box, corporate exotic fruit gift boxes; new category /shop/frozen-fruit — frozen durian pulp, frozen soursop (guanábana) pulp, frozen açaí pulp, frozen jackfruit.
- Why: owner's gap list (single-fruit boxes buyers search, frozen tropical fruit, holiday/corporate gifts); Search Console (28 days) shows box/gift queries ("order fruit box", "send fruit box", "tropical fruit basket", "unique fruit baskets") and many mangosteen misspellings (mongosteen, mangostien, mangostine, mangostein, măng cụt) landing on the mangosteen guide.
- Price-on-request path (backwards compatible): `price` is optional in `Product`. Without a price the card shows "Price on request" + "Ask" (link to the product's #quote form), the product page has no Add to cart, no Product/Offer JSON-LD (breadcrumbs only), an "Availability: sourced to order" fact and a price-request form posting to /api/contact (GA4 generate_lead unchanged). Such items are left out of the cart catalog and `/api/order` only accepts `orderable()` slugs. Tests: `npm test` (test/price-on-request.test.ts). Shop sort puts priceless items last (app.js ?v=3, styles.css ?v=2).
- "Also spelled" line on /fruit/mangosteen (new optional `aka` field) and in the mangosteen guide (mangostien, mongosteen, mangostine, mangostein; măng cụt, manggis) — no doorway pages.
- Images: no free-licence photos available for the new fruits, so they use our own drawn SVG illustration cards (public/img/art/*.svg, alt marked "illustration"); boxes reuse existing Pexels photos. Nothing copied from other shops.
- Frozen items: worded as sourced to order, ship separately from fresh cold-packed boxes, and we confirm whether/how we can ship frozen before the buyer orders (no frozen-shipping promise). Home page still shows the three original category tiles; frozen category appears in shop pills, footer and sitemap.
- Links: fruit-boxes category text, exotic fruits list guide ("Rarer fruits we source to order"), gift box guide, office/corporate guide, juice bar guide (frozen pulp), mangosteen guide (mangosteen box). CONTENT_UPDATED → 2026-12-15.
- Left out: frozen mango (everyday fruit, low exotic search value); separate pages for fruits already listed (rambutan, lychee, longan, passion fruit, soursop, durian, jackfruit, star fruit); spelling-variant pages (doorway risk).

## 2026-12-14 — Deep site check + SC-038 (merchant listings)
- Checks: `npm run check` passes; local + live crawl of all 163 sitemap URLs — 200, one H1, unique titles ≤ 65, descriptions 110–160, canonicals correct, OG tags, JSON-LD valid, no broken links/images, no placeholders, GA4 + lead events intact. Live: www/http → apex single 301, HSTS/nosniff/X-Frame-Options, TLS valid to 2027-01-12.
- SC-038: /fruit/ Offer JSON-LD now has `hasMerchantReturnPolicy` (MerchantReturnNotPermitted, US + CA, link /terms), matching /terms "Damaged or missing fruit" (fruit in good condition can't be returned; damaged fruit is replaced or refunded). `shippingDetails` deliberately left out — shipping is quoted per order and no fee or delivery time may be published, so that warning stays.
- Guide, delivery-area and city pages: the main photo (`g-hero`) had empty alt text; it now gets a descriptive alt from the photo name (e.g. "Fresh kiwi"). Small card images next to their own text labels stay decorative (alt="").

## 2026-12-15 — Exotic Fruit Delivery in the US: How It Works
- Added /guides/exotic-fruit-delivery-how-it-works (~1,140 words). Main keyword: "exotic fruit delivery"; secondary: best exotic fruit delivery, tropical fruit delivery, exotic fruit shipping.
- Source: Search Demand sheet row 7 (USA, queries "exotic fruit delivery / best exotic fruit delivery", position 39–52, landing /shipping, opportunity "no page").
- Content uses only what the site states: cold packing in insulated boxes with cold packs in Perrysburg OH, order → emailed total incl. shipping within one business day → manual payment (48 h hold) → ship next available shipping day with tracking; lower 48 + DC and Canada, no AK/HI/P.O. boxes/forwarders; ready-to-eat vs ripen-at-home fruit; 24 h damaged-fruit rule; gift checkbox + message at checkout. Adds buyer content: which fruits travel well, arrival checklist, per-fruit storage. No prices, shipping fees, delivery times or health claims. Does not overlap the Dec 11 distributor guide (wholesale) — consumer delivery only.
- Internal links: /shop (CTA), /shipping, /how-to-order, /canada, /exotic-fruit-delivery, /shop/fruit-boxes, /fruit/tropical-discovery-box-medium, 14 /fruit pages, storage, dragon fruit, papaya and gift box guides, /wholesale.
- Competitor findings: "best exotic fruit delivery" results are listicles (Daily Meal, foodfornet, Reviewed), Goldbelly marketplace listings and shop home pages (tropicalfruitbox, Miami Fruit, FruitGuys blog). None explains the delivery process or what to do with fruit on arrival — the gap this guide fills.
- Ideas for next time: link this guide from /shipping and the /exotic-fruit-delivery hub (bump CONTENT_UPDATED); "fruit delivery in winter / cold weather" guide; "how to ship fruit as a gift to Canada" angle.

## 2026-12-11 — New guide: exotic fruit distributor (US & Canada)
- Added /guides/exotic-fruit-distributor-us-canada ("Exotic Fruit Distributor for US & Canada: How Wholesale Works", ~1,200 words). Main keyword: "exotic fruit distributor"; secondary: exotic fruits distributor USA, wholesale exotic fruit supplier, Ohio fruit distributor.
- Source: Search Demand sheet row "exotic fruits distributor" (USA, 17 impressions, position 86, landing /about, opportunity "no page").
- Content uses only repo facts: case packs and origins from src/catalog.ts CASES, Perrysburg OH warehouse, business types from the /wholesale form (grocery, restaurant/caterer, juice bar/café, hotel/institution, reseller/distributor), $1,000 mixed minimum, full/mixed pallets, written quote within one business day, payment methods, Canada import note. No prices, shipping fees, delivery times or health claims.
- Internal links: /wholesale (CTA), case sizes, juice bar, restaurant and grocery guides, season calendar, 8 exotic /fruit pages, /exotic-fruit-delivery/ohio, /canada. /wholesale "Learn more" note now links the guide first (CONTENT_UPDATED → 2026-12-11).
- Competitor findings: "exotic fruits distributor USA" results are trade press (FreshPlaza, Produce News, Produce Report), importer profiles and directories (ProduceMarketGuide, Tridge) — none explains to a small business how buying from a distributor works (minimums, mixed pallets, quotes, Canada). That is the gap this guide fills.
- Ideas for next time: dedicated "exotic fruit wholesale Ohio / Midwest" angle on the Ohio region page; "how to receive and store produce deliveries" for small grocers; Canadian SFC licence vs customs broker explainer (general only).

## 2026-12-10 — PR #4 merged (delivery areas + guides live)
- PR #4 squash-merged at 21:47 UTC; Cloudflare Workers Builds did not start a build for the merge commit (no entry in build history), so this log-only commit was pushed to main to trigger the deploy.

## 2026-12-10 — Wholesale and occasion guides (batch 5)
- 5 guides in src/guides-trade.ts: wholesale-fruit-for-juice-bars-and-smoothie-shops, wholesale-exotic-fruit-for-restaurants-and-caterers, how-to-sell-exotic-fruit-in-a-grocery-store, lunar-new-year-fruit-gifts (LNY 2027 is Feb 6), office-fruit-delivery-and-corporate-fruit-gifts. Linked from the /wholesale FAQ note.
- Wholesale queries are dominated by directories (REKKI, ProduceMarketGuide, Tridge) with no buying advice — these guides fill that gap. No prices in text.
- Sitemap now 162 URLs; crawl clean.

## 2026-12-10 — Fruit guides batch (10 new how-to guides)
- New guides in src/guides-fruit.ts (spread into GUIDES): how-to-eat-soursop, how-to-eat-passion-fruit, what-does-durian-taste-like, how-to-cut-jackfruit, how-to-eat-guava, how-to-tell-if-papaya-is-ripe, how-to-eat-star-fruit, exotic-fruit-season-calendar, how-to-store-and-ripen-tropical-fruit, exotic-fruits-list-names-and-how-to-eat-them.
- Target queries ("how to eat soursop", "what does durian taste like", "how to cut jackfruit", "is papaya ripe", "exotic fruits list", "tropical fruit season") are ranked today by media how-tos (MasterClass, Tasting Table, Daily Meal, AOL) and shop pages (Miami Fruit, Tropical Fruit Box) — our guides answer the same questions and link straight to the product and delivery pages.
- Product pages now link their guide (PRODUCT_GUIDE in src/pages.ts) for soursop, passion fruit, durian, jackfruit, guava, papaya, star fruit, mangoes, bananas, kiwi.
- Star fruit guide carries a kidney-disease caution (safety note, not a health claim). No prices, shipping fees or delivery times.

## 2026-12-10 — Delivery-area pages, batch 3 (metro city pages)
- 35 city pages in src/locations/cities.ts (27 US metros incl. Columbus, Cleveland, Cincinnati, Toledo; 8 Canadian: Toronto, Ottawa, Montreal, Vancouver, Calgary, Edmonton, Winnipeg, Halifax). Each is written for that city (neighborhoods and markets, local communities, building/climate delivery tips, local wholesale buyers). Linked from their state/province page and a "Popular cities" list on the hub.
- Sitemap: 147 URLs; crawl clean.

## 2026-12-10 — Delivery-area pages, batch 2 (remaining US states)
- 34 more state pages in src/locations/us2.ts, so every lower-48 state, DC and every Canadian province/territory now has a page (62 regions). Each body is hand-written for that state (local crops vs imported fruit, the communities, markets and bases that drive demand, weather, local wholesale buyers).
- Sitemap: 112 URLs. Local crawl: all 200, titles ≤ 65, descriptions 110–160, unique, no broken links.

## 2026-12-10 — Delivery-area pages, batch 1 (state/province hubs)
- New section /exotic-fruit-delivery: hub, /united-states and /canada country pages, and 28 state/province pages (all 13 Canadian provinces and territories; OH, CA, TX, FL, NY, IL, PA, GA, NC, MI, NJ, VA, WA, MA, DC). Content in src/locations.ts + src/locations/*.ts; pages in src/pages.ts (deliveryHub, countryHub, region, city).
- Each region page has a unique, hand-written local section (what grows locally vs imported, the communities and markets that drive demand, local weather and receiving advice, local wholesale buyer types) plus shared useful blocks (cities list, seasonal fruit list from the catalog, ordering steps, FAQ). FAQPage + BreadcrumbList schema. City pages are supported but none added yet — only add one with real local substance (doorway-page risk).
- Competitor research: "exotic fruit delivery" + location queries are dominated by tropicalfruitbox.com, miamifruit.org, melissas.com, Goldbelly listings, Weee!/Instacart/HEB product pages and listicles (foodfornet, Taste of Home, Reviewed). None has state/province pages for exotic fruit delivery; Canada results are local Toronto services (Muddy Crops) and gift-basket sites. Search Console via Windsor was paused (plan limit) so no query data was used.
- Footer "Delivery areas" link on every page; /shipping links the hub (CONTENT_UPDATED → 2026-12-10).
- No prices, shipping fees, delivery times or health claims added.

## 2026-12-09 — Product pages, About and Contact (Search Console follow-up)
- Fix Queue sheet: no Exotic Fresh Fruits rows (Fix Queue, Search Demand, Competitor Watch), so changes were picked from Search Console (last 28 days, 134 query/page rows; still ~0 clicks).
- All 29 /fruit/<slug> pages: new "Buy … online" text under the product — delivery area (lower 48 + DC, Canada; no AK/HI/P.O. boxes), origin and season, how ordering works (total incl. shipping emailed within one business day, manual payment methods), links to /how-to-order, /shipping, /canada. Exotic fruit links its guide (mangosteen; rambutan/lychee/longan; dragon fruit); boxes link the gift box guide; everyday fruit with a matching wholesale case gets a "<fruit> wholesale" section with the case pack and links to /wholesale and the case-size guide (queries: "fresh strawberries wholesale", "longan fruit where to buy", "kiwi fruit online order", "send fruits online").
- /about: title "About Exotic Fresh Fruits — Ohio Exotic Fruit Wholesaler", new description; new sections "Exotic fruit wholesaler for businesses", "Exotic and fresh fruit delivered to your home", "How we work", "Learn about exotic fruit" with links to categories, top fruit and guides (query: "exotic fruits distributor", pos ~88).
- /contact: "Quick answers" list linking /how-to-order, /shipping, /canada, /shop/fruit-boxes, /faq.
- No prices in text, no shipping fees, delivery times, health claims or new company facts. CONTENT_UPDATED already 2026-12-09.

## 2026-12-09 — Quick wins from first Search Console data
- Source: Search Console (now connected in Windsor.ai), Dec 4–7: 394 impressions, 2 clicks, avg position ~29. Mangosteen guide 159 impressions (pos 31), dragon fruit guide 99 (pos 22).
- /guides/what-is-mangosteen-and-how-to-eat-it: added "Is mangosteen sweet?", "Mangosteen vs lychee and longan" and "When is mangosteen in season?" (queries: mangosteen flavor/sweet/season); description mentions season; updated 2026-12-09.
- /guides/how-to-tell-if-dragon-fruit-is-ripe: added a ripeness chart (list), "How to tell if a dragon fruit is bad" and a yellow dragon fruit section (queries: dragon fruit bad, ripeness chart, yellow dragon fruit ripe); links to /shop/fruit-boxes and the mangosteen guide; updated 2026-12-09.
- /shop/fruit-boxes: new text under the grid ("Send fruit online as a gift", "Which fruit box should I choose?") for "send fruits online" (pos 6.5) and "order fruit box" (pos 11); links each box, the holiday gift guide, /how-to-order and /wholesale. Categories can now carry optional `more` text (src/catalog.ts).
- CONTENT_UPDATED bumped to 2026-12-09 (/shop/fruit-boxes changed; /shipping, /faq and /fruit/kiwi changed Dec 5).
- No prices, shipping fees, delivery times or health claims added.

## 2026-12-05 — Daily site check
- Checks: `npm run check` passes; local (wrangler dev) and live crawl of all 47 sitemap URLs — 200, one H1, titles ≤ 65 and unique, descriptions 110–160, canonicals correct, OG tags, JSON-LD valid (Product always with Offer), no broken internal links/images, alt text present, no mixed content. /cart, /thanks, /terms, /privacy noindex as intended. robots.txt + sitemap OK. Live: HSTS, nosniff, X-Frame-Options present; www → apex single 301; TLS valid to 2027-01-03 (Cloudflare auto-renews).
- Fixed: delivery-time promise removed ("shipped overnight or 2-day") from `PROMISES.shipping` (shown on /shipping and the /faq answer + FAQPage schema) and from the /shipping meta description — the site must not publish delivery times. This also fixed the doubled "packed cold … packed cold" sentence on /shipping and /faq.
- Fixed: kiwi blurb "packed with vitamin C" (nutrition/health-style claim) → "Bright green flesh in a fuzzy brown skin." (/fruit/kiwi, /shop, /shop/everyday-fruit).
- Fixed: http:// requests returned 200 instead of redirecting. The Worker now sends http:// and www. to https://exoticfreshfruitsllc.com in one 301.
- IndexNow: full sitemap submitted 2026-12-05 (47 URLs, HTTP 200).

## 2026-12-04 — New guide: exotic fruit gift boxes for the holidays
- Added /guides/exotic-fruit-gift-box-holiday-guide ("Exotic Fruit Gift Box Guide: Holiday Fruit Gifts That Wow", ~1,100 words). Main keyword: "exotic fruit gift box"; secondary: holiday/Christmas fruit gift, tropical fruit gift basket.
- Search Console: SC not available via connector (site launched today) — topic picked from keyword research and the season.
- Competitor findings: Google results for "exotic fruit gift box christmas" are dominated by marketplaces and big gift-basket retailers (Goldbelly listings, 1-800-Flowers, Food Network roundups, Sam's Club/Walmart tropical boxes) and a European exotic-fruit shop. They are product listings, not buying guides — none explains box vs basket, which exotic fruits travel well in winter, ripening on arrival or gift-message tips. That is the gap this guide fills.
- Internal links (6): /shop/fruit-boxes, /fruit/tropical-discovery-box-medium, /fruit/exotic-fruit-gift-basket, /guides/what-is-mangosteen-and-how-to-eat-it, /guides/rambutan-vs-lychee-vs-longan, /how-to-order. No prices, shipping fees, delivery times or health claims.
- Ideas for next time: Lunar New Year fruit gifts (late Jan/Feb), "exotic fruit delivery" city/state pages (New York, Chicago, Toronto), soursop and passion fruit how-to guides, corporate fruit gifts (wholesale angle), juice bar wholesale fruit buying guide.

## 2026-12-04 — Live + indexing
- exoticfreshfruitsllc.com and www connected to the Worker (www → apex 301). Nameservers moved from name.com to Cloudflare; old parking A records removed.
- Search Console: sc-domain:exoticfreshfruitsllc.com verified by DNS TXT on the owner's Google account; /sitemap.xml submitted (first fetch showed "Couldn't fetch" — normal for a new property; Googlebot gets 200); homepage indexing requested.
- IndexNow: all 46 sitemap URLs submitted (HTTP 202).
- Live crawl: 46/46 sitemap URLs 200, titles ≤ 65, descriptions 110–160, canonicals correct.

## 2026-12-04 — Launch setup
- Site built on a plain Cloudflare Worker: home (scroll-story hero), /shop + 3 category pages, 29 product pages (/fruit/<slug>), /wholesale (case list + quote form), /how-to-order, /shipping, /canada, /faq, /about, /contact, /guides.
- Schema: GroceryStore (site-wide, Perrysburg OH address), WebSite, ItemList, Product + Offer on product pages, FAQPage on /faq and /wholesale, Article on guides, BreadcrumbList everywhere.
- Guides: what-is-mangosteen-and-how-to-eat-it, rambutan-vs-lychee-vs-longan, how-to-tell-if-dragon-fruit-is-ripe, wholesale-produce-case-sizes-and-pallet-counts.
- /sitemap.xml, robots.txt (blocks /api/, /cart, /thanks), canonical on every indexable page; /terms, /privacy, /cart, /thanks are noindex on purpose.
- IndexNow key 49adc5740592dd40e3f2b626bf9da8cd (public/49adc5740592dd40e3f2b626bf9da8cd.txt).

- 2026-12-11: GA4 lead events added — successful quote/order/contact/wholesale forms send generate_lead, account sign-ups send sign_up. GA tag and consent setup unchanged.

- 2026-12-17: GA4 WhatsApp tracking — every click on a WhatsApp link (wa.me / api.whatsapp.com) or WhatsApp button now sends the event whatsapp_click (link_url, link_text, page_path). GA tag and consent setup unchanged.

## 2026-12-18 — Site check (Project of the day)
- /fruit/deluxe-exotic-collection: SEO title "Deluxe Exotic Fruit Box (25+ Varieties) — US & Canada" (searches "exotic fruit deluxe", "exotic fruit boxes" from Canada/US; old title was the generic product template). H1, price and URL unchanged.

## 2026-12-18 — Mangosteen guide + product page (SEO articles run)
- Page improvement, /guides/what-is-mangosteen-and-how-to-eat-it (now ~1,280 words, updated 2026-12-18). Main keyword: "mangosteen fruit"; secondary: how to eat mangosteen, mangosteens, what does mangosteen taste like, is mangosteen sweet, mangosteen season.
- Sheet rows: Search Demand 2 (buy block + "mangosteens" plural in H2 and first paragraph), 3 (40–60-word taste answer under the H2 + "Is mangosteen sweet?" FAQ), 4 ("mangosteen fruit" in guide and product titles, product links), 5 (season section — already there since Dec 9, now also an FAQ + season calendar link), 122 (numbered "How to open and eat a mangosteen" near the top + "How to choose mangosteens" checklist + "How to tell if a mangosteen is bad"); Competitor Watch 28 (clear "Buy fresh mangosteens" block near the top linking /fruit/mangosteen, /fruit/mangosteen-box, /shop/fruit-boxes) and 30 (delivery-area note: lower 48 + DC and Canada, no AK/HI/P.O. boxes; "Also spelled" line kept).
- Guide changes: new title "What Is Mangosteen Fruit? Taste, How to Eat It & How to Pick One", new description; "Ways to enjoy mangosteen" (fruit salad, yogurt/ice cream, smoothie/sorbet, drinks); closing CTA to /fruit/mangosteen, /fruit/mangosteen-box, /shop/exotic-fruit, /wholesale; links to season calendar and storage guides. New 5-question FAQ block with FAQPage schema.
- /fruit/mangosteen: seoTitle "Mangosteen Fruit — Buy Fresh Mangosteens Online, US & Canada" + seoDesc (149 chars). URL, price and H1 unchanged. CONTENT_UPDATED not bumped (only this one product page changed).
- Code: `Guide` has an optional `faq` ([q, a] pairs → "Questions" block + FAQPage JSON-LD). Mini-markdown `md()` now renders "1. " lines as numbered lists (<ol>); this also fixes the 5-step list in /guides/exotic-fruit-distributor-us-canada, which used to render as one run-on paragraph. styles.css `.prose ol` padding, ?v=3.
- Checks: `npm run check` + `npm test` pass; local crawl of all 181 sitemap URLs 200; guide and product page one H1, correct title/description/canonical; all internal links on the guide 200.
- Competitor findings: "how to eat mangosteen" is ranked by media how-tos (AOL/Allrecipes "10 ways to eat a mangosteen", This Healthy Table, The Woks of Life, Know Your Produce), health sites (Healthline, Tua Saúde — health angle we must not use) and Frieda's product page. They have step photos; none combines the how-to with a buyable box and delivery area — our gap to own.
- Ideas for next time: step-by-step photos of opening a mangosteen (client's own or a free-licence photo); same "buy block + numbered how-to + FAQ" pattern on the dragon fruit and rambutan guides; SD 124 / CW 79 (wholesale importer intent → strengthen /wholesale with sections for restaurants, juice bars, grocers); SD 123 holiday gift links on the gift-box guide.

## 2026-12-21 — Site check (deep)
- Build: `npm install` + `npm run check` (tsc) pass; `npm test` 4/4 pass.
- Local (wrangler dev) crawl of all 181 sitemap URLs + /cart, /thanks, /terms, /privacy: all 200, one H1 each, titles unique and ≤ 65 chars, descriptions 110–160, canonicals correct, og:title/description/image present, every JSON-LD block parses (no Product without offers), 226 internal links/images all 200, alt text present, no mixed content. /cart, /thanks, /terms, /privacy noindex as intended; robots.txt and sitemap valid.
- Rules: no placeholders ("[…]", empty labels, "000" numbers), no phone/WhatsApp links shown (placeholders stay hidden), no shipping fees or delivery-time promises, no health claims. GA4 G-QW82KKTSB7 on every page (old G-TWK3D5W4EF absent); `__waTrack` and `__leadEvents` blocks still at the top of public/app.js.
- Live: same 181 URLs all 200 and pass the same checks; live matches the local build (sitemap identical, titles and asset versions match). Home ~220–270 ms, robots.txt/sitemap.xml ~0.2 s. http:// and www. → https://exoticfreshfruitsllc.com in one 301. TLS valid to 2027-01-17. HSTS, nosniff, X-Frame-Options SAMEORIGIN present. /wholesale, /cart, /contact, /how-to-order 200.
- No problems found; no site changes.

## 2026-12-22 — /wholesale rebuilt as the exotic fruit supplier page (SEO articles run)
- Page improvement, https://exoticfreshfruitsllc.com/wholesale. Main keyword: "wholesale exotic fruit supplier"; secondary: importer of exotic produce, imported fruits wholesale, wholesale tropical fruit, exotic fruit supplier for restaurants / juice bars / grocers.
- Sheet rows: Search Demand row 124 ("importer of exotic produce / imported fruits", USA, 9 impressions, position 80, no page) and Competitor Watch row 79 (wholesale.foraged.com — "/wholesale is one generic form page"; add a case table and sections for restaurants, juice bars and grocers).
- Changes: title "Wholesale Exotic Fruit Supplier — Cases & Pallets, US & Canada" (62), new description (160), H1 "Wholesale exotic fruit supplier for restaurants, juice bars & grocers", lead mentions imported tropical fruit. New ~1,180-word buyer section under the quote form: "Imported exotic fruit, without importing it yourself", case table built from src/catalog.ts CASES (fruit, pack, origin, cases per pallet, client "from" price — no new prices; exotic fruit row "Quote on request"), exotic fruit by the case (links to 12 /fruit pages + /shop/frozen-fruit), sections for restaurants & caterers, juice bars & smoothie shops, grocery stores & markets, hotels/offices/resellers, 5-step "How a wholesale order works", closing CTA. Two new FAQ answers (no need to import yourself; ordering on a schedule) → also in FAQPage schema. Form, GA4 lead events and WhatsApp tracking untouched. We are described as a supplier/distributor of imported fruit, not as an importer of record.
- Code: styles.css `.tbl`/`.tbl-wrap` (scrolls sideways on phones), ?v=4. Sitemap: new PAGE_UPDATED map in src/index.ts gives /wholesale lastmod 2026-12-22 without bumping CONTENT_UPDATED for every static page.
- Checks: `npm run check` + `npm test` (4/4) pass; local crawl of all 181 sitemap URLs 200; /wholesale one H1, correct title/description/canonical, JSON-LD parses, all 42 internal links 200.
- Search Console: not pulled this run (sheet row data used).
- Competitor findings: "wholesale exotic fruit supplier" / "importer of exotic produce" results are directories and trade listings (Tridge, REKKI, ProduceMarketGuide, LocalHarvest) and trade press (FreshPlaza, Produce Business) — no page explains to a small restaurant, juice bar or grocer how to get imported exotic fruit by the case. wholesale.foraged.com could not be fetched this run.
- Ideas for next time: SD 123 (holiday "order by" note + gift links on the gift-box guide — time-sensitive, do next); SD 125 (home page "Shop fruit boxes / Wholesale quote" choice + 3-step strip); SD 9 / CW 29 (/shop/fruit-boxes as gift hub); per-fruit wholesale sections (e.g. "dragon fruit wholesale") only if Search Console shows demand.

## 2026-12-25 — Gift guide rebuilt for "exotic fruit gifts" (SEO articles run)
- Page improvement, https://exoticfreshfruitsllc.com/guides/exotic-fruit-gift-box-holiday-guide (slug unchanged; ~1,150 words + 5-question FAQ with FAQPage schema; updated 2026-12-25). Main keyword: "exotic fruit gifts"; secondary: exotic fruit gift box, exotic fruit gift basket, fruit gift for New Year / Lunar New Year / Valentine's, corporate fruit gifts.
- Sheet row: Search Demand row 123 ("exotic fruit gifts", USA, 5 impressions, position 32, rising). Christmas has passed, so the "order by" note is written as a date-neutral "Choosing a date?" note (order well before the day, write the date in order notes, our reply says when we can ship — no delivery-day promise).
- Changes: title "Exotic Fruit Gifts: How to Choose & Send a Fruit Gift Box" (57), new description (158). New "Exotic fruit gifts at a glance" block at the top linking /fruit/exotic-fruit-gift-basket, -large, /fruit/deluxe-exotic-collection, /shop/fruit-boxes, /fruit/corporate-fruit-gift-boxes, /fruit/holiday-exotic-fruit-gift-box. New "Which exotic fruit gift for which occasion?" (Christmas, New Year, Lunar New Year Feb 6 2027, Valentine's, thank-you/get-well, clients) and a numbered "How sending a fruit gift works" (address, "This is a gift" + 400-char message, total by email within one business day, manual payment, packed cold in Perrysburg). Links to dragon fruit, Lunar New Year and corporate-gift guides, /how-to-order, /canada. Christmas-only wording removed so the page works all year.
- Checks: `npm run check` + `npm test` (4/4) pass; local (wrangler dev) guide 200, one H1, correct title/description/canonical, Article + BreadcrumbList + FAQPage JSON-LD parse, all 41 internal links/assets 200, listed on /guides, sitemap lastmod 2026-12-25.
- Search Console: not pulled (sheet rows used).
- Competitor findings: "exotic fruit gifts delivered" is led by Goldbelly (Melissa's gift basket), tropicalfruitbox.com (gift boxes by occasion/recipient: birthday, Mother's Day, get-well, love), melissas.com (3/6/12-month exotic fruit subscriptions) and Costco/Hale Groves. Occasion-led gift navigation is their edge; none explains how to send a gift with manual payment and a quoted total.
- Other rows: SD 10 (frozen fruit) already covered by /shop/frozen-fruit; SD 11 (dragon fruit ripeness chart + "bad" H2) done Dec 9; SD 8 / CW 77 (subscription) need the client's OK on recurring orders.
- Ideas for next time: SD 9 / CW 29 (/shop/fruit-boxes as gift hub with occasions — next priority); CW 78 ("Sending as a gift" block on /fruit/exotic-fruit-gift-basket); SD 125 (home page "Shop fruit boxes / Wholesale quote" choice + 3-step strip); Valentine's exotic fruit gift article in mid-January.

## 2026-12-28 — Site check (deep) + SC-053 delivery-area pages
- Check: `npm run check` + `npm test` (4/4) pass. Local (wrangler dev) and live crawl of all 181 sitemap URLs + /cart, /thanks, /terms, /privacy: all 200, one H1, unique titles ≤ 65 chars (decoded), descriptions 110–160, canonicals correct, og tags present, JSON-LD parses (no Product without offers), all internal links/images 200, alt text present, no placeholders, no mixed content; noindex only on /cart, /thanks, /terms, /privacy. GA4 G-QW82KKTSB7 present (old G-TWK3D5W4EF absent); `__leadEvents` + `__waTrack` still in public/app.js. Live: home/robots/sitemap ~0.25 s, http/www → apex in one 301, TLS valid to 2027-01-22, HSTS/nosniff/X-Frame-Options present.
- SC-053 (82 of ~120 /exotic-fruit-delivery/ pages "Discovered – currently not indexed", one template). Each state/province page now replaces the identical 12-fruit season list with facts for the fruit that page itself names (season + origin from src/catalog.ts), a "Fruit boxes and wholesale for <area>" block (boxes named on the page or the standard starter boxes, wholesale case lines from CASES, $1,000 minimum), a US lower-48 + DC vs Canada service note (street addresses only / no AK, HI, P.O. boxes; Canadian import paperwork, SFC licence or customs broker) and 2–3 "Guides for <area> fruit buyers" picked from the fruit and topics on the page (guides already linked in the body are skipped). City pages: season/origin of the fruit they name, 2–3 matching guides, links to the other city pages in the same state/province and the nearby-areas block.
- Internal links: "Exotic fruit delivery near you" / "Where we deliver" / "Wholesale delivery areas" blocks on /, /shop and /wholesale link 14 states/provinces + 11 city pages. /fruit pages list "More guides about <fruit>" (guides that link that fruit). Guide pages' "More fruit guides" cards now show the guides sharing the most fruit links instead of the first three in the list.
- No new facts, prices, shipping fees or delivery times; no city pages noindexed (all have their own body text). Sitemap lastmod 2026-12-28 only for pages that changed (all region/city pages, /, /shop, /wholesale, /fruit pages that gained guide links, guides whose related cards changed).

## 2026-12-30 — Google Merchant Center readiness
- New `/merchant-feed.xml` (21 priced items; 8 held back with `photoPending` because the photo doesn't show that exact item; 16 price-on-request items excluded). Shipping not included: rates are not published.
- New `/returns` page (same rules as the terms), linked from footer, product pages, checkout, terms, FAQ and delivery; `/refund-policy`, `/return-policy` etc. redirect to it. Return policy markup now points to it, also at store level.
- robots.txt: Storebot-Google may read /cart (it checks checkout); other crawlers unchanged.
- Product pages: visible availability, "USD" next to the price, refund line. Brand markup only on our own boxes, not loose fruit.
- Removed sales claims with no order data behind them ("Best sellers this week", "Best seller", "Popular", "most popular box").
- Checkout: button is "Place order", refund policy linked, gift message field now stays hidden until "This is a gift" is ticked.
- Checks: `npm run check`, `npm test` 5/5, every sitemap URL 200 locally, test order completed in a browser locally.

## 2026-12-30 — Free US shipping (client decision)
- Shop orders to the lower 48 + DC ship free. Every page, the cart, order emails and the product feed now say so; US checkout shows a real total. Canada is still quoted by email, wholesale freight is still quoted.

## 2026-12-30 — Search Demand and Competitor Watch rows (project thread)
- Sheet rows: Search Demand 8, 9, 125, 213–217; Competitor Watch 29, 78, 124–126. Competitor Watch 77 (subscription box) waits for Beltus: no recurring orders are offered, so none were advertised.
- /guides/exotic-fruits-list-names-and-how-to-eat-them: buy block near the top, 13 photos + 8 of our illustrations, grown from 14 to 32 fruits (22 sold, 10 "worth knowing" marked as not sold), 4 FAQs, title "Exotic Fruits List: 32 Names, Pictures & How to Eat Them".
- /shop/exotic-fruit: title and H1 now say "tropical fruits"; tropical fruits by taste with links; 3 FAQs; bulk link to /wholesale.
- /shop/fruit-boxes: title "Exotic Fruit Boxes & Tropical Fruit Baskets — Delivered", contents of each box from the catalog, gifts by occasion, 4 FAQs (one says plainly there is no subscription). The three discovery boxes have "Exotic Fruit Box, <size>" titles.
- Gift baskets + deluxe collection: "Sending it as a gift" steps. All priced boxes link 10 city pages.
- Home: first buttons are "Shop fruit boxes" and "Wholesale quote"; the 3-step ordering strip moved up to directly under the hero.
- /wholesale: "Bulk tropical fruit: origin and season" table (from PRODUCTS), season column in the case table, bulk FAQ. No case sizes invented for exotic fruit. Linked from /shop, /shop/exotic-fruit and /shop/frozen-fruit.
- Austin: title "Fresh & Exotic Fruit Delivery in Austin, TX", fresh fruit section, 2 FAQs, link from Texas. All 35 city pages got their own gift idea (src/locations/gifts.ts). Delivery guide links 18 cities.
- Mangosteen guide and product: "mangustine" added to the spellings line.
- Code: mini-markdown pictures (`![alt](/img/x.webp)` alone on a line); `Cat.h1`, `Cat.faq`, `City.title`, `City.faq`. styles.css ?v=7.

## 2027-01-01 — Snippet rewrite: /fruit/lychee (low CTR)
- Search Console (Dec 2026): /fruit/lychee 733 impressions, 0 clicks, avg position 12; queries "where to buy imported lychee", "where to buy magnificent lychee", "lychee fruit".
- Title "Lychee — Buy Online, Delivered Fresh | Exotic Fresh Fruits" → "Buy Fresh Lychee Fruit Online — Imported, US & Canada" (seoTitle). Description → "Where to buy fresh lychee: order imported or US-grown lychee fruit online in 1 lb packs, packed cold in Ohio for the lower 48, DC and Canada." (141 chars, seoDesc). H1, URL, price, origin text unchanged; no shipping fee, delivery time or health claim.
- Checks: `npm run check`, `npm test` 5/5; local page 200, one H1, canonical OK. IndexNow ping after deploy.

## 2027-01-01 — New guide: where to buy soursop (SEO articles run)
- Added /guides/where-to-buy-soursop-guanabana ("Where to Buy Soursop (Guanábana) in the US & Canada", ~1,190 words + 5-question FAQ with FAQPage schema). Main keyword: "where to buy soursop"; secondary: can you buy soursop in the US, guanabana fruit buy, buy soursop online, soursop for sale, graviola / guyabano fruit where to buy.
- Source: Search Console (no sheet rows waiting for this site). Dec 2–29: /fruit/soursop 83 impressions, positions 36–65, all buy-intent queries ("can you buy soursop in the us" 10 impr pos 65, "guanabana fruit buy" 8 pos 45, "soursop for sale", "buy soursop online", "where can i get graviola fruit"); no guide answered buy intent (how-to-eat-soursop covers eating). Prior 28 days: no data (property new).
- Content: buy block (/fruit/soursop, /fruit/frozen-soursop-pulp, /shop/fruit-boxes), names to search (guanábana, graviola, guyabano, corossol, mãng cầu xiêm; not sweetsop/cherimoya), where it's sold in the US and Canada (Latin/Caribbean/Asian grocers, a few regional chains, freezer aisle, online), fresh vs frozen pulp, choosing a good fruit, season, questions to ask an online seller (24 h damaged-fruit rule, /returns), business buyers → /wholesale. A one-line note that the guide covers the fruit as food only (soursop leaf/supplement health marketing is common — no health claims made). No prices, no shipping fee for Canada, no delivery times.
- Internal links (all 200 locally): /fruit/soursop, /fruit/frozen-soursop-pulp, /shop/fruit-boxes, /how-to-order, /fruit/cherimoya, /canada, /guides/how-to-eat-soursop, /guides/exotic-fruit-season-calendar, /returns, /guides/how-to-store-and-ripen-tropical-fruit, /wholesale, /guides/wholesale-fruit-for-juice-bars-and-smoothie-shops, /shop/exotic-fruit. The how-to-eat-soursop guide's "Where to buy soursop" section now links the new guide.
- Search Console highlights: 2,330 query/page rows; most impressions are /fruit/lychee (640), mangosteen guide (599), dragon fruit guide (319), exotic fruits list (291). Much of the product-page volume is junk "where to buy <random adjective> <fruit>" queries (bot-like), not real demand. Real clusters still weak: "exotic fruits" (143 impr, pos 22, /shop/exotic-fruit), "rambutan vs lychee" family (pos 55–70), "fruit shipping / ship fruit / shipping fresh fruit" (~40 impr, pos 50–85).
- Competitor findings: "where to buy soursop" is led by H-E-B / Central Market product pages, Weee! (guyabano), Etsy listings and media explainers (Food Republic, AOL) plus "is soursop illegal" myth articles. Product pages give no buying advice; explainers don't sell the fruit. Nobody lists all the names to search under or compares fresh vs frozen pulp for buyers.
- Ideas for next time: strengthen /guides/rambutan-vs-lychee-vs-longan for "rambutan vs lychee" (pos ~60; add comparison table + "fruit like lychee" section); "where to buy jackfruit / dragon fruit" buy-intent guides using the same pattern; Valentine's exotic fruit gift article mid-January.
