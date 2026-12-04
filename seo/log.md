# SEO log — exoticfreshfruitsllc.com

Every SEO change goes here (newest first): date, what changed, why.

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
