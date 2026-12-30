import { CATS, hasPrice, img, type Product } from "./catalog";
import { PAY, PAY_LABEL, SITE, addressLine, money, shown, type Cur } from "./site";

export const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type Page = {
  path: string; title: string; description: string; body: string; cur: Cur;
  image?: string; jsonLd?: object[]; noindex?: boolean; scriptData?: Record<string, unknown>; ogType?: string; rawTitle?: boolean;
  /** Sticky mobile call-to-action bar: inner HTML, or false to hide it (default: Shop fruit + Wholesale quote). */
  mobileCta?: string | false;
};
export type Verify = { google?: string; bing?: string };
let VERIFY: Verify = {};
export const setVerify = (v: Verify) => { VERIFY = v; };

// Logo: a sliced tropical fruit (half dragon fruit / passion fruit) mark + wordmark.
export const MARK = `<svg class="mk" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#EF476F"/><circle cx="24" cy="24" r="18.5" fill="#FFF7EA"/><g fill="#12372A"><circle cx="17" cy="19" r="1.5"/><circle cx="24" cy="14.5" r="1.5"/><circle cx="31" cy="19" r="1.5"/><circle cx="20" cy="26" r="1.5"/><circle cx="28" cy="26" r="1.5"/><circle cx="24" cy="32.5" r="1.5"/><circle cx="16" cy="30" r="1.2"/><circle cx="32" cy="30" r="1.2"/><circle cx="24" cy="22" r="1.2"/></g><path d="M24 1c3 3 4 7 2 11-4-1-6-5-2-11Z" fill="#8AC926"/></svg>`;
export const LOGO = `<span class="logo">${MARK}<span class="logo-t"><b>Exotic Fresh</b><i>Fruits</i></span></span>`;

/** Product card used in every listing. */
export function card(p: Product, cur: Cur, eager = false) {
  // Price on request: no price, no Add button — the card links to the product page's quote form instead.
  const foot = hasPrice(p)
    ? `<p class="card-p"><b>${money(p.price)}</b>${cur === "CAD" ? `<small>${money(p.price, "CAD")}</small>` : ""}</p><button class="add" type="button" data-add="${p.slug}" aria-label="Add ${esc(p.name)} to cart">Add</button>`
    : `<p class="card-p card-por"><b>Price on request</b></p><a class="add" href="/fruit/${p.slug}#quote" aria-label="Ask for a price: ${esc(p.name)}">Ask</a>`;
  return `<article class="card" data-p data-cat="${p.cat}" data-price="${hasPrice(p) ? p.price : ""}" data-q="${esc(`${p.name} ${p.origin}`.toLowerCase())}">
<a class="card-img" href="/fruit/${p.slug}" tabindex="-1" aria-hidden="true"><img src="${img(p.img)}" alt="" width="400" height="300"${eager ? "" : ' loading="lazy"'} decoding="async">${p.badge ? `<span class="chip">${esc(p.badge)}</span>` : ""}</a>
<div class="card-b"><h3 class="card-h"><a href="/fruit/${p.slug}">${esc(p.name)}</a></h3>
<p class="card-m">${esc(p.pack)}</p><p class="card-d">${esc(p.blurb)}</p>
<div class="card-f">${foot}</div></div></article>`;
}

export const crumbs = (items: [string, string][]) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([href, name], i) => (i === items.length - 1 ? ` <span>/</span> <span aria-current="page">${esc(name)}</span>` : ` <span>/</span> <a href="${href}">${esc(name)}</a>`)).join("")}</nav>`;
export const crumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [["/", "Home"], ...items].map(([href, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + href })),
});

const fitTitle = (s: string) => (s.length <= 65 ? s : s.slice(0, 66).replace(/\s+\S*$/, "").replace(/[\s—–|,:-]+$/, ""));
const TAG = "Exotic and fresh fruit packed cold in Ohio and delivered across the US and Canada.";

/** Matches /returns: perishable fruit in good condition can't be returned (damaged or missing fruit is replaced or refunded). */
export const RETURN_LD = { "@type": "MerchantReturnPolicy", applicableCountry: ["US", "CA"], returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted", merchantReturnLink: `${SITE.url}/returns` };

export const storeLd = () => {
  const phone = shown(SITE.phone);
  return {
    "@context": "https://schema.org", "@type": "GroceryStore", "@id": `${SITE.url}/#store`, name: SITE.name, legalName: SITE.company, url: SITE.url,
    logo: `${SITE.url}/favicon.svg`, image: `${SITE.url}/og-default.jpg`, email: SITE.email, ...(phone ? { telephone: phone } : {}),
    address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.postal, addressCountry: "US" },
    areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Canada" }],
    hasMerchantReturnPolicy: RETURN_LD,
    currenciesAccepted: "USD", paymentAccepted: PAY.map((m) => PAY_LABEL[m]).join(", "), priceRange: "$$",
  };
};

