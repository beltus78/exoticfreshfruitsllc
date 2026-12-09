import { BY_SLUG, CASES, CATS, CAT_BY, PRODUCTS, img, type Product } from "./catalog";
import { FAQ, PRIVACY, TERMS, md } from "./content";
import { GUIDES, GUIDE_BY } from "./guides";
import { card, crumbLd, crumbs, esc, type Page } from "./html";
import { CAD_RATE, CA_PROV, PAY, PAY_LABEL, PROMISES, SITE, US_STATES, addressLine, money, shown, type Cur } from "./site";

type P = Omit<Page, "cur">;
const MIN = `$${PROMISES.wholesaleMinUsd.toLocaleString("en-US")}`;
const faqLd = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") } })),
});
const faqHtml = (items: [string, string][]) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><div>${md(a)}</div></details>`).join("")}</div>`;
const listLd = (name: string, items: Product[]) => ({
  "@context": "https://schema.org", "@type": "ItemList", name,
  itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/fruit/${p.slug}`, name: p.name })),
});
const catalogData = () => Object.fromEntries(PRODUCTS.map((p) => [p.slug, { n: p.name, k: p.pack, p: p.price, i: img(p.img) }]));
const steps = `<ol class="steps" data-stagger>
<li><b>1</b><h3>Pick your fruit</h3><p>Add fruit, boxes or gift baskets to your cart and place your order — no payment yet.</p></li>
<li><b>2</b><h3>Get your total</h3><p>Within ${PROMISES.replyHours} we email your final total with shipping and the payment details.</p></li>
<li><b>3</b><h3>Pay &amp; we ship</h3><p>Pay by Zelle, Chime, Apple Pay, Cash App or bank transfer. Your box is packed cold and shipped.</p></li></ol>`;

// ---------------- home ----------------
export function home(cur: Cur): P {
  const best = ["mangosteen", "dragon-fruit", "rambutan", "passion-fruit", "lychee", "tropical-discovery-box-medium", "soursop", "ataulfo-mangoes"].map((s) => BY_SLUG.get(s)!);
  const chaps: [string, string, string][] = [
    ["Sweet from <em>the tropics.</em>", "Mangosteen, rambutan, lychee, dragon fruit, soursop and more — exotic fruit you rarely find in the store, and the everyday favorites done right.", `<a class="btn btn-mango" href="/shop/exotic-fruit">Shop exotic fruit</a><a class="link" href="/shop">See everything →</a>`],
    ["Packed cold <em>in Ohio.</em>", `Every order is hand-packed at our warehouse in ${PROMISES.shipsFrom} in insulated boxes with cold packs — so fruit arrives the way it left.`, `<a class="btn btn-mango" href="/shop/fruit-boxes">Discovery boxes</a><a class="link" href="/shipping">How delivery works →</a>`],
    ["To your door, <em>US &amp; Canada.</em>", `Home delivery across the lower 48 states and Canada, plus wholesale by the case or pallet for stores and restaurants from ${MIN}.`, `<a class="btn btn-mango" href="/shop">Start shopping</a><a class="link" href="/wholesale">Wholesale prices →</a>`],
  ];
  const flies: [number, string, string, string][] = [[0, "mangosteen", "Mangosteen", "left:2%;top:8%;width:30%"], [0, "rambutan", "Rambutan", "right:0;bottom:6%;width:32%"], [1, "dragon-fruit", "Dragon fruit", "left:0;bottom:4%;width:31%"], [1, "passion-fruit", "Passion fruit", "right:4%;top:6%;width:29%"], [2, "lychee", "Lychee", "left:4%;top:10%;width:29%"], [2, "papaya", "Papaya", "right:2%;bottom:8%;width:31%"]];
  return {
    path: "/", rawTitle: true,
    title: "Exotic Fresh Fruits — Exotic Fruit Delivery US & Canada",
    description: "Buy exotic and fresh fruit online: mangosteen, rambutan, dragon fruit, lychee and fruit gift boxes, packed cold in Ohio and delivered across the US and Canada.",
    jsonLd: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }, listLd("Best sellers", best)],
    scriptData: { catalog: catalogData() },
    body: `
<section class="story" data-story style="--n:3"><div class="story-stage"><div class="story-bg" aria-hidden="true"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span></div>
<div class="wrap story-in">
<ol class="story-dots" aria-hidden="true"><li data-dot>01</li><li data-dot>02</li><li data-dot>03</li></ol>
<div class="story-text">${chaps.map(([h, p, links], i) => `<div class="chap" data-chap>${i === 0 ? `<p class="kicker">Exotic Fresh Fruits · Ohio</p><h1 class="h-hero">${h}</h1>` : `<p class="kicker">${["", "Step two", "Step three"][i]}</p><h2 class="h-hero">${h}</h2>`}<p class="lead">${p}</p><div class="links">${links}</div></div>`).join("")}</div>
<div class="story-visual" aria-hidden="true"><div class="hero-plate"><img src="/img/hero.webp" alt="" width="1080" height="810" fetchpriority="high"></div>
${flies.map(([i, im, name, pos]) => `<div class="fly-pos" style="${pos}"><a class="fly" data-fly="${i}" href="/fruit/${BY_SLUG.has(im) ? im : "mangosteen"}" tabindex="-1"><img src="/img/${im}.webp" alt="" width="400" height="300" loading="lazy"><i>${name}</i></a></div>`).join("")}
<span class="stamp">Packed<br>cold<br><b>OHIO</b></span></div>
</div><p class="story-hint">Scroll</p></div></section>

<div class="marquee" aria-hidden="true"><div class="marquee-in">${Array(2).fill(["Mangosteen", "Rambutan", "Lychee", "Dragon fruit", "Passion fruit", "Soursop", "Durian", "Jackfruit", "Longan", "Guava", "Papaya", "Star fruit"].map((n) => `<span>${n}</span>`).join("")).join("")}</div></div>

<section class="sec"><div class="wrap">
<div class="sec-h" data-reveal><p class="kicker">Shop by aisle</p><h2 class="h2" data-split>Three ways to fill your fruit bowl</h2></div>
<div class="tiles" data-stagger>${CATS.map((c) => `<a class="tile" href="/shop/${c.slug}"><img src="${img(c.img)}" alt="" width="400" height="300" loading="lazy"><span class="tile-b"><b>${esc(c.name)}</b><small>${esc(c.intro.split(" — ")[0]!.split(".")[0])}</small><i>Shop →</i></span></a>`).join("")}</div>
</div></section>

<section class="sec sec-cream"><div class="wrap">
<div class="sec-h row" data-reveal><div><p class="kicker">Favorites</p><h2 class="h2" data-split>Best sellers this week</h2></div><a class="link" href="/shop">All fruit →</a></div>
<div class="grid" data-stagger>${best.map((p, i) => card(p, cur, i < 2)).join("")}</div>
</div></section>

<section class="sec"><div class="wrap split">
<div data-reveal="left"><p class="kicker">How ordering works</p><h2 class="h2" data-split>Order now, pay when you see the total</h2>
<p class="lead">Fresh fruit shipping depends on where you live and how much you order, so we never guess. You place your order, we email the exact total, and you pay only when you're happy with it.</p>
<p><a class="btn btn-green" href="/how-to-order">How to order &amp; pay</a></p></div>
<div data-reveal="right">${steps}</div>
</div></section>

<section class="sec sec-green"><div class="wrap split">
<div data-reveal="left"><p class="kicker">For stores, restaurants &amp; resellers</p><h2 class="h2" data-split>Wholesale fruit by the case or pallet</h2>
<p class="lead">Bananas, berries, citrus, melons, apples, mangoes, kiwifruit and exotic fruit for grocery stores, juice bars, restaurants and caterers across the US and Canada. Minimum order ${MIN}.</p>
<p><a class="btn btn-mango" href="/wholesale">See case prices &amp; get a quote</a></p></div>
<div class="case-peek" data-reveal="right">${CASES.slice(0, 6).map((c) => `<div><img src="${img(c.img)}" alt="" width="80" height="60" loading="lazy"><span><b>${esc(c.name)}</b><small>${esc(c.pack)}</small></span><em>from ${money(c.from, "USD", false)}</em></div>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
<div class="sec-h row" data-reveal><div><p class="kicker">Fruit guides</p><h2 class="h2" data-split>New to exotic fruit? Start here</h2></div><a class="link" href="/guides">All guides →</a></div>
<div class="gcards" data-stagger>${GUIDES.slice(0, 3).map((g) => `<a class="gcard" href="/guides/${g.slug}"><img src="${img(g.img)}" alt="" width="400" height="300" loading="lazy"><b>${esc(g.title)}</b><small>${esc(g.description)}</small></a>`).join("")}</div>
</div></section>

<section class="sec sec-cream"><div class="wrap narrow"><div class="sec-h" data-reveal><p class="kicker">Questions</p><h2 class="h2">Good to know</h2></div>${faqHtml(FAQ.slice(0, 5))}<p><a class="link" href="/faq">All questions →</a></p></div></section>`,
  };
}

// ---------------- shop ----------------
const shopBody = (cur: Cur, items: Product[], active: string, h1: string, intro: string, more = "") => `
<section class="page-h"><div class="wrap">${crumbs(active ? [["/shop", "Shop"], [`/shop/${active}`, CAT_BY.get(active)!.name]] : [["/shop", "Shop"]])}
<h1 class="h1">${esc(h1)}</h1><p class="lead">${esc(intro)}</p>
<nav class="pills" aria-label="Categories"><a href="/shop"${active ? "" : ' aria-current="page"'}>All</a>${CATS.map((c) => `<a href="/shop/${c.slug}"${active === c.slug ? ' aria-current="page"' : ""}>${esc(c.short)}</a>`).join("")}<a href="/wholesale">Wholesale</a></nav></div></section>
<section class="sec tight"><div class="wrap">
<form class="filters" data-filters onsubmit="return false"><label><span class="sr">Search</span><input type="search" name="q" placeholder="Search fruit…"></label>
<label><span class="sr">Sort</span><select name="sort"><option value="">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label><output data-count-out></output></form>
<div class="grid" data-list>${items.map((p, i) => card(p, cur, i < 4)).join("")}</div><p data-empty hidden class="lead">No fruit matches that search.</p>
<p class="note">Prices in US dollars${cur === "CAD" ? ` (CAD shown at about ${CAD_RATE} for reference)` : ""}. Shipping is quoted by email after you order — <a href="/how-to-order">how it works</a>.</p>
</div></section>${more ? `<section class="sec tight"><div class="wrap narrow prose">${md(more)}</div></section>` : ""}`;

export function shop(cur: Cur): P {
  return {
    path: "/shop", title: "Shop Exotic & Fresh Fruit Online",
    description: "Shop exotic fruit, fresh everyday fruit and fruit gift boxes online. Packed cold in Ohio and delivered across the lower 48 states and Canada.",
    jsonLd: [listLd("All fruit", PRODUCTS), crumbLd([["/shop", "Shop"]])], scriptData: { catalog: catalogData() },
    body: shopBody(cur, PRODUCTS, "", "Shop all fruit", "Exotic and tropical fruit, everyday favorites and gift boxes — packed cold in Ohio, delivered across the US and Canada."),
  };
}
export function category(cur: Cur, slug: string): P | null {
  const c = CAT_BY.get(slug); if (!c) return null;
  const items = PRODUCTS.filter((p) => p.cat === slug);
  return {
    path: `/shop/${slug}`, title: c.title, rawTitle: true, description: c.intro,
    jsonLd: [listLd(c.name, items), crumbLd([["/shop", "Shop"], [`/shop/${slug}`, c.name]])], scriptData: { catalog: catalogData() },
    body: shopBody(cur, items, slug, c.name, c.intro, c.more),
  };
}

// ---------------- product ----------------
export function product(cur: Cur, slug: string): P | null {
  const p = BY_SLUG.get(slug); if (!p) return null;
  const c = CAT_BY.get(p.cat)!;
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 4);
  const pics = [p.img, ...(p.img2 ? [p.img2] : [])];
  return {
    path: `/fruit/${p.slug}`, title: `${p.name} — Buy Online, Delivered Fresh`,
    description: `${p.name} (${p.pack}) — ${p.blurb} Packed cold in Ohio and delivered across the US and Canada.`,
    image: SITE.url + img(p.img), ogType: "product", scriptData: { catalog: catalogData() },
    jsonLd: [{
      "@context": "https://schema.org", "@type": "Product", name: p.name, image: pics.map((x) => SITE.url + img(x)), description: `${p.blurb} ${p.taste}`, sku: p.slug, category: c.name,
      brand: { "@type": "Brand", name: SITE.name },
      offers: { "@type": "Offer", url: `${SITE.url}/fruit/${p.slug}`, priceCurrency: "USD", price: p.price.toFixed(2), availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition", seller: { "@id": `${SITE.url}/#store` } },
    }, crumbLd([["/shop", "Shop"], [`/shop/${c.slug}`, c.name], [`/fruit/${p.slug}`, p.name]])],
    body: `
<section class="page-h slim"><div class="wrap">${crumbs([["/shop", "Shop"], [`/shop/${c.slug}`, c.name], [`/fruit/${p.slug}`, p.name]])}</div></section>
<section class="sec tight"><div class="wrap pdp">
<div class="pdp-gal" data-reveal="zoom">${pics.map((x, i) => `<img src="${img(x)}" alt="${esc(p.name)}${i ? " — close-up" : ""}" width="800" height="600"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`).join("")}${p.badge ? `<span class="chip">${esc(p.badge)}</span>` : ""}</div>
<div class="pdp-info"><p class="kicker">${esc(c.name)}</p><h1 class="h1">${esc(p.name)}</h1><p class="lead">${esc(p.blurb)}</p>
<p class="pdp-price"><b>${money(p.price)}</b> <span>${esc(p.pack)}</span>${cur === "CAD" ? `<small>${money(p.price, "CAD")}</small>` : ""}</p>
<div class="pdp-buy"><label class="qty"><span class="sr">Quantity</span><button type="button" data-q="-1" aria-label="Less">−</button><input type="number" min="1" max="20" value="1" data-qty inputmode="numeric"><button type="button" data-q="1" aria-label="More">+</button></label>
<button class="btn btn-mango" type="button" data-add="${p.slug}" data-withqty>Add to cart</button></div>
<ul class="facts"><li><b>Origin</b>${esc(p.origin)}</li><li><b>Season</b>${esc(p.season)}</li><li><b>Ships from</b>${esc(PROMISES.shipsFrom)}, packed cold</li><li><b>Delivery</b>Lower 48 US states &amp; Canada · shipping quoted after you order</li></ul>
<div class="pdp-acc"><details open><summary>What it tastes like</summary><p>${esc(p.taste)}</p></details><details><summary>How to eat it</summary><p>${esc(p.eat)}</p></details><details><summary>Ripeness &amp; storage</summary><p>${esc(p.keep)}</p></details></div>
<p class="note">Buying for a store or restaurant? <a href="/wholesale">Get wholesale case prices</a>.</p></div>
</div></section>
${related.length ? `<section class="sec sec-cream"><div class="wrap"><div class="sec-h row"><h2 class="h2">You may also like</h2><a class="link" href="/shop/${c.slug}">All ${esc(c.short.toLowerCase())} →</a></div><div class="grid">${related.map((x) => card(x, cur)).join("")}</div></div></section>` : ""}`,
  };
}

// ---------------- cart / checkout ----------------
export function cart(): P {
  const opt = (list: string[]) => list.map((s) => `<option>${s}</option>`).join("");
  return {
    path: "/cart", title: "Your cart", description: "Your cart at Exotic Fresh Fruits.", noindex: true, scriptData: { catalog: catalogData(), us: US_STATES, ca: CA_PROV },
    body: `<section class="page-h slim"><div class="wrap"><h1 class="h1">Your cart</h1><p class="lead">Place your order now — we email your final total with shipping and payment details within ${PROMISES.replyHours}. Nothing is charged until you accept it.</p></div></section>
<section class="sec tight"><div class="wrap checkout">
<div class="cart" data-cart></div>
<form class="form" data-checkout hidden novalidate>
<h2 class="h3">Delivery details</h2>
<div class="f2"><label>Full name<input name="fullName" autocomplete="name" required maxlength="120"></label><label>Email<input name="email" type="email" autocomplete="email" required maxlength="200"></label></div>
<div class="f2"><label>Phone<input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label><label>Country<select name="country" data-country><option value="US">United States</option><option value="CA">Canada</option></select></label></div>
<label>Street address<input name="address" autocomplete="street-address" required maxlength="300" placeholder="No P.O. boxes"></label>
<div class="f3"><label>City<input name="city" autocomplete="address-level2" required maxlength="100"></label><label><span data-region-label>State</span><select name="region" data-region required>${opt(US_STATES)}</select></label><label><span data-postal-label>ZIP code</span><input name="postal" autocomplete="postal-code" required maxlength="12"></label></div>
<label>Preferred payment<select name="payment" required>${PAY.map((m) => `<option value="${m}">${PAY_LABEL[m]}</option>`).join("")}</select></label>
<label class="chk"><input type="checkbox" name="gift" data-gift> This is a gift</label>
<label data-giftmsg hidden>Gift message<textarea name="giftMessage" maxlength="400" rows="3"></textarea></label>
<label>Notes (delivery instructions, preferred delivery day…)<textarea name="notes" maxlength="2000" rows="3"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk"><input type="checkbox" name="agree" required> I agree to the <a href="/terms" target="_blank">terms of sale</a>.</label>
<p class="err" data-err role="alert" hidden></p>
<button class="btn btn-mango wide" type="submit">Place order — get my total</button>
<p class="note">Home delivery: lower 48 US states, DC and Canada. Not available to Alaska, Hawaii or P.O. boxes.</p>
</form></div></section>`,
  };
}
export function thanks(n: string, kind: string): P {
  const ws = kind === "wholesale";
  return {
    path: "/thanks", title: "Thank you", description: "Thank you for your order.", noindex: true,
    body: `<section class="page-h"><div class="wrap narrow center"><p class="kicker">${ws ? "Quote request received" : "Order received"}</p><h1 class="h1">Thank you!</h1>
${n ? `<p class="lead">Your ${ws ? "request" : "order"} number is <b>${esc(n)}</b>.</p>` : ""}
<p class="lead">${ws ? `We'll reply with prices, availability and a delivery date within ${PROMISES.replyHours}.` : `We'll email your final total — fruit plus shipping — and the payment details within ${PROMISES.replyHours}. Your fruit is packed and shipped once payment arrives.`}</p>
<p>A copy has been sent to your email. Didn't get it? Check your spam folder or write to <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<p><a class="btn btn-green" href="/shop">Back to the shop</a></p></div></section>`,
  };
}

// ---------------- wholesale ----------------
export function wholesale(): P {
  const faq: [string, string][] = [
    ["What is the minimum wholesale order?", `${MIN} per order. You can mix fruits to reach the minimum.`],
    ["Are the case prices final?", "No — produce prices move with the season, origin and grade. The prices shown are where each case starts. Your written quote confirms the exact price, pack, count and delivery date before you pay."],
    ["Do you deliver wholesale to Canada?", "Yes. We quote freight to your door anywhere in the US or Canada. For Canadian deliveries we include what's needed to import fresh produce in the quote — tell us if you hold your own import licence or use a customs broker."],
    ["Can I buy exotic fruit wholesale?", "Yes. Mangosteen, rambutan, lychee, dragon fruit, passion fruit, soursop, papaya, guava and more are available by the case, subject to season. List what you need in the quote form."],
    ["How do I pay?", "Bank transfer (ACH or wire), Zelle, Chime, Apple Pay or Cash App. Payment details come with your quote."],
  ];
  return {
    path: "/wholesale", title: "Wholesale Fruit by the Case & Pallet — US & Canada", rawTitle: true,
    description: `Wholesale bananas, berries, citrus, melons, apples, mangoes, kiwi and exotic fruit by the case or pallet. US & Canada delivery. Minimum order ${MIN}.`,
    jsonLd: [faqLd(faq), crumbLd([["/wholesale", "Wholesale"]])],
    scriptData: { cases: Object.fromEntries(CASES.map((c) => [c.slug, { n: c.name, f: c.from }])), min: PROMISES.wholesaleMinUsd },
    body: `
<section class="page-h ws-h"><div class="wrap split"><div>${crumbs([["/wholesale", "Wholesale"]])}
<h1 class="h1">Wholesale fruit by the case &amp; pallet</h1>
<p class="lead">For grocery stores, restaurants, juice bars, caterers, hotels and resellers in the US and Canada. Choose your cases below, send the request and get a written quote — prices, availability and delivery date — within ${PROMISES.replyHours}.</p>
<ul class="ticks"><li>Minimum order ${MIN} — mix any fruit</li><li>Full and mixed pallets</li><li>Refrigerated freight from ${esc(PROMISES.shipsFrom)}</li><li>Exotic fruit by the case on request</li></ul></div>
<img class="ws-img" src="/img/market.webp" alt="Crates of fresh tropical fruit" width="800" height="600" data-reveal="zoom"></div></section>

<section class="sec tight"><div class="wrap"><form class="form ws-form" data-wholesale novalidate>
<h2 class="h2">1. Choose your cases</h2>
<p class="note">Case prices start from the price shown and move with the season and grade — your quote confirms the exact price. Pallet amounts are estimates.</p>
<div class="cases">${CASES.map((c) => `<div class="case" data-case="${c.slug}"><img src="${img(c.img)}" alt="" width="160" height="120" loading="lazy"><div class="case-b"><h3>${esc(c.name)}</h3><p class="case-pack">${esc(c.pack)} · ${esc(c.origin)}</p><p class="case-range">${esc(c.range)}</p>${c.perPallet ? `<p class="case-pal">About ${c.perPallet} cases per pallet · ${esc(c.palletEst ?? "")}</p>` : ""}${c.note ? `<p class="case-pal">${esc(c.note)}</p>` : ""}</div>
<div class="case-q"><span class="case-from">from <b>${money(c.from, "USD", false)}</b>/case</span><label class="qty"><span class="sr">Cases of ${esc(c.name)}</span><button type="button" data-q="-1" aria-label="Fewer">−</button><input type="number" min="0" max="2000" value="0" name="qty_${c.slug}" inputmode="numeric"><button type="button" data-q="1" aria-label="More">+</button></label>${c.perPallet ? `<button type="button" class="pal" data-pallet="${c.perPallet}">+ 1 pallet</button>` : ""}</div></div>`).join("")}</div>
<label>Exotic fruit or other items (optional)<textarea name="exotic" rows="3" maxlength="1500" placeholder="e.g. 10 cases mangosteen, 5 cases dragon fruit, 4 cases passion fruit"></textarea></label>
<div class="ws-total" aria-live="polite"><span>Estimated order at "from" prices</span><b data-est>$0</b><small data-minmsg>Minimum order ${MIN}</small></div>

<h2 class="h2">2. Your business</h2>
<div class="f2"><label>Business name<input name="company" required maxlength="160"></label><label>Contact name<input name="name" required maxlength="120"></label></div>
<div class="f2"><label>Email<input name="email" type="email" required maxlength="200"></label><label>Phone<input name="phone" type="tel" required maxlength="40"></label></div>
<div class="f3"><label>Business type<select name="bizType"><option value="grocery">Grocery / supermarket</option><option value="restaurant">Restaurant / caterer</option><option value="juice">Juice bar / café</option><option value="hotel">Hotel / institution</option><option value="reseller">Reseller / distributor</option><option value="other">Other</option></select></label><label>Country<select name="country"><option value="US">United States</option><option value="CA">Canada</option></select></label><label>Delivery city &amp; state / province<input name="city" required maxlength="120" placeholder="e.g. Toledo, OH"></label></div>
<div class="f2"><label>Resale certificate / business number (optional)<input name="taxId" maxlength="60"></label><label>When do you need it?<input name="when" maxlength="80" placeholder="e.g. next week, every Monday"></label></div>
<label>Message (optional)<textarea name="message" rows="3" maxlength="2000"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="err" data-err role="alert" hidden></p>
<button class="btn btn-mango wide" type="submit">Request my wholesale quote</button>
</form></div></section>
<section class="sec sec-cream"><div class="wrap narrow"><h2 class="h2">Wholesale questions</h2>${faqHtml(faq)}<p class="note">Learn more: <a href="/guides/wholesale-produce-case-sizes-and-pallet-counts">wholesale case sizes &amp; pallet counts explained</a>.</p></div></section>`,
  };
}

// ---------------- info pages ----------------
const info = (path: string, title: string, description: string, h1: string, body: string, extra: Partial<P> = {}): P => ({
  path, title, description, jsonLd: [crumbLd([[path, h1]]), ...((extra.jsonLd as object[]) ?? [])], ...extra,
  body: `<section class="page-h"><div class="wrap narrow">${crumbs([[path, h1]])}<h1 class="h1">${esc(h1)}</h1></div></section><section class="sec tight"><div class="wrap narrow prose">${body}</div></section>`,
});

export const howToOrder = () => info("/how-to-order", "How to Order & Pay", "How ordering works at Exotic Fresh Fruits: place your order, get your total with shipping by email, then pay by Zelle, Chime, Apple Pay, Cash App or bank transfer.", "How to order & pay",
  `${steps}${md(`
## Why do you quote shipping after the order?
Cold shipping costs depend on the distance from ${PROMISES.shipsFrom}, the size of the box and the delivery speed your fruit needs. Instead of charging a flat fee that's too high for most people, we work out the real cost and send it to you. Nothing is charged before you agree.

## Payment methods
${PAY.map((m) => `- ${PAY_LABEL[m]}`).join("\n")}

Payment details are sent only by email from ${SITE.email}, together with your order number. Put the order number in the payment reference. We hold your order for ${PROMISES.holdHours} hours while payment arrives.

## Staying safe
We never ask for card numbers, passwords or one-time codes. If someone contacts you with different payment details, don't pay — email us first.

## Wholesale orders
Stores and restaurants use the [wholesale quote form](/wholesale). Minimum order ${MIN}.`)}`);

export const shipping = () => info("/shipping", "Fruit Delivery Across the US & Canada", "How Exotic Fresh Fruits delivers: packed cold in insulated boxes in Perrysburg, Ohio and shipped across the lower 48 states, DC and Canada.", "Delivery across the US & Canada",
  md(`
## Where we deliver
- **United States:** the lower 48 states and Washington DC.
- **Canada:** all provinces we can reach by courier; see [ordering from Canada](/canada).
- **Not available:** Alaska, Hawaii, P.O. boxes and freight forwarders.

## How your fruit travels
Orders are packed at our warehouse in ${PROMISES.shipsFrom} in insulated boxes with cold packs and ${PROMISES.shipping}. Delicate fruit such as berries, lychee and mangosteen is packed to arrive ready to eat; firmer fruit such as papaya, soursop and mangoes may arrive slightly underripe so it survives the trip and finishes ripening at home.

## What shipping costs
Shipping is quoted by email after you place your order, based on your address and the size of your order. You see the full total before you pay.

## When it arrives
After payment, we ship on the next available shipping day and email you the tracking number. Please bring your box inside and unpack it as soon as it arrives.

## Damaged fruit
Email ${SITE.email} within 24 hours of delivery with your order number and photos. We replace or refund the affected items.

## Wholesale freight
Wholesale orders ship by refrigerated freight to your loading dock or door anywhere in the US and Canada. See [wholesale](/wholesale).`));

export const canada = (cur: Cur) => info("/canada", "Exotic Fruit Delivery to Canada", "Order exotic and fresh fruit from Ohio to Canada: home delivery and wholesale, prices in USD with CAD shown for reference, shipping and import paperwork in your quote.", "Ordering from Canada",
  md(`
Exotic Fresh Fruits delivers to customers and businesses across Canada from our warehouse in ${PROMISES.shipsFrom}.

## Prices and currency
Prices are charged in US dollars. ${cur === "CAD" ? "You're seeing" : "Canadian visitors see"} an approximate Canadian-dollar price next to each item for reference (about CA$${CAD_RATE.toFixed(2)} per US$1). Switch currency with the USD / CAD button at the top of every page.

## Home delivery
Order as usual. Your emailed total includes shipping to your address and the paperwork needed to bring fresh fruit into Canada. Some fruit can be restricted for import at certain times; if anything in your order can't be shipped to Canada we'll tell you before you pay.

## Wholesale to Canada
Stores and restaurants can order by the case or pallet. Tell us in the [quote form](/wholesale) if you hold your own Safe Food for Canadians licence or use a customs broker, and we'll quote accordingly.

## Duties and taxes
Your quote explains any customs fees and taxes that apply to your order.

[Shop fruit](/shop) · [Delivery details](/shipping) · [FAQ](/faq)`));

export const faq = () => info("/faq", "FAQ — Ordering, Delivery & Payment", "Answers about exotic fruit delivery, shipping costs, payment, Canada orders, wholesale minimums and damaged fruit at Exotic Fresh Fruits.", "Frequently asked questions", faqHtml(FAQ), { jsonLd: [faqLd(FAQ)] });

export const about = () => info("/about", "About Exotic Fresh Fruits", "Exotic Fresh Fruits is an Ohio fruit company selling exotic and fresh fruit to homes and businesses across the US and Canada, packed cold in Perrysburg.", "About us",
  md(`
**${SITE.company}** is a fresh fruit company based in Perrysburg, Ohio, just outside Toledo. We sell exotic and tropical fruit — and the everyday fruit everyone needs — to homes, stores and restaurants across the United States and Canada.

## What we do
- **Home delivery:** exotic fruit, fresh fruit and gift boxes, packed cold and shipped to your door.
- **Wholesale:** bananas, berries, citrus, melons, apples, mangoes, kiwifruit and exotic fruit by the case or pallet for businesses.

## Where we are
${addressLine()}, USA. Email ${SITE.email}.

${SITE.company} is an Ohio limited liability company (charter no. 3870713).

[Shop fruit](/shop) · [Wholesale](/wholesale) · [Contact us](/contact)`));

export function contact(): P {
  const phone = shown(SITE.phone);
  return info("/contact", "Contact Exotic Fresh Fruits", "Contact Exotic Fresh Fruits in Perrysburg, Ohio about an order, delivery to the US or Canada, gift boxes or wholesale fruit prices.", "Contact us",
    `<div class="contact"><div>${md(`
**Email:** [${SITE.email}](mailto:${SITE.email})${phone ? `\n\n**Phone:** ${phone}` : ""}

**Address:** ${SITE.company}, ${addressLine()}

**Hours:** ${SITE.hours}

Wholesale buyers: the fastest way to get prices is the [wholesale quote form](/wholesale).`)}</div>
<form class="form" data-contact novalidate><div class="f2"><label>Name<input name="name" required maxlength="120"></label><label>Email<input name="email" type="email" required maxlength="200"></label></div>
<div class="f2"><label>Phone (optional)<input name="phone" type="tel" maxlength="40"></label><label>Topic<select name="topic"><option>An order</option><option>Delivery</option><option>Gift boxes</option><option>Wholesale</option><option>Other</option></select></label></div>
<label>Message<textarea name="message" rows="5" required maxlength="3000"></textarea></label><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="err" data-err role="alert" hidden></p><p class="ok" data-ok hidden>Thanks — your message is on its way. We reply within ${PROMISES.replyHours}.</p>
<button class="btn btn-mango" type="submit">Send message</button></form></div>`);
}

export const terms = (): P => ({ ...info("/terms", "Terms of Sale", "Terms of sale for orders from Exotic Fresh Fruits LLC: orders, prices, payment, delivery, damaged fruit and wholesale.", "Terms of sale", md(TERMS)), noindex: true });
export const privacy = (): P => ({ ...info("/privacy", "Privacy Policy", "How Exotic Fresh Fruits LLC collects, uses and protects the personal information you share when you order or contact us.", "Privacy policy", md(PRIVACY)), noindex: true });

// ---------------- guides ----------------
export function guides(): P {
  return {
    path: "/guides", title: "Exotic Fruit Guides — How to Choose, Eat & Store",
    description: "Guides to exotic fruit: how to tell when it's ripe, how to open it, how to store it — plus buying guides for wholesale fruit buyers.",
    jsonLd: [crumbLd([["/guides", "Fruit guides"]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/guides", "Fruit guides"]])}<h1 class="h1">Fruit guides</h1><p class="lead">How to choose, open and enjoy exotic fruit — and how to buy fruit wholesale.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="gcards">${[...GUIDES].sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published)).map((g) => `<a class="gcard" href="/guides/${g.slug}"><img src="${img(g.img)}" alt="" width="400" height="300" loading="lazy"><b>${esc(g.title)}</b><small>${esc(g.description)}</small></a>`).join("")}</div></div></section>`,
  };
}
export function guide(slug: string): P | null {
  const g = GUIDE_BY.get(slug); if (!g) return null;
  const more = GUIDES.filter((x) => x.slug !== slug).slice(0, 3);
  return {
    path: `/guides/${g.slug}`, title: g.title, rawTitle: true, description: g.description, ogType: "article", image: SITE.url + img(g.img),
    jsonLd: [{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, image: SITE.url + img(g.img), datePublished: g.published, dateModified: g.updated ?? g.published, author: { "@type": "Organization", name: SITE.name, url: SITE.url }, publisher: { "@id": `${SITE.url}/#store` }, mainEntityOfPage: `${SITE.url}/guides/${g.slug}` }, crumbLd([["/guides", "Fruit guides"], [`/guides/${g.slug}`, g.title]])],
    body: `<section class="page-h"><div class="wrap narrow">${crumbs([["/guides", "Fruit guides"], [`/guides/${g.slug}`, g.title]])}<h1 class="h1">${esc(g.title)}</h1><p class="note">Published ${g.published}${g.updated ? ` · Updated ${g.updated}` : ""} · ${SITE.name}</p></div></section>
<section class="sec tight"><div class="wrap narrow prose"><img class="g-hero" src="${img(g.img)}" alt="" width="800" height="600">${md(g.body)}</div></section>
<section class="sec sec-cream"><div class="wrap"><h2 class="h2">More fruit guides</h2><div class="gcards">${more.map((x) => `<a class="gcard" href="/guides/${x.slug}"><img src="${img(x.img)}" alt="" width="400" height="300" loading="lazy"><b>${esc(x.title)}</b><small>${esc(x.description)}</small></a>`).join("")}</div></div></section>`,
  };
}

export const notFound = (): P => ({
  path: "/404", title: "Page not found", noindex: true,
  description: "This page could not be found.",
  body: `<section class="page-h"><div class="wrap narrow center"><h1 class="h1">This fruit rolled away.</h1><p class="lead">We couldn't find that page.</p><p><a class="btn btn-mango" href="/shop">Shop fruit</a> <a class="btn btn-line" href="/">Home</a></p></div></section>`,
});
