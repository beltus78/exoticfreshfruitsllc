import { esc } from "./html";
import { PROMISES, SITE, addressLine } from "./site";

/** Tiny markdown: ## / ### headings, "- " lists, "1. " numbered lists, blank-line paragraphs, **bold**, [text](/link). */
export function md(src: string) {
  const inline = (s: string) =>
    esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, t, h) => `<a href="${h}">${t}</a>`);
  const out: string[] = [];
  let list: string[] = [];
  let ordered = false;
  const flush = () => { if (list.length) { const tag = ordered ? "ol" : "ul"; out.push(`<${tag}>${list.map((l) => `<li>${inline(l)}</li>`).join("")}</${tag}>`); list = []; } };
  let para: string[] = [];
  const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(" "))}</p>`); para = []; } };
  for (const block of src.trim().split(/\n\s*\n/)) {
    for (const line of block.split("\n")) {
      const t = line.trim();
      if (t.startsWith("- ")) { flushP(); if (ordered) flush(); ordered = false; list.push(t.slice(2)); continue; }
      const num = /^\d+\. (.+)$/.exec(t);
      if (num) { flushP(); if (!ordered) flush(); ordered = true; list.push(num[1] ?? ""); continue; }
      flush();
      // ![alt](/img/name.webp) alone on a line = a picture
      const pic = /^!\[([^\]]*)\]\((\/img\/[^)\s]+)\)$/.exec(t);
      if (pic) { flushP(); out.push(`<img class="md-img" src="${pic[2]}" alt="${esc(pic[1])}" width="800" height="600" loading="lazy">`); continue; }
      if (t.startsWith("### ")) { flushP(); out.push(`<h3>${inline(t.slice(4))}</h3>`); }
      else if (t.startsWith("## ")) { flushP(); out.push(`<h2>${inline(t.slice(3))}</h2>`); }
      else if (t) para.push(t);
    }
    flush(); flushP();
  }
  return out.join("\n");
}

export const FAQ: [string, string][] = [
  ["Where do you deliver?", `Home delivery goes to the lower 48 US states, Washington DC and every Canadian province and territory we can reach by courier. We don't deliver to Alaska, Hawaii or P.O. boxes. Wholesale orders ship by refrigerated freight across the US and Canada.`],
  ["How much is shipping?", `Shipping is free on shop orders to the lower 48 US states and Washington DC, so the total in your cart is what you pay. For Canada, shipping depends on where you are and how much you order: within ${PROMISES.replyHours} we email your total with shipping, and you decide before paying anything. Wholesale freight is quoted with your order.`],
  ["How is the fruit kept fresh?", `Orders are packed in insulated boxes with cold packs at our warehouse in ${PROMISES.shipsFrom} and ${PROMISES.shipping}.`],
  ["How do I pay?", `We accept Zelle, Chime, Apple Pay, Cash App and bank transfer. After you order we email the payment details. Your fruit ships once payment arrives. We never ask for card numbers on this site.`],
  ["Can I order from Canada?", `Yes. Exotic Fresh Fruits ships both home and wholesale orders to Canada. Prices are in US dollars (we show an approximate CAD price for reference). Your quote includes shipping and the import paperwork for fresh produce. See [ordering from Canada](/canada).`],
  ["Do you sell wholesale?", `Yes — grocery stores, restaurants, juice bars, caterers, hotels and resellers can buy by the case or pallet. The minimum wholesale order is $${PROMISES.wholesaleMinUsd.toLocaleString("en-US")}. See [wholesale](/wholesale) for case prices and the quote form.`],
  ["Why do prices say \"from\" on wholesale?", `Produce prices move with the season, the origin and the quality grade. The case price shown is where prices start; we confirm the exact price in your quote before you pay.`],
  ["What if fruit arrives damaged?", `Email us at ${SITE.email} within 24 hours of delivery with your order number and photos of the box and the fruit. We'll make it right with a replacement or a refund for the affected items. See our [refund and return policy](/returns).`],
  ["Is exotic fruit ripe when it arrives?", `Some fruit arrives ready to eat (berries, lychee, mangosteen, rambutan). Others — like papaya, soursop, mangoes and bananas — are shipped slightly firm so they survive the trip and finish ripening in your kitchen. Each product page explains how to tell when it's ready.`],
  ["Can I send fruit as a gift?", `Yes. Choose any fruit box or gift basket, enter the recipient's address at checkout and add a gift message.`],
];

