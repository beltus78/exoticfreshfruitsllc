# Exotic Fresh Fruits — exoticfreshfruitsllc.com

Exotic and fresh fruit for homes (shop with cart) and businesses (wholesale quote form) in the US and Canada, for Exotic Fresh Fruits LLC, Perrysburg, Ohio.

**Stack:** Cloudflare Worker (TypeScript, server-rendered HTML) · D1 `exoticfreshfruitsllc` (orders, wholesale requests, contact messages; tables auto-created) · Cloudflare Email Sending (`EMAIL` binding) for order emails · static files in `public/`. Deploys from GitHub `main` with Cloudflare Workers Builds.

## How an order works
1. Customer adds fruit to the cart and places the order (address, preferred payment method). No payment on the site.
2. The order is saved in D1 and two emails go out: to `sales@` (with "send the total" reminder) and to the customer (confirmation).
3. The client replies by email with shipping + final total + payment details. Fruit ships after payment.

Wholesale: customer picks cases (estimate at "from" prices, minimum $1,000) → quote request saved + emailed → client replies with a quote.

## Before / after launch — fill in
| What | Where |
|---|---|
| Phone / WhatsApp (placeholders stay hidden until filled) | `src/site.ts` → `SITE` |
| Retail prices (launch prices are starting prices) | `src/catalog.ts` → `PRODUCTS` |
| Wholesale case prices | `src/catalog.ts` → `CASES` |
| Reply time / hold time promises | `src/site.ts` → `PROMISES` |

## Cloudflare setup (done Dec 4, 2026)
- Zone exoticfreshfruitsllc.com on Cloudflare (nameservers betty/rayden.ns.cloudflare.com, set at name.com).
- Worker `exoticfreshfruitsllc` builds from `beltus78/exoticfreshfruitsllc` `main` (deploy command `npx wrangler deploy`); custom domains exoticfreshfruitsllc.com + www.
- D1 `exoticfreshfruitsllc` (id 84a35cde-5e88-4432-b25d-58876ab61649).
- All site emails go to sales@exoticfreshfruitsllc.com only. The sales@ mailbox is being created; until it exists, orders, quotes and messages are still saved in D1 (see below). When it exists, point the domain's MX records to its mail provider. Email Sending onboarded: the site sends from orders@.
- Search Console verified (DNS TXT — keep it), sitemap submitted.

## See orders
Cloudflare dashboard → Storage & databases → D1 → `exoticfreshfruitsllc` → Console:
```
SELECT order_number, full_name, email, country, region, payment, subtotal_usd, created_at FROM orders ORDER BY created_at DESC;
SELECT request_number, company, email, country, city, estimate_usd, exotic, created_at FROM wholesale_requests ORDER BY created_at DESC;
SELECT name, email, topic, message, created_at FROM contact_messages ORDER BY created_at DESC;
```

## Local
`npm install && npx wrangler dev --port 8787 --ip 127.0.0.1` · type check: `npm run check`
