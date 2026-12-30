import { BY_SLUG, CASES, CATS, CAT_BY, PRODUCTS, hasPrice, img, imgAlt, isArt, type Product } from "./catalog";
import { FAQ, PRIVACY, RETURNS, TERMS, md } from "./content";
import { GUIDES, GUIDE_BY } from "./guides";
import { CITIES, CITY_BY, CITY_GIFTS, COUNTRIES, REGIONS, REGION_BY, slugify, type Region } from "./locations";
import { RETURN_LD, card, crumbLd, crumbs, esc, type Page } from "./html";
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
/** Cart catalog sent to the browser: priced items only, so a "Price on request" item can never be added to the cart. */
export const catalogData = () => Object.fromEntries(PRODUCTS.filter(hasPrice).map((p) => [p.slug, { n: p.name, k: p.pack, p: p.price, i: img(p.img) }]));
const steps = `<ol class="steps" data-stagger>
<li><b>1</b><h3>Pick your fruit</h3><p>Add fruit, boxes or gift baskets to your cart and place your order — no payment yet.</p></li>
<li><b>2</b><h3>Get payment details</h3><p>US shipping is free, so your checkout total is final. We email how to pay within ${PROMISES.replyHours}. For Canada, we email your total with shipping first.</p></li>
<li><b>3</b><h3>Pay &amp; we ship</h3><p>Pay by Zelle, Chime, Apple Pay, Cash App or bank transfer. Your box is packed cold and shipped.</p></li></ol>`;

// ---------------- home ----------------
export function home(cur: Cur): P {
  const best = ["mangosteen", "dragon-fruit", "rambutan", "passion-fruit", "lychee", "tropical-discovery-box-medium", "soursop", "ataulfo-mangoes"].map((s) => BY_SLUG.get(s)!);
  const chaps: [string, string, string][] = [
    ["Sweet from <em>the tropics.</em>", "Mangosteen, rambutan, lychee, dragon fruit, soursop and more — exotic fruit you rarely find in the store, and the everyday favorites done right.", `<a class="btn btn-mango" href="/shop/fruit-boxes">Shop fruit boxes</a><a class="btn btn-line" href="/wholesale">Wholesale quote</a><a class="link" href="/shop/exotic-fruit">All exotic fruit →</a>`],
    ["Packed cold <em>in Ohio.</em>", `Every order is hand-packed at our warehouse in ${PROMISES.shipsFrom} in insulated boxes with cold packs — so fruit arrives the way it left.`, `<a class="btn btn-mango" href="/shop/fruit-boxes">Discovery boxes</a><a class="link" href="/shipping">How delivery works →</a>`],
    ["To your door, <em>US &amp; Canada.</em>", `Home delivery across the lower 48 states and Canada, plus wholesale by the case or pallet for stores and restaurants from ${MIN}.`, `<a class="btn btn-mango" href="/shop">Start shopping</a><a class="link" href="/wholesale">Wholesale prices →</a>`],
  ];
  const flies: [number, string, string, string][] = [[0, "mangosteen", "Mangosteen", "left:2%;top:8%;width:30%"], [0, "rambutan", "Rambutan", "right:0;bottom:6%;width:32%"], [1, "dragon-fruit", "Dragon fruit", "left:0;bottom:4%;width:31%"], [1, "passion-fruit", "Passion fruit", "right:4%;top:6%;width:29%"], [2, "lychee", "Lychee", "left:4%;top:10%;width:29%"], [2, "papaya", "Papaya", "right:2%;bottom:8%;width:31%"]];
  return {
    path: "/", rawTitle: true,
    title: "Exotic Fresh Fruits — Exotic Fruit Delivery US & Canada",
    description: "Buy exotic and fresh fruit online: mangosteen, rambutan, dragon fruit, lychee and fruit gift boxes, packed cold in Ohio and delivered across the US and Canada.",
    jsonLd: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }, listLd("Featured fruit", best)],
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

<section class="sec sec-cream"><div class="wrap split">
<div data-reveal="left"><p class="kicker">How ordering works</p><h2 class="h2" data-split>Free US shipping, no surprises</h2>
<p class="lead">Shop orders ship free to the lower 48 states and Washington DC, so the total at checkout is what you pay. For Canada, we work out shipping for your address and email the total before you pay.</p>
<p><a class="btn btn-green" href="/how-to-order">How to order &amp; pay</a></p></div>
<div data-reveal="right">${steps}</div>
</div></section>

<section class="sec"><div class="wrap">
<div class="sec-h" data-reveal><p class="kicker">Shop by aisle</p><h2 class="h2" data-split>Three ways to fill your fruit bowl</h2></div>
<div class="tiles" data-stagger>${CATS.slice(0, 3).map((c) => `<a class="tile" href="/shop/${c.slug}"><img src="${img(c.img)}" alt="" width="400" height="300" loading="lazy"><span class="tile-b"><b>${esc(c.name)}</b><small>${esc(c.intro.split(" — ")[0]!.split(".")[0]!)}</small><i>Shop →</i></span></a>`).join("")}</div>
</div></section>

<section class="sec sec-cream"><div class="wrap">
<div class="sec-h row" data-reveal><div><p class="kicker">Favorites</p><h2 class="h2" data-split>Exotic fruit to try first</h2></div><a class="link" href="/shop">All fruit →</a></div>
<div class="grid" data-stagger>${best.map((p, i) => card(p, cur, i < 2)).join("")}</div>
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

<section class="sec tight"><div class="wrap narrow">${areasBlock("Exotic fruit delivery near you", "We deliver to the lower 48 US states, Washington DC and all of Canada. Local pages cover the fruit, weather and ordering tips for each area.")}</div></section>