export const TERMS = `
## Who we are
This website is operated by ${SITE.company}, ${addressLine()}, USA. Email: ${SITE.email}.

## Orders and prices
Prices are in US dollars. Placing an order is a request to buy: within ${PROMISES.replyHours} we email you the payment details, and the order is confirmed when you pay. For US shop orders, shipping is free and the total is the one shown at checkout. For Canada, our email gives the final total including shipping, for you to accept before paying. Fresh produce prices and availability change with the season; if an item is unavailable we will tell you before you pay and offer a substitute or remove it.

## Payment
We accept Zelle, Chime, Apple Pay, Cash App and bank transfer (ACH or wire). Payment details are sent only by email from ${SITE.email}. Orders are held for ${PROMISES.holdHours} hours while payment arrives.

## Delivery
We deliver to the lower 48 US states, Washington DC and Canada. Shipping is free on shop orders to the lower 48 states and Washington DC. Shipping to Canada and wholesale freight are quoted. Risk passes to you on delivery. Please make sure someone can bring the box inside promptly — fresh fruit should not be left outside in heat or frost.

## Damaged or missing fruit
Contact us within 24 hours of delivery with photos. We replace or refund affected items. Because fruit is perishable, we can't accept returns of fruit that arrived in good condition. See the full [refund and return policy](/returns).

## Wholesale
Wholesale orders have a minimum value of $${PROMISES.wholesaleMinUsd.toLocaleString("en-US")}. Case prices shown on the website are starting prices; the price, pack, count and delivery date in your written quote apply. Canadian wholesale buyers are responsible for import requirements agreed in the quote.

## Contact
Questions about these terms: ${SITE.email}.`;

/** Refund & return policy (/returns). Same rules as TERMS "Damaged or missing fruit" — change both together. */
export const RETURNS = `
This policy covers orders placed with ${SITE.company} for delivery in the United States and Canada.

## In short
- **Damaged or missing fruit:** we replace or refund the affected items. Email us within 24 hours of delivery.
- **Fruit that arrived in good condition:** it can't be returned, because fresh fruit is perishable.
- **Before you pay:** you can cancel at no cost.

## Damaged or missing fruit
1. Email [${SITE.email}](mailto:${SITE.email}) within 24 hours of delivery.
2. Include your order number, photos of the box and photos of the fruit. If something is missing, tell us which items.
3. We replace or refund the affected items.

Please open your box as soon as it arrives, so you can check the fruit in time.

## Returns
Fresh fruit is perishable, so we don't accept returns of fruit that arrived in good condition. Some fruit, such as papaya, soursop and mangoes, is shipped slightly firm and finishes ripening at home. That is normal and not damage. Each product page explains how to tell when the fruit is ready.

## Cancelling an order
Placing an order doesn't charge you. We email the payment details (and, for Canada, your total with shipping), and the order is confirmed only when you pay. If you change your mind before paying, email us or simply don't pay, and you owe nothing. Orders are held for ${PROMISES.holdHours} hours while payment arrives.

## Unavailable items
If an item turns out to be unavailable, we tell you before you pay and offer a substitute or remove it from your order.

## Contact
${SITE.company}, ${addressLine()}, USA. Email: [${SITE.email}](mailto:${SITE.email}). Hours: ${SITE.hours}. See also our [terms of sale](/terms) and [delivery details](/shipping).`;

export const PRIVACY = `
## What we collect
When you order or contact us we collect your name, email, phone number and delivery address, and the details of your order or request.

## Why
Only to quote, deliver and support your order, answer your messages and keep the records the law requires. We don't sell your data.

## Where it is stored
Order data is stored securely with our hosting provider (Cloudflare) and in our email account. We keep order records for as long as tax and accounting rules require.

## Your choices
Email ${SITE.email} to see, correct or delete your data.

## Cookies
We use one small cookie to remember whether you want prices in USD or CAD, and your browser's local storage for your cart. We also use Google Analytics, which sets its own cookies, to count visits and see which pages are useful. No advertising cookies.`;
