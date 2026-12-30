import { CASE_BY, CATS, PRODUCTS, hasPrice, img, orderable } from "./catalog";
import { GUIDES } from "./guides";
import { CITIES, COUNTRIES, LOCATIONS_UPDATED, REGIONS } from "./locations";
import { esc, layout, setVerify, type Page } from "./html";
import * as P from "./pages";
import { CA_PROV, PAY, PAY_LABEL, PROMISES, SITE, US_STATES, addressLine, money, type Cur, type PayMethod } from "./site";

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  EMAIL?: SendEmail; // Cloudflare Email Sending binding (optional)
  RESEND_API_KEY?: string; // optional fallback
  SALES_EMAIL: string;
  EMAIL_FROM: string;
  GOOGLE_SITE_VERIFICATION?: string;
  BING_SITE_VERIFICATION?: string;
}
const YEAR = 31536000;
const SEC = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "strict-transport-security": "max-age=31536000",
};
const html = (pg: Page, status = 200) => new Response(layout(pg), { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, max-age=120", ...SEC } });
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...SEC } });
const cookieOf = (req: Request, k: string) => req.headers.get("cookie")?.match(new RegExp(`(?:^|;\\s*)${k}=([A-Za-z]{2,3})`))?.[1];

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    // One 301 from http:// and/or www. to the canonical https apex (local dev hosts are left alone).
    if (url.hostname.endsWith("exoticfreshfruitsllc.com") && (url.protocol === "http:" || url.hostname.startsWith("www."))) {
      return new Response(null, { status: 301, headers: { location: `https://exoticfreshfruitsllc.com${url.pathname}${url.search}` } });
    }
    const path = url.pathname;
    if (path.length > 1 && path.endsWith("/")) return Response.redirect(new URL(path.replace(/\/+$/, "") + url.search, url).toString(), 301);
    setVerify({ google: env.GOOGLE_SITE_VERIFICATION, bing: env.BING_SITE_VERIFICATION });

    if (req.method === "POST") {
      if (path === "/api/order") return order(req, env);
      if (path === "/api/wholesale") return wholesaleReq(req, env);
      if (path === "/api/contact") return contactMsg(req, env);
      return json({ ok: false }, 405);
    }
    if (path === "/robots.txt") return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /cart\nDisallow: /thanks\n\n# Google's store crawler checks prices and checkout for Merchant Center\nUser-agent: Storebot-Google\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\n`, { headers: { "content-type": "text/plain" } });
    if (path === "/sitemap.xml") return sitemap();
    if (path === "/merchant-feed.xml") return new Response(merchantFeed(), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
    if (RETURNS_ALIAS.has(path)) return Response.redirect(new URL("/returns", url).toString(), 301);
    if (/\.[a-z0-9]+$/i.test(path)) return env.ASSETS.fetch(req);

    const curQ = url.searchParams.get("cur");
    if (curQ === "USD" || curQ === "CAD") {
      url.searchParams.delete("cur");
      return new Response(null, { status: 302, headers: { location: url.pathname + url.search, "set-cookie": `cur=${curQ}; Path=/; Max-Age=${YEAR}; SameSite=Lax; Secure`, "cache-control": "no-store" } });
    }
    const cc = cookieOf(req, "cur");
    const country = (req as Request & { cf?: { country?: string } }).cf?.country;
    const cur: Cur = cc === "USD" || cc === "CAD" ? cc : country === "CA" ? "CAD" : "USD";
    const pg = route(cur, path, url);
    return pg ? html({ ...pg, cur }) : html({ ...P.notFound(), cur }, 404);
  },
};