<section class="sec sec-cream"><div class="wrap narrow"><div class="sec-h" data-reveal><p class="kicker">Questions</p><h2 class="h2">Good to know</h2></div>${faqHtml(FAQ.slice(0, 5))}<p><a class="link" href="/faq">All questions →</a></p></div></section>`,
  };
}

// ---------------- shop ----------------
const shopBody = (cur: Cur, items: Product[], active: string, h1: string, intro: string, more = "", faq: [string, string][] = []) => `
<section class="page-h"><div class="wrap">${crumbs(active ? [["/shop", "Shop"], [`/shop/${active}`, CAT_BY.get(active)!.name]] : [["/shop", "Shop"]])}
<h1 class="h1">${esc(h1)}</h1><p class="lead">${esc(intro)}</p>
<nav class="pills" aria-label="Categories"><a href="/shop"${active ? "" : ' aria-current="page"'}>All</a>${CATS.map((c) => `<a href="/shop/${c.slug}"${active === c.slug ? ' aria-current="page"' : ""}>${esc(c.short)}</a>`).join("")}<a href="/wholesale">Wholesale</a></nav></div></section>
<section class="sec tight"><div class="wrap">
<form class="filters" data-filters onsubmit="return false"><label><span class="sr">Search</span><input type="search" name="q" placeholder="Search fruit…"></label>
<label><span class="sr">Sort</span><select name="sort"><option value="">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label><output data-count-out></output></form>
<div class="grid" data-list>${items.map((p, i) => card(p, cur, i < 4)).join("")}</div><p data-empty hidden class="lead">No fruit matches that search.</p>
<p class="note">Prices in US dollars${cur === "CAD" ? ` (CAD shown at about ${CAD_RATE} for reference)` : ""}. Free shipping to the lower 48 states and DC. Shipping to Canada is quoted by email — <a href="/how-to-order">how it works</a>.</p>
</div></section>${more ? `<section class="sec tight"><div class="wrap narrow prose">${md(more)}</div></section>` : ""}${faq.length ? `<section class="sec sec-cream"><div class="wrap narrow"><h2 class="h2">Questions</h2>${faqHtml(faq)}</div></section>` : ""}`;

export function shop(cur: Cur): P {
  return {
    path: "/shop", title: "Shop Exotic & Fresh Fruit Online",
    description: "Shop exotic fruit, fresh everyday fruit and fruit gift boxes online. Packed cold in Ohio and delivered across the lower 48 states and Canada.",
    jsonLd: [listLd("All fruit", PRODUCTS), crumbLd([["/shop", "Shop"]])], scriptData: { catalog: catalogData() },
    body: shopBody(cur, PRODUCTS, "", "Shop all fruit", "Exotic and tropical fruit, everyday favorites and gift boxes — packed cold in Ohio, delivered across the US and Canada.", "Buying for a juice bar, restaurant or store? See [bulk tropical fruit by the case](/wholesale). Looking for a present? Start with [exotic fruit boxes and tropical fruit baskets](/shop/fruit-boxes).") + `<section class="sec tight"><div class="wrap narrow">${areasBlock("Where we deliver", "Home delivery to the lower 48 US states, Washington DC and every Canadian province and territory — no Alaska, Hawaii or P.O. boxes. Find your area:")}</div></section>`,
  };
}
export function category(cur: Cur, slug: string): P | null {
  const c = CAT_BY.get(slug); if (!c) return null;
  const items = PRODUCTS.filter((p) => p.cat === slug);
  return {
    path: `/shop/${slug}`, title: c.title, rawTitle: true, description: c.intro,
    jsonLd: [listLd(c.name, items), crumbLd([["/shop", "Shop"], [`/shop/${slug}`, c.name]]), ...(c.faq?.length ? [faqLd(c.faq)] : [])], scriptData: { catalog: catalogData() },
    body: shopBody(cur, items, slug, c.h1 ?? c.name, c.intro, c.more, c.faq),
  };
}

// ---------------- product ----------------
/** Guide that explains a product (internal link on the product page). */
const PRODUCT_GUIDE: Record<string, string> = {
  mangosteen: "what-is-mangosteen-and-how-to-eat-it", rambutan: "rambutan-vs-lychee-vs-longan", lychee: "rambutan-vs-lychee-vs-longan", longan: "rambutan-vs-lychee-vs-longan",
  "dragon-fruit": "how-to-tell-if-dragon-fruit-is-ripe", soursop: "how-to-eat-soursop", "passion-fruit": "how-to-eat-passion-fruit",
  durian: "what-does-durian-taste-like", jackfruit: "how-to-cut-jackfruit", guava: "how-to-eat-guava", papaya: "how-to-tell-if-papaya-is-ripe",
  "star-fruit": "how-to-eat-star-fruit", "yellow-dragon-fruit": "how-to-tell-if-dragon-fruit-is-ripe", "mangosteen-box": "what-is-mangosteen-and-how-to-eat-it", "dragon-fruit-box": "how-to-tell-if-dragon-fruit-is-ripe",
  "frozen-durian-pulp": "what-does-durian-taste-like", "frozen-soursop-pulp": "how-to-eat-soursop", "frozen-jackfruit": "how-to-cut-jackfruit", "frozen-acai-pulp": "wholesale-fruit-for-juice-bars-and-smoothie-shops",
  "buddhas-hand": "lunar-new-year-fruit-gifts", "corporate-fruit-gift-boxes": "office-fruit-delivery-and-corporate-fruit-gifts", "holiday-exotic-fruit-gift-box": "exotic-fruit-gift-box-holiday-guide",
  cherimoya: "exotic-fruits-list-names-and-how-to-eat-them", sapodilla: "exotic-fruits-list-names-and-how-to-eat-them", "mamey-sapote": "exotic-fruits-list-names-and-how-to-eat-them", kiwano: "exotic-fruits-list-names-and-how-to-eat-them", feijoa: "exotic-fruits-list-names-and-how-to-eat-them", "finger-limes": "exotic-fruits-list-names-and-how-to-eat-them", "ataulfo-mangoes": "how-to-store-and-ripen-tropical-fruit", bananas: "how-to-store-and-ripen-tropical-fruit", kiwi: "how-to-store-and-ripen-tropical-fruit",
};
/** Wholesale case(s) that match a retail product. */
const PRODUCT_CASES: Record<string, string[]> = {
  bananas: ["bananas-green", "bananas-yellow"], strawberries: ["strawberries"], blueberries: ["blueberries-peru", "blueberries-mexico"], blackberries: ["blackberries"],
  "valencia-oranges": ["oranges-valencia"], lemons: ["lemons"], limes: ["limes"], cantaloupe: ["cantaloupes"], "red-delicious-apples": ["apples-red-delicious"],
  "ataulfo-mangoes": ["mangoes-tommy-atkins"], kiwi: ["kiwifruit"],
};
/** Boxes bought mainly as gifts: their pages explain the gifting steps. */
const GIFT_BOXES = new Set(["exotic-fruit-gift-basket", "exotic-fruit-gift-basket-large", "deluxe-exotic-collection"]);
/** City pages linked from the box pages. */
const GIFT_CITIES = ["texas/austin", "new-york/new-york-city", "california/los-angeles", "texas/houston", "illinois/chicago", "florida/miami", "georgia/atlanta", "massachusetts/boston", "washington/seattle", "ontario/toronto"];
/** "Buy … online" text under the product: where we deliver, how ordering works, related guide and wholesale link. */
function productMore(p: Product): string {
  const box = p.cat === "fruit-boxes";
  const g = GUIDE_BY.get(PRODUCT_GUIDE[p.slug] ?? (box ? "exotic-fruit-gift-box-holiday-guide" : ""));
  if (!hasPrice(p)) return quoteMore(p, g);
  const cases = (PRODUCT_CASES[p.slug] ?? []).map((s) => CASES.find((c) => c.slug === s)).filter((c) => c !== undefined);
  const wholesale = cases.length
    ? `## ${p.name} wholesale
Buying for a store, restaurant, juice bar or office? We also sell ${cases.map((c) => `${c.name.toLowerCase()} (${c.pack})`).join(" and ")} by the case and pallet. The wholesale minimum is ${MIN} — see [wholesale case prices](/wholesale) and our guide to [case sizes and pallet counts](/guides/wholesale-produce-case-sizes-and-pallet-counts).`
    : box ? `## Fruit boxes for teams and events
Ordering several boxes for staff, clients or an event? Tell us how many on the [wholesale quote form](/wholesale) or [contact us](/contact).`
    : `## Buying for a business?
Restaurants, juice bars and stores can ask about ${p.name.toLowerCase()} and other exotic fruit by the case on our [wholesale page](/wholesale) (minimum order ${MIN}).`;
  return md(`
## ${box ? `Order the ${p.name.toLowerCase()} online` : `Buy ${p.name.toLowerCase()} online`}
Order ${box ? "this box" : p.name.toLowerCase()} (${p.pack}) here for delivery to homes in the lower 48 US states, Washington DC and across Canada (no Alaska, Hawaii or P.O. boxes). ${box ? "Contents change with the season" : `Origin: ${p.origin}. Season: ${p.season.charAt(0).toLowerCase() + p.season.slice(1)}`}. Every order is packed in an insulated box with cold packs at our warehouse in ${PROMISES.shipsFrom}.${box ? " Sending it as a gift? Tick \"This is a gift\" at checkout and add your message." : ""}

${GIFT_BOXES.has(p.slug) ? `## Sending it as a gift
1. Add it to your cart and enter the **recipient's name and street address** under delivery details. Use **your own email**, so the payment details come to you and not to them.
2. Tick **"This is a gift"** and write your message (up to 400 characters).
3. Aiming for a date? Write it in the order notes. Our reply tells you when we can ship, so you can decide before you pay.
4. Pay from the emailed instructions. We then pack the gift cold and email you the tracking number.

Let the recipient know a perishable box is coming so someone can bring it inside. More ideas: [how to choose and send a fruit gift](/guides/exotic-fruit-gift-box-holiday-guide).

` : ""}${box ? `**Local tips and gift ideas:** ${GIFT_CITIES.map((k) => CITY_BY.get(k)!).map((c) => `[${c.name}](${DA}/${c.region}/${c.slug})`).join(" · ")} · [all delivery areas](${DA})

` : ""}## How ordering works
- Add it to your cart and place your order — nothing is charged yet.
- Shipping is free to the lower 48 states and Washington DC. For Canada, we email your total with shipping before you pay.
- Within ${PROMISES.replyHours} we email the payment details (${PAY.map((m) => m === "bank" ? "bank transfer" : PAY_LABEL[m]).join(", ").replace(/, ([^,]+)$/, " or $1")}).
- Once your payment arrives, we pack and ship. Read [how to order and pay](/how-to-order) or the [delivery details](/shipping)${box ? "" : `, and Canadian customers can read [ordering from Canada](/canada)`}.
${g ? `
New to ${box ? "exotic fruit gifts" : p.name.toLowerCase()}? Read our guide: [${g.title}](/guides/${g.slug}).
` : ""}
${wholesale}`);
}
/** Text under a "Price on request" product: what it is, how to ask for a price, related guide, wholesale. Never a price, stock level or delivery time. */
function quoteMore(p: Product, g: { slug: string; title: string } | undefined): string {
  const frozen = p.cat === "frozen-fruit";
  return md(`${p.about ?? ""}

## How to order ${p.name.toLowerCase()}
${p.name} is **sourced to order** — ask for availability. Send the form below (or email ${SITE.email}) and within ${PROMISES.replyHours} we reply with the price, what we can source and when, and a shipping quote to your address. Nothing is charged until you accept the quote; then you pay by ${PAY.map((m) => m === "bank" ? "bank transfer" : PAY_LABEL[m]).join(", ").replace(/, ([^,]+)$/, " or $1")}.