export function layout(pg: Page) {
  const url = SITE.url + pg.path;
  const title = fitTitle(pg.rawTitle || pg.title.includes(SITE.name) || pg.title.length + SITE.name.length + 3 > 65 ? pg.title : `${pg.title} | ${SITE.name}`);
  let d = pg.description;
  if (d.length < 110) d = `${d.replace(/\s*$/, "")}${/[.!?]$/.test(d) ? "" : "."} ${TAG}`;
  if (d.length > 160) d = d.slice(0, 159).replace(/\s+\S*$/, "") + "…";
  const image = pg.image ?? `${SITE.url}/og-default.jpg`;
  const nav: [string, string][] = [["/shop", "Shop all"], ["/shop/exotic-fruit", "Exotic fruit"], ["/shop/fruit-boxes", "Boxes & gifts"], ["/wholesale", "Wholesale"], ["/shipping", "Delivery"], ["/guides", "Fruit guides"]];
  const other = pg.cur === "USD" ? "CAD" : "USD";
  const phone = shown(SITE.phone), wa = shown(SITE.whatsapp);
  const noCta = ["/cart", "/thanks", "/contact", "/returns", "/terms", "/privacy"].includes(pg.path);
  const mcta = noCta || pg.mobileCta === false ? "" : pg.mobileCta ?? `<a class="btn btn-mango" href="/shop">Shop fruit</a><a class="btn btn-line" href="/wholesale">Wholesale quote</a>`;
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script async src="https://www.googletagmanager.com/gtag/js?id=G-QW82KKTSB7"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-QW82KKTSB7');</script>
<title>${esc(title)}</title><meta name="description" content="${esc(d)}">
${pg.noindex ? `<meta name="robots" content="noindex,follow">` : `<link rel="canonical" href="${url}">`}
<meta property="og:site_name" content="${SITE.name}"><meta property="og:type" content="${pg.ogType ?? "website"}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(image)}"><meta property="og:locale" content="en_US"><meta name="twitter:card" content="summary_large_image">
${VERIFY.google ? `<meta name="google-site-verification" content="${esc(VERIFY.google)}">` : ""}${VERIFY.bing ? `<meta name="msvalidate.01" content="${esc(VERIFY.bing)}">` : ""}
<meta name="theme-color" content="#12372A"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/fraunces-900.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/outfit-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css?v=7">
${[storeLd(), ...(pg.jsonLd ?? [])].map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("")}
</head><body${mcta ? ' class="has-mcta"' : ""}>
<a class="skip" href="#main">Skip to content</a>
<div class="util"><div class="wrap util-in"><span>Free shipping in the lower 48 states &amp; DC · Delivery to Canada · Wholesale from $1,000</span>
<a class="cur" href="?cur=${other}" rel="nofollow" title="Show prices in ${other}"><b>${pg.cur}</b><span> / ${other}</span></a></div></div>
<header class="hd"><div class="wrap hd-in">
<a href="/" class="hd-logo" aria-label="${SITE.name} — home">${LOGO}</a>
<nav class="hd-nav" aria-label="Main">${nav.map(([p, n]) => `<a href="${p}"${pg.path === p ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
<a class="hd-cart" href="/cart" aria-label="Cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.2 11h10.4l2-8H6.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="9.5" cy="19.5" r="1.4" fill="currentColor"/><circle cx="16.5" cy="19.5" r="1.4" fill="currentColor"/></svg><b data-cartcount></b></a>
<button class="burger" type="button" aria-label="Menu" aria-expanded="false" data-burger><i></i><i></i></button>
</div></header>
<main id="main">${pg.body}</main>
${mcta ? `<nav class="mcta" aria-label="Quick actions">${mcta}</nav>` : ""}
<footer class="ft"><div class="wrap">
<div class="ft-top"><p class="ft-big">From the tropics to your table.<br><em>Packed cold. Shipped fast.</em></p><a class="btn btn-mango" href="/shop">Shop fresh fruit</a></div>
<div class="ft-grid">
<div>${LOGO}<p class="small">${esc(SITE.company)}<br>${esc(SITE.street)}<br>${esc(`${SITE.city}, ${SITE.region} ${SITE.postal}`)}<br><a href="mailto:${SITE.email}">${SITE.email}</a>${phone ? `<br><a href="tel:${phone.replace(/[^\d+]/g, "")}">${esc(phone)}</a>` : ""}${wa ? `<br><a href="https://wa.me/${wa.replace(/\D/g, "")}">WhatsApp ${esc(wa)}</a>` : ""}<br>${esc(SITE.hours)}</p></div>
<div><h4>Shop</h4><a href="/shop">All fruit</a>${CATS.map((c) => `<a href="/shop/${c.slug}">${esc(c.name)}</a>`).join("")}<a href="/wholesale">Wholesale &amp; trade</a></div>
<div><h4>Help</h4><a href="/how-to-order">How to order &amp; pay</a><a href="/shipping">Delivery US &amp; Canada</a><a href="/returns">Refunds &amp; returns</a><a href="/canada">Ordering from Canada</a><a href="/exotic-fruit-delivery">Delivery areas</a><a href="/faq">FAQ</a><a href="/guides">Fruit guides</a></div>
<div><h4>Company</h4><a href="/about">About us</a><a href="/contact">Contact</a><a href="/terms">Terms of sale</a><a href="/privacy">Privacy</a></div>
</div>
<p class="small ft-pay">We accept: ${PAY.map((m) => PAY_LABEL[m]).join(" · ")}. Payment details are sent by email after you order.</p>
<p class="small ft-copy">© ${new Date().getUTCFullYear()} ${esc(SITE.company)} · ${esc(addressLine())}. All rights reserved.</p></div></footer>
${wa ? `<a class="wa" href="https://wa.me/${wa.replace(/\D/g, "")}" aria-label="Chat on WhatsApp">WA</a>` : ""}
<script>window.__CUR=${JSON.stringify(pg.cur)};${pg.scriptData ? `window.__D=${JSON.stringify(pg.scriptData).replace(/</g, "\\u003c")};` : ""}</script>
<script src="/app.js?v=6" defer></script><script src="/motion.js?v=1" defer></script>
</body></html>`;
}