function route(cur: Cur, path: string, url: URL) {
  switch (path) {
    case "/": return P.home(cur);
    case "/shop": return P.shop(cur);
    case "/wholesale": return P.wholesale();
    case "/cart": return P.cart();
    case "/thanks": return P.thanks((url.searchParams.get("n") ?? "").replace(/[^A-Z0-9-]/g, "").slice(0, 30), url.searchParams.get("k") ?? "");
    case "/how-to-order": return P.howToOrder();
    case "/shipping": return P.shipping();
    case "/canada": return P.canada(cur);
    case "/faq": return P.faq();
    case "/about": return P.about();
    case "/contact": return P.contact();
    case "/returns": return P.returns();
    case "/terms": return P.terms();
    case "/privacy": return P.privacy();
    case "/guides": return P.guides();
    case "/exotic-fruit-delivery": return P.deliveryHub();
  }
  let m;
  if ((m = path.match(/^\/shop\/([a-z0-9-]+)$/))) return P.category(cur, m[1]!);
  if ((m = path.match(/^\/fruit\/([a-z0-9-]+)$/))) return P.product(cur, m[1]!);
  if ((m = path.match(/^\/guides\/([a-z0-9-]+)$/))) return P.guide(m[1]!);
  if ((m = path.match(/^\/exotic-fruit-delivery\/([a-z0-9-]+)$/))) return P.countryHub(m[1]!) ?? P.region(m[1]!);
  if ((m = path.match(/^\/exotic-fruit-delivery\/([a-z0-9-]+)\/([a-z0-9-]+)$/))) return P.city(m[1]!, m[2]!);
  return null;
}

const RETURNS_ALIAS = new Set(["/refund-policy", "/return-policy", "/returns-policy", "/refunds", "/refund"]);