${frozen ? "Frozen goods ship separately from our fresh cold-packed boxes, so we confirm whether and how we can ship them frozen to your address before you order." : `We deliver to homes in the lower 48 US states, Washington DC and across Canada (no Alaska, Hawaii or P.O. boxes), packed cold at our warehouse in ${PROMISES.shipsFrom}.`} Read [how ordering works](/how-to-order)${frozen ? "" : ", the [delivery details](/shipping)"} or [ordering from Canada](/canada).
${g ? `
Learn more: [${g.title}](/guides/${g.slug}).
` : ""}
## Buying for a business?
Stores, restaurants, juice bars, caterers and offices can request ${p.name.toLowerCase()} by the case on our [wholesale quote form](/wholesale) — list it in the "exotic fruit or other items" box. The wholesale minimum is ${MIN}, mixed with any other fruit.`);
}
/** Price request form on a "Price on request" product page (posts to /api/contact, like the contact page). */
const quoteForm = (p: Product) => `<section class="sec sec-cream" id="quote"><div class="wrap narrow quote-box"><h2 class="h2">Ask for a price: ${esc(p.name)}</h2>
<p class="lead">Tell us how much you need and where to deliver. We reply within ${PROMISES.replyHours} with the price, availability and a shipping quote — no payment until you accept.</p>
<form class="form" data-contact novalidate><input type="hidden" name="topic" value="${esc(`Quote: ${p.name}`.slice(0, 60))}">
<div class="f2"><label>Name<input name="name" required maxlength="120" autocomplete="name"></label><label>Email<input name="email" type="email" required maxlength="200" autocomplete="email"></label></div>
<label>Phone (optional)<input name="phone" type="tel" maxlength="40" autocomplete="tel"></label>
<label>What do you need?<textarea name="message" rows="5" required maxlength="3000" placeholder="Quantity, home or business, delivery ZIP or postal code, date needed, anything else we should know"></textarea></label><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="err" data-err role="alert" hidden></p><p class="ok" data-ok hidden>Thanks — your request is on its way. We reply within ${PROMISES.replyHours}.</p>
<button class="btn btn-mango" type="submit">Send price request</button></form>
<p class="note">Ordering by the case for a business? Use the <a href="/wholesale">wholesale quote form</a>.</p></div></section>`;
export function product(cur: Cur, slug: string): P | null {
  const p = BY_SLUG.get(slug); if (!p) return null;
  const c = CAT_BY.get(p.cat)!;
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 4);
  const pics = [p.img, ...(p.img2 ? [p.img2] : [])];
  const priced = hasPrice(p);
  const crumbItems: [string, string][] = [["/shop", "Shop"], [`/shop/${c.slug}`, c.name], [`/fruit/${p.slug}`, p.name]];
  return {
    path: `/fruit/${p.slug}`, title: p.seoTitle ?? `${p.name} — Buy Online, Delivered Fresh`, rawTitle: !!p.seoTitle,
    description: p.seoDesc ?? `${p.name} (${p.pack}) — ${p.blurb} Packed cold in Ohio and delivered across the US and Canada.`,
    image: isArt(p.img) ? undefined : SITE.url + img(p.img), ogType: "product", scriptData: { catalog: catalogData() },
    mobileCta: priced ? `<button class="btn btn-mango" type="button" data-add="${p.slug}">Add to cart · ${money(p.price)}</button><a class="btn btn-line" href="/cart">Checkout</a>` : `<a class="btn btn-mango" href="#quote">Request a price</a><a class="btn btn-line" href="/wholesale">Wholesale quote</a>`,
    // Product + Offer only with a real price; "Price on request" pages carry breadcrumbs only (no Product markup without offers).
    jsonLd: !priced ? [crumbLd(crumbItems)] : [{
      "@context": "https://schema.org", "@type": "Product", name: p.name, image: pics.map((x) => SITE.url + img(x)), description: `${p.blurb} ${p.taste}`, sku: p.slug, category: c.name,
      // Loose fruit has no brand; our own boxes and baskets do.
      ...(p.cat === "fruit-boxes" ? { brand: { "@type": "Brand", name: SITE.name } } : {}),
      offers: { "@type": "Offer", url: `${SITE.url}/fruit/${p.slug}`, priceCurrency: "USD", price: p.price.toFixed(2), availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition", seller: { "@id": `${SITE.url}/#store` },
        // No shippingDetails: Google requires deliveryTime in it, and delivery times must not be published. The feed carries the free US shipping.
        hasMerchantReturnPolicy: RETURN_LD },
    }, crumbLd(crumbItems)],
    body: `
<section class="page-h slim"><div class="wrap">${crumbs([["/shop", "Shop"], [`/shop/${c.slug}`, c.name], [`/fruit/${p.slug}`, p.name]])}</div></section>
<section class="sec tight"><div class="wrap pdp">
<div class="pdp-gal" data-reveal="zoom">${pics.map((x, i) => `<img src="${img(x)}" alt="${esc(p.name)}${isArt(x) ? " — illustration" : i ? " — close-up" : ""}" width="800" height="600"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`).join("")}${p.badge ? `<span class="chip">${esc(p.badge)}</span>` : ""}</div>
<div class="pdp-info"><p class="kicker">${esc(c.name)}</p><h1 class="h1">${esc(p.name)}</h1><p class="lead">${esc(p.blurb)}</p>${p.aka ? `<p class="aka">Also spelled or called: ${esc(p.aka)}</p>` : ""}
${priced ? `<p class="pdp-price"><b>${money(p.price)}</b> <span>USD · ${esc(p.pack)}</span>${cur === "CAD" ? `<small>${money(p.price, "CAD")}</small>` : ""}</p>
<div class="pdp-buy"><label class="qty"><span class="sr">Quantity</span><button type="button" data-q="-1" aria-label="Less">−</button><input type="number" min="1" max="20" value="1" data-qty inputmode="numeric"><button type="button" data-q="1" aria-label="More">+</button></label>
<button class="btn btn-mango" type="button" data-add="${p.slug}" data-withqty>Add to cart</button></div>` : `<p class="pdp-price pdp-por"><b>Price on request</b> <span>${esc(p.pack)}</span></p>
<div class="pdp-buy"><a class="btn btn-mango" href="#quote">Request a price</a><a class="btn btn-line" href="/wholesale">Wholesale quote</a></div>`}
<ul class="facts"><li><b>Origin</b>${esc(p.origin)}</li><li><b>Season</b>${esc(p.season)}</li>${priced ? "<li><b>Availability</b>Available to order online</li>" : "<li><b>Availability</b>Sourced to order — ask for availability</li>"}<li><b>Ships from</b>${esc(PROMISES.shipsFrom)}, packed cold</li><li><b>Delivery</b>${priced ? "<span><strong>Free shipping</strong> to the lower 48 US states &amp; DC · Canada quoted by email</span>" : "Lower 48 US states, DC &amp; Canada"}</li><li><b>Returns</b><span>Damaged or missing fruit replaced or refunded · <a href="/returns">refund policy</a></span></li></ul>
<div class="pdp-acc"><details open><summary>What it tastes like</summary><p>${esc(p.taste)}</p></details><details><summary>How to eat it</summary><p>${esc(p.eat)}</p></details><details><summary>Ripeness &amp; storage</summary><p>${esc(p.keep)}</p></details></div>
<p class="note">Buying for a store or restaurant? <a href="/wholesale">Get wholesale case prices</a>.</p></div>
</div></section>
<section class="sec tight"><div class="wrap narrow prose">${productMore(p)}${(() => { const gs = productGuides(p.slug); return gs.length ? md(`## More guides about ${p.name.toLowerCase()}\n${gs.map((g) => `- [${g.title}](/guides/${g.slug})`).join("\n")}`) : ""; })()}</div></section>
${priced ? "" : quoteForm(p)}
${related.length ? `<section class="sec sec-cream"><div class="wrap"><div class="sec-h row"><h2 class="h2">You may also like</h2><a class="link" href="/shop/${c.slug}">All ${esc(c.short.toLowerCase())} →</a></div><div class="grid">${related.map((x) => card(x, cur)).join("")}</div></div></section>` : ""}`,
  };
}

// ---------------- cart / checkout ----------------
export function cart(): P {
  const opt = (list: string[]) => list.map((s) => `<option>${s}</option>`).join("");
  return {
    path: "/cart", title: "Your cart", description: "Your cart at Exotic Fresh Fruits.", noindex: true, scriptData: { catalog: catalogData(), us: US_STATES, ca: CA_PROV },
    body: `<section class="page-h slim"><div class="wrap"><h1 class="h1">Your cart</h1><p class="lead">Free shipping to the lower 48 US states and DC. Place your order and we email the payment details within ${PROMISES.replyHours}. For Canada, we email your total with shipping before you pay.</p></div></section>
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
<label class="chk"><input type="checkbox" name="agree" required><span>I agree to the <a href="/terms" target="_blank">terms of sale</a> and <a href="/returns" target="_blank">refund policy</a>.</span></label>
<p class="err" data-err role="alert" hidden></p>
<button class="btn btn-mango wide" type="submit">Place order</button>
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
<p class="lead">${ws ? `We'll reply with prices, availability and a delivery date within ${PROMISES.replyHours}.` : `We'll email the payment details within ${PROMISES.replyHours}${kind === "ca" ? ", with your final total including shipping to Canada" : ". US shipping is free, so your total is the one you saw at checkout"}. Your fruit is packed and shipped once payment arrives.`}</p>
<p>A copy has been sent to your email. Didn't get it? Check your spam folder or write to <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<p><a class="btn btn-green" href="/shop">Back to the shop</a></p></div></section>`,
  };
}

// ---------------- wholesale ----------------
/** Buyer guide under the wholesale form: imported exotic fruit supply, case table from CASES, sections per business type. Case prices only from CASES (client's "from" prices). */
const caseTable = () => `<div class="tbl-wrap"><table class="tbl">
<caption>Wholesale case sizes, origins and "from" prices. Your quote confirms the exact price, pack and count.</caption>
<thead><tr><th scope="col">Fruit</th><th scope="col">Case</th><th scope="col">Origin</th><th scope="col">Season</th><th scope="col">Cases per pallet</th><th scope="col">From</th></tr></thead>
<tbody>${CASES.map((c) => `<tr><th scope="row">${esc(c.name)}</th><td>${esc(c.pack)}</td><td>${esc(c.origin)}</td><td>${CASE_ALL_YEAR.has(c.slug) ? "All year" : "By season, confirmed with your quote"}</td><td>${c.perPallet ? `about ${c.perPallet}` : "mixed pallet"}</td><td>${money(c.from, "USD", false)}/case</td></tr>`).join("")}
<tr><th scope="row">Exotic fruit (mangosteen, rambutan, lychee, dragon fruit, passion fruit, soursop and more)</th><td>Case size by fruit and origin</td><td>By season</td><td>See the table below</td><td>mixed pallet</td><td>Quote on request</td></tr>
</tbody></table></div>`;
/** Cases whose fruit is in supply all year (same as the retail season in PRODUCTS); the others depend on one origin's harvest. */
const CASE_ALL_YEAR = new Set(["bananas-green", "bananas-yellow", "strawberries", "blackberries", "oranges-valencia", "lemons", "limes", "cantaloupes", "apples-red-delicious"]);
/** Tropical fruit sold by the case on request: origin and season from PRODUCTS. No case sizes or prices — the client quotes them. */
const tropicalTable = () => `<div class="tbl-wrap"><table class="tbl">
<caption>Tropical fruit by the case: where it comes from and when. Case size and price are confirmed with your quote.</caption>
<thead><tr><th scope="col">Fruit</th><th scope="col">Origin</th><th scope="col">Season</th></tr></thead>
<tbody>${PRODUCTS.filter((p) => p.cat === "exotic-fruit").map((p) => `<tr><th scope="row"><a href="/fruit/${p.slug}">${esc(p.name)}</a></th><td>${esc(p.origin)}</td><td>${esc(p.season)}</td></tr>`).join("")}</tbody></table></div>`;
function wholesaleGuide() {
  const exotic = PRODUCTS.filter((p) => p.cat === "exotic-fruit").slice(0, 12).map((p) => `[${p.name.replace(/ \(.*\)$/, "").toLowerCase()}](/fruit/${p.slug})`);
  return `${md(`
## Imported exotic fruit, without importing it yourself
Most exotic fruit sold in the US and Canada is grown in the tropics: mangosteen and longan from Southeast Asia, rambutan and soursop from Central America and Mexico, passion fruit from Colombia, Ecuador and Peru. Buying it straight from an importer usually means full container loads, import paperwork and a long wait. That works for chain supermarkets, not for a juice bar that needs a few cases of passion fruit a week or a grocer who wants rambutan on the display for the weekend.

We sit in the middle. Imported and US-grown fruit comes into our warehouse in ${PROMISES.shipsFrom}, is kept cold, and goes out to your business by the case or by the pallet with refrigerated freight. You get imported exotic fruit and your everyday staples on one order and one invoice, with a minimum of ${MIN} — mixed across any fruit you like.

## Case sizes, origins and pallet counts
Every fruit has its own standard pack, so compare quotes case for case. The table lists our regular wholesale cases. Exotic fruit is quoted on request because its origin and season change through the year.`)}
${caseTable()}
${md(`
Prices move with season, origin and grade — the price shown is where each case starts, and your written quote confirms the exact price before you pay. For how packs and pallets compare between suppliers, read [wholesale case sizes and pallet counts explained](/guides/wholesale-produce-case-sizes-and-pallet-counts).

## Bulk tropical fruit: origin and season
Tropical fruit is quoted fruit by fruit, because the case changes with the origin. Use this table to plan a menu or a display, then list the fruits and number of cases you want in the form above. Any mix counts toward the ${MIN} minimum, so a juice bar can combine passion fruit and guava with bananas and berries, and a grocer can fill one pallet with several fruits.`)}
${tropicalTable()}
${md(`
## Exotic fruit by the case
Depending on the season we supply ${exotic.join(", ")} by the case, plus [frozen tropical fruit and pulp](/shop/frozen-fruit) sourced to order. Write what you need in the "exotic fruit or other items" box above — for example "6 cases dragon fruit, 4 cases passion fruit" — and we'll confirm what is available and suggest an alternative when a fruit is between seasons. The [exotic fruit season calendar](/guides/exotic-fruit-season-calendar) shows when each one is usually at its best.

## For restaurants and caterers
Kitchens use exotic fruit where it is seen: dessert plates, ceviche and salsa, cocktail garnishes, breakfast buffets and event fruit displays. Dragon fruit, star fruit and passion fruit give the most color for the money; lychee and rambutan work as a peeled garnish; soursop and guava go into sauces, sorbets and drinks.
- Order exotic fruit alongside the lemons, limes and berries you already buy each week to reach the minimum without overbuying.
- Ask for fruit that is ready to use on delivery day for events, and slightly firm fruit (papaya, mango) for menus that run all week.
- Caterers with a fixed event date should send the date in the quote form so we can plan supply around it.

More detail: [exotic fruit for restaurants and caterers](/guides/wholesale-exotic-fruit-for-restaurants-and-caterers).

## For juice bars and smoothie shops
Bananas, strawberries, blueberries, mangoes and kiwifruit are the base of most smoothie menus, and the 40 lb banana case is usually the biggest line on the order. Choose green bananas if you have room to ripen them, or yellow (ripened) bananas when you need them ready now. Exotic fruit is how a menu stands out: dragon fruit for color, passion fruit and guava for tropical blends, soursop for creamy batidos, lychee and longan for bubble tea. Frozen pulp keeps signature drinks on the menu when fresh fruit is out of season.
- Stagger deliveries so you always have fruit at every stage of ripeness.
- If you order every week, put your schedule in the "When do you need it?" field.

More detail: [wholesale fruit for juice bars and smoothie shops](/guides/wholesale-fruit-for-juice-bars-and-smoothie-shops).

## For grocery stores and markets
Independent, Latin, Caribbean and Asian grocers often have customers asking for fruit the big chains don't carry — mangosteen, rambutan, longan, soursop, mamey sapote, guava. A mixed pallet lets you put several exotic fruits on the display next to your bananas, citrus, apples and melons without committing to a full pallet of any one item.
- Start with fruits your shoppers already know, then add one or two new ones each season.
- Sign each fruit with its name, origin and how to eat it; a signed display is easier to shop than a bare bin.
- Rotate first in, first out and keep delicate fruit (lychee, berries, mangosteen) refrigerated.

More detail: [how to sell exotic fruit in a grocery store](/guides/how-to-sell-exotic-fruit-in-a-grocery-store).

## Hotels, offices and resellers
Hotels and institutions order for breakfast service and events; offices order fruit for staff or [corporate fruit gift boxes](/fruit/corporate-fruit-gift-boxes); resellers and distributors add our fruit to their own range. All use the same form and the same ${MIN} minimum.

## How a wholesale order works
1. **Choose your cases** in the form above and list any exotic or frozen fruit in the notes.
2. **Tell us about your business:** name, business type, delivery city and state or province, and when you need it. A resale certificate or business number is optional.
3. **Get a written quote within ${PROMISES.replyHours}** with prices, availability and a delivery date for your address.
4. **Pay** by bank transfer (ACH or wire), Zelle, Chime, Apple Pay or Cash App. Payment details come only with your quote, by email from ${SITE.email}.
5. **Receive your fruit** by refrigerated freight at your loading dock or door, and check it on arrival.

We deliver wholesale across the lower 48 US states, Washington DC and Canada. Canadian buyers: tell us whether you hold a Safe Food for Canadians licence or use a customs broker, and see [ordering from Canada](/canada). New to buying from a distributor? Read [how our exotic fruit distribution works](/guides/exotic-fruit-distributor-us-canada).

## Ready for prices?
Choose your cases in the form above and press **Request my wholesale quote**. We reply within ${PROMISES.replyHours} with confirmed prices, availability and a delivery date.`)}`;
}
export function wholesale(): P {
  const faq: [string, string][] = [
    ["What is the minimum wholesale order?", `${MIN} per order. You can mix fruits to reach the minimum.`],
    ["Are the case prices final?", "No — produce prices move with the season, origin and grade. The prices shown are where each case starts. Your written quote confirms the exact price, pack, count and delivery date before you pay."],
    ["Do you deliver wholesale to Canada?", "Yes. We quote freight to your door anywhere in the US or Canada. For Canadian deliveries we include what's needed to import fresh produce in the quote — tell us if you hold your own import licence or use a customs broker."],
    ["Can I buy exotic fruit wholesale?", "Yes. Mangosteen, rambutan, lychee, dragon fruit, passion fruit, soursop, papaya, guava and more are available by the case, subject to season. List what you need in the quote form."],
    ["Can I buy tropical fruit in bulk?", `Yes. Bulk tropical fruit is sold by the case or on mixed pallets, fresh or frozen, from a ${MIN} minimum order. List each fruit and the number of cases in the quote form and we confirm the case size, origin, price and availability.`],
    ["How do I pay?", "Bank transfer (ACH or wire), Zelle, Chime, Apple Pay or Cash App. Payment details come with your quote."],
    ["Do I need to import exotic fruit myself?", "No. Our fruit is grown abroad and in warm US states, and it reaches you already in the US through our warehouse in Perrysburg, Ohio. You order by the case, with no container minimums and no import paperwork for US deliveries. Canadian buyers: see the Canada answer above."],
    ["Can I order on a regular schedule?", "Yes. Write your schedule (for example \"every Monday\") in the \"When do you need it?\" field. Each order is still confirmed by quote, because produce prices and availability change with the season."],
  ];
  return {
    path: "/wholesale", title: "Wholesale Exotic Fruit Supplier — Cases & Pallets, US & Canada", rawTitle: true,
    description: `Wholesale exotic fruit supplier for restaurants, juice bars and grocers: imported tropical fruit and staples by the case or pallet, US & Canada. ${MIN} minimum.`,
    jsonLd: [faqLd(faq), crumbLd([["/wholesale", "Wholesale"]])],
    scriptData: { cases: Object.fromEntries(CASES.map((c) => [c.slug, { n: c.name, f: c.from }])), min: PROMISES.wholesaleMinUsd },
    mobileCta: `<a class="btn btn-mango" href="#quote-form">Start my wholesale quote</a>`,
    body: `
<section class="page-h ws-h"><div class="wrap split"><div>${crumbs([["/wholesale", "Wholesale"]])}
<h1 class="h1">Wholesale exotic fruit supplier for restaurants, juice bars &amp; grocers</h1>
<p class="lead">Imported tropical fruit and everyday staples by the case or pallet for grocery stores, restaurants, juice bars, caterers, hotels and resellers in the US and Canada. Choose your cases below, send the request and get a written quote — prices, availability and delivery date — within ${PROMISES.replyHours}.</p>
<ul class="ticks"><li>Minimum order ${MIN} — mix any fruit</li><li>Full and mixed pallets</li><li>Refrigerated freight from ${esc(PROMISES.shipsFrom)}</li><li>Exotic fruit by the case on request</li></ul><p><a class="btn btn-mango" href="#quote-form">Start my wholesale quote</a></p></div>
<img class="ws-img" src="/img/market.webp" alt="Crates of fresh tropical fruit" width="800" height="600" data-reveal="zoom"></div></section>

<section class="sec tight"><div class="wrap"><form class="form ws-form" id="quote-form" data-wholesale novalidate>
<h2 class="h2">1. Choose your cases</h2>
<p class="note">Case prices start from the price shown and move with the season and grade — your quote confirms the exact price. Pallet amounts are estimates.</p>
<div class="cases">${CASES.map((c) => `<div class="case" data-case="${c.slug}"><img src="${img(c.img)}" alt="" width="160" height="120" loading="lazy"><div class="case-b"><h3>${esc(c.name)}</h3><p class="case-pack">${esc(c.pack)} · ${esc(c.origin)}</p><p class="case-range">${esc(c.range)}</p>${c.perPallet ? `<p class="case-pal">About ${c.perPallet} cases per pallet · ${esc(c.palletEst ?? "")}</p>` : ""}${c.note ? `<p class="case-pal">${esc(c.note)}</p>` : ""}</div>
<div class="case-q"><span class="case-from">from <b>${money(c.from, "USD", false)}</b>/case</span><label class="qty"><span class="sr">Cases of ${esc(c.name)}</span><button type="button" data-q="-1" aria-label="Fewer">−</button><input type="number" min="0" max="2000" value="0" name="qty_${c.slug}" inputmode="numeric"><button type="button" data-q="1" aria-label="More">+</button></label>${c.perPallet ? `<button type="button" class="pal" data-pallet="${c.perPallet}">+ 1 pallet</button>` : ""}</div></div>`).join("")}</div>
<label>Exotic fruit or other items (optional)<textarea name="exotic" rows="3" maxlength="1500" placeholder="e.g. 10 cases mangosteen, 5 cases dragon fruit, 4 cases passion fruit"></textarea></label>
<div class="ws-total" aria-live="polite"><span>Estimated order at "from" prices</span><b data-est>$0</b><small data-minmsg>Minimum order ${MIN}</small></div>

<h2 class="h2">2. Your business</h2>
<div class="f2"><label>Contact name<input name="name" required maxlength="120" autocomplete="name"></label><label>Email<input name="email" type="email" required maxlength="200" autocomplete="email"></label></div>
<div class="f2"><label>Business name (optional)<input name="company" maxlength="160" autocomplete="organization"></label><label>Delivery city &amp; state / province (optional)<input name="city" maxlength="120" placeholder="e.g. Toledo, OH"></label></div>
<details class="opt"><summary>Optional details — phone, business type, timing, message</summary>
<div class="f2"><label>Phone (optional)<input name="phone" type="tel" maxlength="40" autocomplete="tel"></label><label>Business type<select name="bizType"><option value="grocery">Grocery / supermarket</option><option value="restaurant">Restaurant / caterer</option><option value="juice">Juice bar / café</option><option value="hotel">Hotel / institution</option><option value="reseller">Reseller / distributor</option><option value="other">Other</option></select></label></div>
<div class="f2"><label>Country<select name="country"><option value="US">United States</option><option value="CA">Canada</option></select></label><label>Resale certificate / business number (optional)<input name="taxId" maxlength="60"></label></div>
<label>When do you need it? (optional)<input name="when" maxlength="80" placeholder="e.g. next week, every Monday"></label>
<label>Message (optional)<textarea name="message" rows="3" maxlength="2000"></textarea></label>
</details>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="err" data-err role="alert" hidden></p>
<button class="btn btn-mango wide" type="submit">Request my wholesale quote</button>
</form></div></section>
<section class="sec tight"><div class="wrap narrow prose">${wholesaleGuide()}</div></section>
<section class="sec tight"><div class="wrap narrow">${areasBlock("Wholesale delivery areas", "Refrigerated freight to businesses across the lower 48 US states, Washington DC and Canada. Local pages cover each market:")}</div></section>
<section class="sec sec-cream"><div class="wrap narrow"><h2 class="h2">Wholesale questions</h2>${faqHtml(faq)}<p class="note">Learn more: <a href="/guides/exotic-fruit-distributor-us-canada">how our exotic fruit distribution works</a> · <a href="/guides/wholesale-produce-case-sizes-and-pallet-counts">wholesale case sizes &amp; pallet counts explained</a> · <a href="/guides/wholesale-fruit-for-juice-bars-and-smoothie-shops">fruit for juice bars &amp; smoothie shops</a> · <a href="/guides/wholesale-exotic-fruit-for-restaurants-and-caterers">exotic fruit for restaurants &amp; caterers</a> · <a href="/guides/how-to-sell-exotic-fruit-in-a-grocery-store">selling exotic fruit in a grocery store</a> · <a href="/guides/office-fruit-delivery-and-corporate-fruit-gifts">office fruit &amp; corporate gifts</a>.</p></div></section>`,
  };
}