// ---------- Google Merchant Center product feed ----------
/** Priced products whose photo shows the item. Shipping: free to each lower-48 state + DC. US only (client decision). */
export const feedProducts = () => PRODUCTS.filter(hasPrice).filter((p) => !p.photoPending);
export function merchantFeed() {
  const shipping = US_STATES.map((s) => `<g:shipping><g:country>US</g:country><g:region>${s}</g:region><g:price>0.00 USD</g:price></g:shipping>`).join("");
  const items = feedProducts().map((p) => {
    const f: [string, string][] = [
      ["g:id", p.slug], ["g:title", `${p.name} — ${p.pack}`], ["g:description", `${p.blurb} ${p.taste} Pack size: ${p.pack}. Origin: ${p.origin}. Packed cold in ${PROMISES.shipsFrom}.`],
      ["g:link", `${SITE.url}/fruit/${p.slug}`], ["g:image_link", SITE.url + img(p.img)], ...(p.img2 ? [["g:additional_image_link", SITE.url + img(p.img2)] as [string, string]] : []),
      ["g:availability", "in_stock"], ["g:price", `${p.price.toFixed(2)} USD`], ["g:condition", "new"], ["g:identifier_exists", "no"],
      ["g:google_product_category", "5795"], // Fresh & Frozen Fruits
      ["g:product_type", CATS.find((c) => c.slug === p.cat)!.name], ["g:ships_from_country", "US"],
    ];
    return `<item>${f.map(([k, x]) => `<${k}>${esc(x)}</${k}>`).join("")}${shipping}</item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>${SITE.name}</title><link>${SITE.url}</link><description>Fresh and exotic fruit from ${SITE.company}</description>${items.join("")}</channel></rss>`;
}

// ---------- sitemap ----------
const CONTENT_UPDATED = "2026-12-30";
/** Pages changed after CONTENT_UPDATED (own lastmod). */
const PAGE_UPDATED: Record<string, string> = { "/": "2026-12-30", "/shop": "2026-12-30", "/wholesale": "2026-12-28" };
/** 2026-12-28: state/province/city pages got fruit facts, boxes/wholesale/service notes and guide links;
 *  product pages got "More guides"; guides got related (shared-fruit) guide cards. */
const LINKS_UPDATED = "2026-12-28";
const maxDate = (a: string, b: string) => (a > b ? a : b);
const guideChanged = (slug: string) => {
  const g = GUIDES.find((x) => x.slug === slug)!;
  const before = GUIDES.filter((x) => x.slug !== slug).slice(0, 3).map((x) => x.slug).join();
  return P.relatedGuides(g).map((x) => x.slug).join() !== before;
};
function sitemap() {
  const pages: [string, string][] = [
    ...["/", "/shop", "/wholesale", "/how-to-order", "/shipping", "/returns", "/canada", "/faq", "/about", "/contact"].map((p) => [p, PAGE_UPDATED[p] ?? CONTENT_UPDATED] as [string, string]),
    ...CATS.map((c) => [`/shop/${c.slug}`, CONTENT_UPDATED] as [string, string]),
    ...PRODUCTS.map((p) => [`/fruit/${p.slug}`, hasPrice(p) ? "2026-12-30" : P.productGuides(p.slug).length ? LINKS_UPDATED : "2026-12-15"] as [string, string]),
    ["/guides", GUIDES.map((g) => g.updated ?? g.published).sort().at(-1)!],
    ...GUIDES.map((g) => [`/guides/${g.slug}`, guideChanged(g.slug) ? maxDate(g.updated ?? g.published, LINKS_UPDATED) : g.updated ?? g.published] as [string, string]),
    ["/exotic-fruit-delivery", LOCATIONS_UPDATED],
    ...COUNTRIES.map((c) => [`/exotic-fruit-delivery/${c.slug}`, LOCATIONS_UPDATED] as [string, string]),
    ...REGIONS.map((r) => [`/exotic-fruit-delivery/${r.slug}`, r.country === "US" ? "2026-12-30" : maxDate(r.published, LINKS_UPDATED)] as [string, string]),
    ...CITIES.map((c) => [`/exotic-fruit-delivery/${c.region}/${c.slug}`, REGIONS.find((r) => r.slug === c.region)?.country === "US" ? "2026-12-30" : maxDate(c.published, LINKS_UPDATED)] as [string, string]),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([p, d]) => `<url><loc>${SITE.url}${p}</loc><lastmod>${d}</lastmod></url>`).join("")}</urlset>`,
    { headers: { "content-type": "application/xml", "cache-control": "public, max-age=3600" } });
}

// ---------- database (tables are created on first use; migrations/0001_init.sql has the same schema) ----------
let schemaReady = false;
async function ensureSchema(env: Env) {
  if (schemaReady) return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, order_number TEXT NOT NULL UNIQUE, full_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, country TEXT NOT NULL, region TEXT NOT NULL, address TEXT NOT NULL, city TEXT NOT NULL, postal TEXT NOT NULL, payment TEXT NOT NULL, gift_message TEXT, notes TEXT, items TEXT NOT NULL, subtotal_usd REAL NOT NULL, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS wholesale_requests (id TEXT PRIMARY KEY, request_number TEXT NOT NULL UNIQUE, company TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, country TEXT NOT NULL, city TEXT NOT NULL, biz_type TEXT NOT NULL, tax_id TEXT, timing TEXT, items TEXT NOT NULL, exotic TEXT, estimate_usd REAL NOT NULL, message TEXT, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS contact_messages (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, topic TEXT, message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`),
  ]);
  schemaReady = true;
}

// ---------- forms ----------
class UserError extends Error {}
function v() {
  const fail = (msg: string): never => { throw new UserError(msg); };
  const str = (x: unknown, max: number, required = true) => {
    const s = typeof x === "string" ? x.trim() : "";
    if (required && !s) fail("Please fill in all required fields.");
    if (s.length > max) fail("One of the fields is too long.");
    return s;
  };
  const email = (x: unknown) => { const s = str(x, 200).toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) fail("Please enter a valid email address."); return s; };
  return { fail, str, email };
}
const one = <T extends string>(x: unknown, list: readonly T[], dflt: T): T => (list.includes(x as T) ? (x as T) : dflt);
const ymd = () => new Date().toISOString().slice(2, 10).replace(/-/g, "");
const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0]!.toString(36).toUpperCase().padStart(6, "0").slice(0, 5);
const handle = (env: Env, fn: () => Promise<Response>) => ensureSchema(env).then(fn).catch((e) => {
  if (e instanceof UserError) return json({ ok: false, error: e.message }, 400);
  console.error(e);
  return json({ ok: false, error: `Something went wrong. Please try again or email ${SITE.email}.` }, 500);
});