// ---------------- info pages ----------------
const info = (path: string, title: string, description: string, h1: string, body: string, extra: Partial<P> = {}): P => ({
  path, title, description, jsonLd: [crumbLd([[path, h1]]), ...((extra.jsonLd as object[]) ?? [])], ...extra,
  body: `<section class="page-h"><div class="wrap narrow">${crumbs([[path, h1]])}<h1 class="h1">${esc(h1)}</h1></div></section><section class="sec tight"><div class="wrap narrow prose">${body}</div></section>`,
});

export const howToOrder = () => info("/how-to-order", "How to Order & Pay", "How ordering works at Exotic Fresh Fruits: free US shipping, place your order, get the payment details by email, then pay by Zelle, Chime, Apple Pay, Cash App or bank transfer.", "How to order & pay",
  `${steps}${md(`
## What does shipping cost?
- **United States:** free on shop orders to the lower 48 states and Washington DC. The total at checkout is what you pay.
- **Canada:** quoted by email after you order, because the cost depends on your address and the size of the box. You pay nothing until you accept the total.
- **Wholesale:** freight is part of your written quote.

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

Find your state or province in our [delivery areas](/exotic-fruit-delivery) for local fruit tips and the cities we deliver to.

## How your fruit travels
Orders are packed at our warehouse in ${PROMISES.shipsFrom} in insulated boxes with cold packs and ${PROMISES.shipping}. Delicate fruit such as berries, lychee and mangosteen is packed to arrive ready to eat; firmer fruit such as papaya, soursop and mangoes may arrive slightly underripe so it survives the trip and finishes ripening at home.

## What shipping costs
- **United States:** free on shop orders to the lower 48 states and Washington DC.
- **Canada:** quoted by email after you place your order, based on your address and the size of your order. You see the full total before you pay.
- **Wholesale:** freight is part of your written quote.

## When it arrives
After payment, we ship on the next available shipping day and email you the tracking number. Please bring your box inside and unpack it as soon as it arrives.

## Damaged fruit
Email ${SITE.email} within 24 hours of delivery with your order number and photos. We replace or refund the affected items. Read the full [refund and return policy](/returns).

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

export const about = () => info("/about", "About Exotic Fresh Fruits — Ohio Exotic Fruit Wholesaler", "Exotic Fresh Fruits is an Ohio exotic fruit wholesaler and online fruit shop, packing fruit cold in Perrysburg for homes and businesses in the US and Canada.", "About us",
  md(`
**${SITE.company}** is a fresh fruit company based in Perrysburg, Ohio, just outside Toledo. We sell exotic and tropical fruit — and the everyday fruit everyone needs — to homes, stores and restaurants across the United States and Canada.

## What we do
- **Home delivery:** exotic fruit, fresh fruit and gift boxes, packed cold and shipped to your door.
- **Wholesale:** bananas, berries, citrus, melons, apples, mangoes, kiwifruit and exotic fruit by the case or pallet for businesses.

## Exotic fruit wholesaler for businesses
Our wholesale service is for grocery stores, restaurants, juice bars, caterers and offices that want fruit by the case or by the pallet, delivered by refrigerated freight across the US and Canada. The minimum wholesale order is ${MIN}. Case prices on our [wholesale page](/wholesale) are "from" prices — they move with season and quality, so every order is confirmed by quote. New to buying produce by the case? Read [wholesale case sizes and pallet counts explained](/guides/wholesale-produce-case-sizes-and-pallet-counts).

## Exotic and fresh fruit delivered to your home
In our [online shop](/shop) you'll find [exotic and tropical fruit](/shop/exotic-fruit) such as [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan), [lychee](/fruit/lychee) and [dragon fruit](/fruit/dragon-fruit), [everyday fruit](/shop/everyday-fruit), and [fruit boxes and gift baskets](/shop/fruit-boxes). We deliver to the lower 48 US states, Washington DC and Canada.

## How we work
- Prices are in US dollars; Canadian visitors also see an approximate price in Canadian dollars.
- You place your order first. Shipping is free within the lower 48 states and Washington DC. Within ${PROMISES.replyHours} we email the payment details, and for Canada your total with shipping. See [how to order and pay](/how-to-order).
- We accept ${PAY.map((m) => m === "bank" ? "bank transfer" : PAY_LABEL[m]).join(", ").replace(/, ([^,]+)$/, " and $1")}.
- Every order is packed in an insulated box with cold packs at our warehouse in ${PROMISES.shipsFrom}.

## Learn about exotic fruit
Not sure where to start? Our [fruit guides](/guides) explain [what mangosteen is and how to eat it](/guides/what-is-mangosteen-and-how-to-eat-it), [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan) and [how to tell if dragon fruit is ripe](/guides/how-to-tell-if-dragon-fruit-is-ripe).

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

Wholesale buyers: the fastest way to get prices is the [wholesale quote form](/wholesale).

## Quick answers
- **Placing an order:** [how to order and pay](/how-to-order) — US shipping is free, and we email the payment details within ${PROMISES.replyHours}.
- **Delivery areas:** the lower 48 US states, Washington DC and Canada — see [delivery details](/shipping) and [ordering from Canada](/canada).
- **Gifts:** browse [fruit boxes and gift baskets](/shop/fruit-boxes) and add your message at checkout.
- **Everything else:** our [FAQ](/faq) covers payment, damaged fruit and wholesale minimums.`)}</div>
<form class="form" data-contact novalidate><div class="f2"><label>Name<input name="name" required maxlength="120"></label><label>Email<input name="email" type="email" required maxlength="200"></label></div>
<div class="f2"><label>Phone (optional)<input name="phone" type="tel" maxlength="40"></label><label>Topic<select name="topic"><option>An order</option><option>Delivery</option><option>Gift boxes</option><option>Wholesale</option><option>Other</option></select></label></div>
<label>Message<textarea name="message" rows="5" required maxlength="3000"></textarea></label><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="err" data-err role="alert" hidden></p><p class="ok" data-ok hidden>Thanks — your message is on its way. We reply within ${PROMISES.replyHours}.</p>
<button class="btn btn-mango" type="submit">Send message</button></form></div>`);
}

export const terms = (): P => ({ ...info("/terms", "Terms of Sale", "Terms of sale for orders from Exotic Fresh Fruits LLC: orders, prices, payment, delivery, damaged fruit and wholesale.", "Terms of sale", md(TERMS)), noindex: true });
export const returns = () => info("/returns", "Refund & Return Policy", "Refund and return policy of Exotic Fresh Fruits LLC: damaged or missing fruit is replaced or refunded when you email us within 24 hours of delivery.", "Refund & return policy", md(RETURNS));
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
/** Guides that share the most /fruit/ links with this one (ties: list order); fills up from the list. */
export function relatedGuides(g: { slug: string; body: string }, max = 3) {
  const mine = new Set(linkedFruit(g.body).map((p) => p.slug));
  const scored = GUIDES.filter((x) => x.slug !== g.slug).map((x, i) => ({ x, i, n: linkedFruit(x.body).filter((p) => mine.has(p.slug)).length }));
  return scored.sort((a, b) => b.n - a.n || a.i - b.i).slice(0, max).map((o) => o.x);
}
/** Guides that link to a product page (other than its main guide). */
export const productGuides = (slug: string, max = 3) => GUIDES.filter((g) => g.slug !== PRODUCT_GUIDE[slug] && g.body.includes(`](/fruit/${slug})`)).slice(0, max);
export function guide(slug: string): P | null {
  const g = GUIDE_BY.get(slug); if (!g) return null;
  const more = relatedGuides(g);
  return {
    path: `/guides/${g.slug}`, title: g.title, rawTitle: true, description: g.description, ogType: "article", image: SITE.url + img(g.img),
    jsonLd: [{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, image: SITE.url + img(g.img), datePublished: g.published, dateModified: g.updated ?? g.published, author: { "@type": "Organization", name: SITE.name, url: SITE.url }, publisher: { "@id": `${SITE.url}/#store` }, mainEntityOfPage: `${SITE.url}/guides/${g.slug}` }, crumbLd([["/guides", "Fruit guides"], [`/guides/${g.slug}`, g.title]]), ...(g.faq?.length ? [faqLd(g.faq)] : [])],
    body: `<section class="page-h"><div class="wrap narrow">${crumbs([["/guides", "Fruit guides"], [`/guides/${g.slug}`, g.title]])}<h1 class="h1">${esc(g.title)}</h1><p class="note">Published ${g.published}${g.updated ? ` · Updated ${g.updated}` : ""} · ${SITE.name}</p></div></section>
<section class="sec tight"><div class="wrap narrow prose"><img class="g-hero" src="${img(g.img)}" alt="${esc(imgAlt(g.img))}" width="800" height="600">${md(g.body)}</div></section>${g.faq?.length ? `
<section class="sec tight"><div class="wrap narrow"><h2 class="h2">Questions</h2>${faqHtml(g.faq)}</div></section>` : ""}
<section class="sec sec-cream"><div class="wrap"><h2 class="h2">More fruit guides</h2><div class="gcards">${more.map((x) => `<a class="gcard" href="/guides/${x.slug}"><img src="${img(x.img)}" alt="" width="400" height="300" loading="lazy"><b>${esc(x.title)}</b><small>${esc(x.description)}</small></a>`).join("")}</div></div></section>`,
  };
}

export const notFound = (): P => ({
  path: "/404", title: "Page not found", noindex: true,
  description: "This page could not be found.",
  body: `<section class="page-h"><div class="wrap narrow center"><h1 class="h1">This fruit rolled away.</h1><p class="lead">We couldn't find that page.</p><p><a class="btn btn-mango" href="/shop">Shop fruit</a> <a class="btn btn-line" href="/">Home</a></p></div></section>`,
});

// ---------------- delivery areas (country hubs, states/provinces, cities) ----------------
const DA = "/exotic-fruit-delivery";
/** Products linked in a mini-markdown text, in order of first mention. */
const linkedFruit = (text: string) => [...new Set([...text.matchAll(/\]\(\/fruit\/([a-z0-9-]+)\)/g)].map((m) => m[1]!))].map((s) => BY_SLUG.get(s)).filter((p): p is Product => !!p);
/** Topic guides picked by what a page talks about (keyword → guide), most-mentioned first. */
const TOPIC_GUIDES: [RegExp, string][] = [
  [/juice|smoothie|bubble tea/gi, "wholesale-fruit-for-juice-bars-and-smoothie-shops"],
  [/restaurant|caterer|chef|hotel/gi, "wholesale-exotic-fruit-for-restaurants-and-caterers"],
  [/grocer|supermarket/gi, "how-to-sell-exotic-fruit-in-a-grocery-store"],
  [/lunar new year|tết|tet\b/gi, "lunar-new-year-fruit-gifts"],
  [/office|corporate|clients/gi, "office-fruit-delivery-and-corporate-fruit-gifts"],
  [/gift/gi, "exotic-fruit-gift-box-holiday-guide"],
];
/** 2–3 guides that match a location page: guides for the fruit it names, then topic guides; guides already linked in the text are skipped. */
function areaGuides(text: string, fruit: Product[], max = 3) {
  const linked = new Set([...text.matchAll(/\]\(\/guides\/([a-z0-9-]+)\)/g)].map((m) => m[1]!));
  const fromFruit = fruit.map((p) => PRODUCT_GUIDE[p.slug]).filter((x): x is string => !!x);
  const topics = TOPIC_GUIDES.map(([re, g]) => [g, (text.match(re) ?? []).length] as const).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([g]) => g);
  const picks = [...new Set([...fromFruit.slice(0, 2), ...topics, ...fromFruit.slice(2), "exotic-fruit-season-calendar"])].filter((g) => !linked.has(g));
  return picks.map((g) => GUIDE_BY.get(g)).filter((g) => !!g).slice(0, max);
}
const guideList = (gs: ReturnType<typeof areaGuides>) => gs.map((g) => `- [${g!.title}](/guides/${g!.slug}) — ${g!.description}`).join("\n");
/** Season and origin (from the catalog) of the fruit a location page names; falls back to the best-known exotic fruit. */
const fruitFacts = (fruit: Product[], max = 6) => {
  const list = (fruit.filter((p) => p.cat !== "fruit-boxes").length ? fruit.filter((p) => p.cat !== "fruit-boxes") : ["mangosteen", "rambutan", "dragon-fruit", "lychee", "passion-fruit", "soursop"].map((s) => BY_SLUG.get(s)!)).slice(0, max);
  return list.map((p) => `- **[${p.name}](/fruit/${p.slug}):** ${p.season.charAt(0).toLowerCase() + p.season.slice(1)} · from ${p.origin}`).join("\n");
};
const WHOLESALE_LINES = () => [...new Set(CASES.map((c) => c.name.split(" — ")[0]!.toLowerCase()))].join(", ").replace(/, ([^,]+)$/, " and $1");
/** Boxes named on the page, or the standard starting boxes. */
const areaBoxes = (fruit: Product[]) => {
  const named = fruit.filter((p) => p.cat === "fruit-boxes");
  return (named.length ? named : ["tropical-discovery-box-medium", "exotic-fruit-gift-basket"].map((s) => BY_SLUG.get(s)!)).slice(0, 3);
};
/** Delivery-area links for home, /shop and /wholesale (largest markets first, as ordered in src/locations). */
const TOP_AREAS = ["ohio", "california", "texas", "florida", "new-york", "illinois", "pennsylvania", "georgia", "michigan", "new-jersey", "ontario", "quebec", "british-columbia", "alberta"];
const TOP_CITIES = ["new-york/new-york-city", "california/los-angeles", "texas/houston", "illinois/chicago", "florida/miami", "georgia/atlanta", "ohio/columbus", "ohio/toledo", "ontario/toronto", "british-columbia/vancouver", "quebec/montreal"];
export const areasBlock = (h: string, intro: string) => {
  const regs = TOP_AREAS.map((s) => REGION_BY.get(s)).filter((r): r is Region => !!r);
  const cities = TOP_CITIES.map((k) => CITY_BY.get(k)).filter((c) => !!c);
  return `<h2 class="h2">${esc(h)}</h2><p>${esc(intro)}</p><p><b>States &amp; provinces:</b> ${regs.map((r) => `<a href="${DA}/${r.slug}">${esc(r.name)}</a>`).join(" · ")} · <a href="${DA}">all areas</a></p><p><b>Cities:</b> ${cities.map((c) => `<a href="${DA}/${c!.region}/${c!.slug}">${esc(c!.name)}</a>`).join(" · ")}</p>`;
};
const regionCrumbs = (r: Region): [string, string][] => [[DA, "Delivery areas"], [`${DA}/${r.country === "US" ? "united-states" : "canada"}`, r.country === "US" ? "United States" : "Canada"], [`${DA}/${r.slug}`, r.name]];
const regionFaq = (r: Region): [string, string][] => {
  const top = r.cities.slice(0, 3).join(", ").replace(/, ([^,]+)$/, " and $1");
  const ca = r.country === "CA";
  return [
    [`Do you deliver exotic fruit to ${r.name}?`, ca
      ? `Yes. We deliver home and wholesale orders across ${r.name}, including ${top}. Your emailed quote covers shipping and the paperwork for bringing fresh fruit into Canada. See [ordering from Canada](/canada).`
      : `Yes. We deliver to street addresses across ${r.name}, including ${top}. We can't deliver to P.O. boxes or freight forwarders.`],
    [`How much does delivery to ${r.name} cost?`, ca ? `Shipping is quoted by email after you place your order, based on your address and the size of your order. Within ${PROMISES.replyHours} we send your full total, and nothing is charged before you agree to it.`
      : `Shipping to ${r.name} is free on shop orders, so the total at checkout is what you pay. Wholesale freight is quoted with your order.`],
    [`Can businesses in ${r.name} buy fruit wholesale?`, `Yes. Stores, restaurants, juice bars, caterers and offices in ${r.name} can order by the case or pallet. The minimum wholesale order is ${MIN}, and every order is confirmed by quote. See [wholesale](/wholesale).`],
    ...(ca ? [[`Do I pay in Canadian dollars?`, `Prices are charged in US dollars. Canadian visitors see an approximate Canadian-dollar price next to each item for reference, and your quote explains any customs fees or taxes.`] as [string, string]] : []),
    [`How do I pay for my order?`, `After you order we email the payment details. We accept ${PAY.map((m) => m === "bank" ? "bank transfer" : PAY_LABEL[m]).join(", ").replace(/, ([^,]+)$/, " and $1")}. There's no card checkout on this site.`],
  ];
};
const cityHref = (r: Region, c: string) => { const x = CITY_BY.get(`${r.slug}/${slugify(c)}`); return x ? `[${c}](${DA}/${r.slug}/${x.slug})` : c; };