async function order(req: Request, env: Env) {
  return handle(env, async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true, orderNumber: "EF-OK" });
    const c = v();
    const country = d["country"] === "CA" ? "CA" : "US";
    const o = {
      full_name: c.str(d["fullName"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40), country,
      region: c.str(d["region"], 3), address: c.str(d["address"], 300), city: c.str(d["city"], 100), postal: c.str(d["postal"], 12).toUpperCase(),
      payment: one(d["payment"], PAY, "zelle") as PayMethod, gift: c.str(d["giftMessage"], 400, false) || null, notes: c.str(d["notes"], 2000, false) || null,
    };
    if (!d["agree"]) c.fail("Please accept the terms of sale.");
    if (!(country === "CA" ? CA_PROV : US_STATES).includes(o.region)) c.fail("Please choose your state or province. We don't deliver to Alaska or Hawaii.");
    if (/\b(p\.?\s*o\.?\s*box|post office box)\b/i.test(o.address)) c.fail("We can't deliver to P.O. boxes. Please enter a street address.");
    const raw = (d["items"] && typeof d["items"] === "object" ? d["items"] : {}) as Record<string, unknown>;
    const items = Object.entries(raw).map(([slug, q]) => {
      const p = orderable(slug); const qty = Math.floor(Number(q)); // price-on-request items are never orderable
      if (!p || !(qty >= 1 && qty <= 50)) return null;
      return { slug: p.slug, name: p.name, pack: p.pack, qty, price_usd: p.price, line_usd: Math.round(p.price * qty * 100) / 100 };
    }).filter((x): x is NonNullable<typeof x> => !!x);
    if (!items.length || items.length > 40) c.fail("Your cart is empty.");
    const subtotal = Math.round(items.reduce((s, i) => s + i.line_usd, 0) * 100) / 100;

    const n = `EF-${ymd()}-${rnd()}`;
    await env.DB.prepare(`INSERT INTO orders (id, order_number, full_name, email, phone, country, region, address, city, postal, payment, gift_message, notes, items, subtotal_usd) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(crypto.randomUUID(), n, o.full_name, o.email, o.phone, o.country, o.region, o.address, o.city, o.postal, o.payment, o.gift, o.notes, JSON.stringify(items), subtotal).run();

    const ca = country === "CA"; // US shop orders ship free; Canada is quoted
    const table = `<table cellpadding="8" style="border-collapse:collapse;font-size:14px;width:100%">${items.map((i) => `<tr style="border-bottom:1px solid #EADFC8"><td>${i.qty} × ${esc(i.name)} <span style="color:#6B6B5E">(${esc(i.pack)})</span></td><td align="right">${money(i.line_usd)}</td></tr>`).join("")}
<tr><td>Shipping (packed cold)</td><td align="right">${ca ? "<i>quoted by email</i>" : "Free"}</td></tr><tr><td><b>${ca ? "Fruit subtotal" : "Total"} (USD)</b></td><td align="right"><b>${money(subtotal)}</b></td></tr></table>`;
    const where = `${o.address}, ${o.city}, ${o.region} ${o.postal}, ${country === "CA" ? "Canada" : "USA"}`;
    await Promise.all([
      sendEmail(env, env.SALES_EMAIL, `New order ${n} — ${money(subtotal)}${ca ? " + shipping" : " (free US shipping)"} — ${o.full_name} (${o.region}, ${country})`,
        mail(ca ? "New order — send the total with shipping" : "New order — send the payment details", fields([["Order", n], ["Name", o.full_name], ["Email", o.email], ["Phone", o.phone], ["Ship to", where], ["Preferred payment", PAY_LABEL[o.payment]], ["Gift message", o.gift], ["Notes", o.notes]]) + table +
          `<p style="margin-top:16px">Next step: reply to the customer with ${ca ? "the shipping cost, the final total and" : `the total (${money(subtotal)}, shipping is free) and`} the payment details for ${esc(PAY_LABEL[o.payment])}. Reference: ${n}.</p>`), o.email),
      sendEmail(env, o.email, `We received your order ${n} — ${SITE.name}`,
        mail("Thank you — we've received your order", `<p>Hello ${esc(o.full_name.split(" ")[0])},</p><p>Thank you for your order <b>${n}</b>. Here's what you ordered:</p>${table}
<p><b>What happens next:</b> within ${PROMISES.replyHours} ${ca ? `we'll email your final total including cold shipping to ${esc(where)}, with the payment details for ${esc(PAY_LABEL[o.payment])}. Nothing is charged before you accept the total.` : `we'll email the payment details for ${esc(PAY_LABEL[o.payment])}. Your total is ${money(subtotal)}, with free shipping to ${esc(where)}.`} Your fruit is packed and shipped once payment arrives.</p>
<p style="font-size:13px">Only pay to payment details sent from ${SITE.email}. We never ask for card numbers or one-time codes.</p><p>Questions? Just reply to this email.</p>`), env.SALES_EMAIL),
    ]);
    return json({ ok: true, orderNumber: n, country });
  });
}

async function wholesaleReq(req: Request, env: Env) {
  return handle(env, async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true, requestNumber: "WS-OK" });
    const c = v();
    const r = {
      company: c.str(d["company"], 160, false), name: c.str(d["name"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40, false),
      country: d["country"] === "CA" ? "CA" : "US", city: c.str(d["city"], 120, false),
      biz_type: one(d["bizType"], ["grocery", "restaurant", "juice", "hotel", "reseller", "other"] as const, "other"),
      tax_id: c.str(d["taxId"], 60, false) || null, timing: c.str(d["when"], 80, false) || null,
      exotic: c.str(d["exotic"], 1500, false) || null, message: c.str(d["message"], 2000, false) || null,
    };
    const raw = (d["items"] && typeof d["items"] === "object" ? d["items"] : {}) as Record<string, unknown>;
    const items = Object.entries(raw).map(([slug, q]) => {
      const k = CASE_BY.get(slug); const qty = Math.floor(Number(q));
      if (!k || !(qty >= 1 && qty <= 2000)) return null;
      return { slug: k.slug, name: k.name, pack: k.pack, cases: qty, from_usd: k.from, est_usd: k.from * qty };
    }).filter((x): x is NonNullable<typeof x> => !!x);
    if (!items.length && !r.exotic) c.fail("Please choose at least one case, or list the fruit you need.");
    const estimate = items.reduce((s, i) => s + i.est_usd, 0);
    if (!r.exotic && estimate < PROMISES.wholesaleMinUsd) c.fail(`The minimum wholesale order is $${PROMISES.wholesaleMinUsd.toLocaleString("en-US")}. Please add more cases.`);

    const n = `WS-${ymd()}-${rnd()}`;
    await env.DB.prepare(`INSERT INTO wholesale_requests (id, request_number, company, name, email, phone, country, city, biz_type, tax_id, timing, items, exotic, estimate_usd, message) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(crypto.randomUUID(), n, r.company, r.name, r.email, r.phone, r.country, r.city, r.biz_type, r.tax_id, r.timing, JSON.stringify(items), r.exotic, estimate, r.message).run();
    const table = items.length ? `<table cellpadding="8" style="border-collapse:collapse;font-size:14px;width:100%">${items.map((i) => `<tr style="border-bottom:1px solid #EADFC8"><td>${i.cases} × ${esc(i.name)} <span style="color:#6B6B5E">(${esc(i.pack)})</span></td><td align="right">from ${money(i.from_usd, "USD", false)}/case</td></tr>`).join("")}<tr><td><b>Estimate at "from" prices</b></td><td align="right"><b>${money(estimate, "USD", false)}</b></td></tr></table>` : "";
    await Promise.all([
      sendEmail(env, env.SALES_EMAIL, `Wholesale quote request ${n} — ${r.company || r.name} (${r.city || "city not given"}, ${r.country}) — est. ${money(estimate, "USD", false)}`,
        mail("New wholesale quote request", fields([["Request", n], ["Business", r.company], ["Contact", r.name], ["Email", r.email], ["Phone", r.phone], ["Country", r.country], ["Delivery to", r.city], ["Business type", r.biz_type], ["Resale cert / BN", r.tax_id], ["When", r.timing], ["Exotic / other items", r.exotic], ["Message", r.message]]) + table), r.email),
      sendEmail(env, r.email, `Your wholesale quote request ${n} — ${SITE.name}`,
        mail("We've received your quote request", `<p>Hello ${esc(r.name.split(" ")[0])},</p><p>Thank you for your wholesale request <b>${n}</b>${r.company ? ` for ${esc(r.company)}` : ""}.</p>${table}${r.exotic ? `<p><b>Also requested:</b> ${esc(r.exotic)}</p>` : ""}<p>We'll reply within ${PROMISES.replyHours} with confirmed prices, availability and a delivery date${r.city ? ` to ${esc(r.city)}` : ""}.</p><p>Questions? Just reply to this email.</p>`), env.SALES_EMAIL),
    ]);
    return json({ ok: true, requestNumber: n });
  });
}