export function deliveryHub(): P {
  const us = REGIONS.filter((r) => r.country === "US"), ca = REGIONS.filter((r) => r.country === "CA");
  return info(DA, "Exotic Fruit Delivery Areas — US States & Canada", "Where Exotic Fresh Fruits delivers exotic and fresh fruit: every lower-48 US state, Washington DC and every Canadian province and territory. Find your area.", "Exotic fruit delivery areas",
    md(`
We pack exotic and fresh fruit cold at our warehouse in ${PROMISES.shipsFrom} and deliver it to homes and businesses in the lower 48 US states, Washington DC and all of Canada. Pick your state or province for local fruit tips, the cities we deliver to and how ordering works where you live.

## United States
[Exotic fruit delivery across the United States](${DA}/united-states) — ${us.length} areas including Washington DC. Not available: Alaska, Hawaii and P.O. boxes.

${us.map((r) => `- [${r.name}](${DA}/${r.slug})`).join("\n")}

## Canada
[Exotic fruit delivery across Canada](${DA}/canada) — every province and territory, home and wholesale.

${ca.map((r) => `- [${r.name}](${DA}/${r.slug})`).join("\n")}

## Popular cities
${CITIES.map((c) => `[${c.name}](${DA}/${c.region}/${c.slug})`).join(" · ")}

## How it works everywhere
- Place your order online; nothing is charged yet.
- Shipping is free to the lower 48 states and Washington DC. For Canada, we email your total with shipping before you pay.
- Within ${PROMISES.replyHours} we email the payment details.
- Pay by Zelle, Chime, Apple Pay, Cash App or bank transfer and we pack your box cold and ship it.

Read [how to order and pay](/how-to-order), [delivery details](/shipping) or browse [all exotic fruit](/shop/exotic-fruit).`), { jsonLd: [{ "@context": "https://schema.org", "@type": "ItemList", name: "Delivery areas", itemListElement: REGIONS.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}${DA}/${r.slug}`, name: r.name })) }] });
}

export function countryHub(slug: string): P | null {
  const c = COUNTRIES.find((x) => x.slug === slug); if (!c) return null;
  const regs = REGIONS.filter((r) => r.country === c.code);
  const path = `${DA}/${c.slug}`;
  return {
    path, title: c.title, rawTitle: true, description: c.description,
    jsonLd: [crumbLd([[DA, "Delivery areas"], [path, c.name]]), { "@context": "https://schema.org", "@type": "ItemList", name: `Exotic fruit delivery in ${c.name}`, itemListElement: regs.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}${DA}/${r.slug}`, name: r.name })) }],
    body: `<section class="page-h"><div class="wrap narrow">${crumbs([[DA, "Delivery areas"], [path, c.name]])}<h1 class="h1">${esc(c.h1)}</h1></div></section>
<section class="sec tight"><div class="wrap narrow prose">${md(c.body)}${md(`## ${c.code === "US" ? "States" : "Provinces and territories"} we deliver to\n${regs.map((r) => `- [${r.name}](${DA}/${r.slug}) — ${r.cities.slice(0, 4).join(", ")}`).join("\n")}`)}</div></section>`,
  };
}

export function region(slug: string): P | null {
  const r = REGION_BY.get(slug); if (!r) return null;
  const path = `${DA}/${r.slug}`, faq = regionFaq(r), cr = regionCrumbs(r), fruit = linkedFruit(r.body);
  const title = `Exotic Fruit Delivery in ${r.name}`;
  return {
    path, title: title.length <= 65 ? title : `Exotic Fruit Delivery ${r.short ?? r.name}`, rawTitle: true, image: SITE.url + img(r.img ?? "market"),
    description: r.description,
    jsonLd: [crumbLd(cr), faqLd(faq)],
    body: `<section class="page-h"><div class="wrap narrow">${crumbs(cr)}<h1 class="h1">${esc(title)}</h1><p class="lead">${esc(r.lead)}</p></div></section>
<section class="sec tight"><div class="wrap narrow prose"><img class="g-hero" src="${img(r.img ?? "market")}" alt="${esc(imgAlt(r.img ?? "market"))}" width="800" height="600">${md(r.body)}
${md(`## Cities we deliver to in ${r.name}
We deliver to street addresses in every part of ${r.name}${r.country === "US" ? " (no P.O. boxes)" : ""}, including:
${r.cities.map((c) => `- ${cityHref(r, c)}`).join("\n")}

## Season and origin of the fruit above
Our supply follows the harvest in each growing region, so availability changes through the year:
${fruitFacts(fruit)}

Every other fruit and its best months: [exotic fruit season calendar](/guides/exotic-fruit-season-calendar) · [all exotic fruit](/shop/exotic-fruit).

## Fruit boxes and wholesale for ${r.name}
${areaBoxes(fruit).map((p) => `- **[${p.name}](/fruit/${p.slug}):** ${p.pack}.`).join("\n")}
- **Wholesale:** ${WHOLESALE_LINES()} by the case or pallet, plus exotic fruit and [frozen pulp](/shop/frozen-fruit) on request — minimum ${MIN}, refrigerated freight from ${PROMISES.shipsFrom}. See [wholesale](/wholesale).

${r.country === "US"
  ? `**Service in ${r.name}:** ${r.code === "DC" ? "Washington DC is" : `${r.name} is`} part of our lower-48 + DC service area. We deliver to street addresses only — no P.O. boxes, freight forwarders or parcel lockers — and we can't ship to Alaska or Hawaii.`
  : `**Service in ${r.name}:** full service for homes and businesses, like everywhere in Canada. Your quote covers shipping and the paperwork for bringing fresh fruit into Canada; if a fruit can't cross the border at that time, we tell you before you pay. Trade buyers: tell us if you hold a Safe Food for Canadians licence or use a customs broker.`}

## Guides for ${r.name} fruit buyers
${guideList(areaGuides(r.body, fruit))}

## How ordering works from ${r.name}
- Add fruit, boxes or gift baskets to your cart and place the order — no payment yet.
${r.country === "US" ? `- Shipping to ${r.name} is free on shop orders. Within ${PROMISES.replyHours} we email the payment details.` : `- Within ${PROMISES.replyHours} we email your final total, including shipping to your address in Canada.`}
- Pay by Zelle, Chime, Apple Pay, Cash App or bank transfer. Your fruit is packed cold in ${PROMISES.shipsFrom} and shipped.
${r.country === "CA" ? `\nPrices are charged in US dollars with an approximate Canadian-dollar price shown for reference. Read [ordering from Canada](/canada) for import details.` : ""}

More: [how to order and pay](/how-to-order) · [delivery details](/shipping) · [all delivery areas](${DA})`)}
<h2>${esc(r.name)} delivery questions</h2>${faqHtml(faq)}</div></section>
${nearby(r)}`,
  };
}

const nearby = (r: Region) => {
  const n = (r.near ?? []).map((s) => REGION_BY.get(s)).filter((x): x is Region => !!x);
  return n.length ? `<section class="sec sec-cream"><div class="wrap narrow"><h2 class="h2">Nearby delivery areas</h2><p>${n.map((x) => `<a href="${DA}/${x.slug}">${esc(x.name)}</a>`).join(" · ")}</p></div></section>` : "";
};

export function city(regionSlug: string, slug: string): P | null {
  const c = CITY_BY.get(`${regionSlug}/${slug}`); if (!c) return null;
  const r = REGION_BY.get(c.region)!;
  const path = `${DA}/${r.slug}/${c.slug}`, cr: [string, string][] = [...regionCrumbs(r), [path, c.name]];
  const faq = [...(c.faq ?? []), ...regionFaq({ ...r, name: c.name, cities: [c.name, ...(c.areas ?? [])] }).slice(0, 3)];
  const cityFruit = linkedFruit(c.body), siblings = CITIES.filter((x) => x.region === r.slug && x.slug !== c.slug);
  const gift = CITY_GIFTS[`${c.region}/${c.slug}`];
  const title = c.title ?? `Exotic Fruit Delivery in ${c.name}${c.name.length < 18 ? `, ${r.code}` : ""}`;
  return {
    path, title, rawTitle: true, description: c.description, image: SITE.url + img(c.img ?? r.img ?? "market"),
    jsonLd: [crumbLd(cr), faqLd(faq)],
    body: `<section class="page-h"><div class="wrap narrow">${crumbs(cr)}<h1 class="h1">${esc(title)}</h1><p class="lead">${esc(c.lead)}</p></div></section>
<section class="sec tight"><div class="wrap narrow prose"><img class="g-hero" src="${img(c.img ?? r.img ?? "market")}" alt="${esc(imgAlt(c.img ?? r.img ?? "market"))}" width="800" height="600">${md(c.body)}
${gift ? md(`## A fruit gift idea for ${c.name}\n${gift}`) : ""}
${md(`## Ordering from ${c.name}
${r.country === "US" ? `Shipping to ${c.name} is free on shop orders. Place your order online and we email the payment details within ${PROMISES.replyHours}.` : `Place your order online, and within ${PROMISES.replyHours} we email your total, including shipping to your ${c.name} address.`} Pay by Zelle, Chime, Apple Pay, Cash App or bank transfer, and we pack your fruit cold in ${PROMISES.shipsFrom}. Start with [exotic fruit](/shop/exotic-fruit), [fruit boxes and gift baskets](/shop/fruit-boxes) or [wholesale by the case](/wholesale).

${cityFruit.length ? `## Season and origin of the fruit above
${fruitFacts(cityFruit, 5)}

` : ""}## Guides for ${c.name} fruit buyers
${guideList(areaGuides(c.body, cityFruit))}

More about delivery across [${r.name}](${DA}/${r.slug})${siblings.length ? `, and other ${r.name} cities: ${siblings.map((x) => `[${x.name}](${DA}/${r.slug}/${x.slug})`).join(" · ")}` : ""}.`)}
<h2>${esc(c.name)} delivery questions</h2>${faqHtml(faq)}</div></section>
${nearby(r)}`,
  };
}