async function contactMsg(req: Request, env: Env) {
  return handle(env, async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true });
    const c = v();
    const m = { name: c.str(d["name"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40, false) || null, topic: c.str(d["topic"], 60, false) || null, message: c.str(d["message"], 3000) };
    await env.DB.prepare("INSERT INTO contact_messages (id, name, email, phone, topic, message) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(), m.name, m.email, m.phone, m.topic, m.message).run();
    await sendEmail(env, env.SALES_EMAIL, `Website message: ${m.topic ?? "General"} — ${m.name}`, mail("New contact message", fields([["Name", m.name], ["Email", m.email], ["Phone", m.phone], ["Topic", m.topic], ["Message", m.message]])), m.email);
    return json({ ok: true });
  });
}

const fields = (rows: [string, unknown][]) => rows.filter(([, x]) => x != null && x !== "").map(([k, x]) => `<p style="margin:0 0 6px"><b>${esc(k)}:</b> ${esc(x)}</p>`).join("");
const mail = (title: string, body: string) => `<!doctype html><html lang="en"><body style="margin:0;background:#FFF7EA;font-family:Arial,Helvetica,sans-serif;color:#1D2A22">
<div style="max-width:620px;margin:0 auto;background:#fff"><div style="background:#12372A;padding:18px 24px"><p style="margin:0;font:700 21px Georgia,serif;color:#FFF7EA">Exotic Fresh <span style="color:#FFA62B;font-style:italic">Fruits</span></p></div>
<div style="padding:24px"><h1 style="font:700 23px Georgia,serif;margin:0 0 14px">${esc(title)}</h1>${body}<hr style="border:none;border-top:1px solid #EADFC8;margin:22px 0">
<p style="font-size:12px;color:#6B6B5E">${esc(SITE.company)} · ${esc(addressLine())} · ${SITE.email} · ${SITE.url}</p></div></div></body></html>`;

async function sendEmail(env: Env, to: string, subject: string, htmlBody: string, replyTo?: string) {
  const text = htmlBody.replace(/<(br|\/p|\/tr|\/h1|hr)[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{3,}/g, "\n\n").trim();
  const fm = env.EMAIL_FROM.match(/^(.*?)\s*<([^>]+)>$/);
  const from = fm ? { name: fm[1]!.trim(), email: fm[2]!.trim() } : env.EMAIL_FROM;
  if (env.EMAIL) {
    try { await env.EMAIL.send({ from, to, subject, html: htmlBody, text, ...(replyTo ? { replyTo } : {}) }); return true; }
    catch (e) { console.error(`Email Sending failed: ${(e as Error).message} — ${subject}`); if (!env.RESEND_API_KEY) return false; }
  }
  if (!env.RESEND_API_KEY) { console.warn(`Email not sent (no EMAIL binding or RESEND_API_KEY): ${subject}`); return false; }
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, html: htmlBody, text, ...(replyTo ? { reply_to: replyTo } : {}) }) });
    if (!r.ok) console.error(`Resend ${r.status}: ${await r.text()}`);
    return r.ok;
  } catch (e) { console.error(e); return false; }
}


