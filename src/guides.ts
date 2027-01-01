// Fruit guides — served at /guides/<slug>.
// FORMAT for new guides (SEO task): append an object to GUIDES with a unique kebab-case slug,
// title ≤ 65 chars, description 110–160 chars, published "YYYY-MM-DD", img = a file name in public/img (no extension),
// body in mini-markdown: "## " / "### " headings, "- " lists, **bold**, [text](/internal-link). American English.
// Link real pages only: /shop, /shop/<cat>, /fruit/<slug>, /wholesale, /shipping, /canada, /how-to-order, /faq, /guides/<slug>.
// Never: invented statistics, health/cure claims, prices in guide text, promises beyond src/site.ts PROMISES.

import { FRUIT_GUIDES } from "./guides-fruit";
import { TRADE_GUIDES } from "./guides-trade";

// Optional `faq`: [question, answer] pairs shown as a "Questions" block under the body, with FAQPage schema.
export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; img: string; body: string; faq?: [string, string][] };

export const GUIDES: Guide[] = [
  {
    slug: "what-is-mangosteen-and-how-to-eat-it",
    title: "What Is Mangosteen Fruit? Taste, How to Eat It & How to Pick One",
    description: "Mangosteen fruit explained: what it tastes like, how to open and eat mangosteens step by step, how to choose a ripe one, when it's in season and where to buy.",
    published: "2026-12-04",
    updated: "2026-12-30",
    img: "mangosteen",
    body: `
Mangosteen is a small, round tropical fruit with a thick purple shell and a green cap. Inside are soft, snow-white segments arranged like the cloves of a garlic bulb. It is often called the "queen of fruits", and once you open a few mangosteens and taste them it's easy to see why. This guide covers the taste, how to open and eat one, how to choose good fruit, when it's in season and how to get fresh mangosteens delivered.

Sometimes spelled mongosteen, mangostine, mangustine, mangostien or mangostein, it is the same fruit; it is **măng cụt** in Vietnamese and **manggis** in Malay and Indonesian.

## Buy fresh mangosteens
- **[Fresh mangosteen, 1 lb pack](/fruit/mangosteen)** (about 6–8 fruits) — the easiest way to try it.
- **[Mangosteen box (bulk)](/fruit/mangosteen-box)** — a full box for a family, a party or a gift; we confirm the weight with your quote.
- **[Tropical discovery boxes](/shop/fruit-boxes)** — mangosteen together with rambutan, dragon fruit, passion fruit and other seasonal fruit.

Every order is packed cold in Perrysburg, Ohio. We deliver to street addresses in the lower 48 US states, Washington DC and across Canada (no Alaska, Hawaii or P.O. boxes). US shipping is free, and shipping to Canada is quoted by email before you pay — see [how ordering works](/how-to-order).

## What does mangosteen taste like?
Mangosteen tastes sweet and gently tangy, with notes of peach, lychee, pineapple and a hint of vanilla. The white segments are soft and very juicy, so they melt in your mouth rather than crunch. A ripe mangosteen is clearly sweet but never heavy or sugary, because a light, fresh acidity balances it.

### Is mangosteen sweet?
Yes. A ripe mangosteen is clearly sweet, balanced by a light, fresh acidity, so it never tastes sugary or heavy. Fruit that tastes sharp or sour was usually picked too early; fruit with dry, yellowish or translucent segments is past its best.

### Mangosteen vs lychee and longan
If you like lychee or longan you will probably love mangosteen. All three have white, juicy flesh, but mangosteen is softer and more delicate, with more tang and a peachy note. Lychee is more floral and longan milder and muskier — see [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan) for a side-by-side.

## How to open and eat a mangosteen
1. **Rinse and dry the fruit,** then set it on a plate with the green cap facing up.
2. **Score the shell:** run a small knife around the middle of the fruit, cutting only through the purple rind — about as deep as the rind is thick — not into the white flesh.
3. **Twist:** hold the top and bottom halves and twist them in opposite directions. The top lifts off like a lid.
4. **Eat the white segments:** lift them out with your fingers or a small fork, or eat them straight from the bottom half of the shell like a cup.
5. **Watch for seeds:** the larger segments usually hold a firm seed. Eat the soft flesh around it and leave the seed on the plate.

No knife? Hold the fruit in both hands and press the shell with your thumbs until it cracks, then pull it apart.

Don't eat the purple rind — it is tough and very bitter. Its juice also stains fabric, wooden boards and countertops, so open mangosteens over a plate. If one segment is stained with sticky yellow resin, skip it: the resin tastes bitter, while the rest of the fruit is fine.

### Ways to enjoy mangosteen
Mangosteen is at its best fresh and lightly chilled, eaten on its own. It is also lovely:
- in a fruit salad with mango, pineapple and [rambutan](/fruit/rambutan),
- spooned over yogurt, ice cream or panna cotta,
- blended into a smoothie or sorbet (take the seeds out first),
- dropped into sparkling water or a cocktail instead of lychee.

Its flavor is delicate, so keep other ingredients light — strong flavors hide it.

## How to choose mangosteens
Use this quick checklist at the store or when your box arrives:
- **Color:** a deep, even dark purple shell. Green or reddish-pink patches mean the fruit was picked very young.
- **Cap:** green and fresh-looking, not dry and brown.
- **Feel:** the shell gives slightly when you press it gently. Rock-hard fruit is usually old and dried out inside.
- **Surface:** a few scuffs or a small drip of yellow resin on the outside are normal; deep cracks, soft wet spots or mold are not.
- **Weight:** heavier fruit for its size tends to be juicier.

Fun fact: count the petal-like bumps on the bottom of the fruit — the number usually matches the number of white segments inside.

### How to tell if a mangosteen is bad
A mangosteen has gone bad if the shell is rock-hard and won't give at all, if it is cracked and leaking, or if it smells sour or fermented. Inside, good segments are bright white and juicy; brown, glassy-looking or dry segments mean the fruit is past its best.

## When is mangosteen in season?
Mangosteen is a seasonal fruit, and the supply moves around the world during the year:
- **Thailand and Southeast Asia:** the main harvest runs roughly from late spring through summer.
- **Mexico, Central America and Puerto Rico:** fruit comes mostly in summer and fall.
- **Winter and early spring:** supply is smaller, so availability can change from week to week.

That is why our [mangosteen](/fruit/mangosteen) is sourced from Thailand, Mexico or Puerto Rico depending on the time of year, with the best supply from spring to fall. If it is out of stock, a [tropical discovery box](/shop/fruit-boxes) is a good way to try other exotic fruit in the meantime. Our [exotic fruit season calendar](/guides/exotic-fruit-season-calendar) shows when other tropical fruit is at its best.

## How long does mangosteen keep?
Eat mangosteens within three or four days. Keep them at room temperature for a day or two, or refrigerate them to slow them down. Don't freeze whole fruit — the shell hardens and the flesh turns mushy. More tips are in [how to store and ripen tropical fruit](/guides/how-to-store-and-ripen-tropical-fruit).

## Where does mangosteen come from?
Mangosteen grows in hot, humid places: Thailand, Indonesia, Malaysia, the Philippines, and closer to home in Puerto Rico, Mexico and Central America. The trees take years to fruit, which is one reason the fruit is special.

## Order mangosteen online
Ready to taste the queen of fruits? Order [fresh mangosteen](/fruit/mangosteen) by the pound or a full [mangosteen box](/fruit/mangosteen-box), or browse all [exotic and tropical fruit](/shop/exotic-fruit). Buying for a shop, restaurant or juice bar? Ask for a [wholesale quote](/wholesale). New to exotic fruit? Read [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan) next.`,
    faq: [
      ["Is mangosteen sweet?", "Yes. A ripe mangosteen is sweet with a light, fresh tang, and tastes of peach, lychee and a little vanilla. Sour fruit was usually picked too early."],
      ["Can you eat the mangosteen rind or seeds?", "No. The purple rind is tough and very bitter, and its juice stains. Eat only the white segments and leave the firm seeds that sit in the larger segments."],
      ["When is mangosteen season?", "Thai mangosteen is mainly harvested from late spring through summer; Mexican, Central American and Puerto Rican fruit comes mostly in summer and fall. Winter supply is smaller and changes week to week."],
      ["How do you know if a mangosteen is ripe?", "Look for a deep, even purple shell and a fresh green cap, and press gently: a ripe mangosteen gives slightly. A rock-hard shell usually means the fruit is old and dry inside."],
      ["Do you deliver mangosteen to my state or to Canada?", "We deliver to street addresses in the lower 48 US states, Washington DC and across Canada, packed cold in Ohio. We can't ship to Alaska, Hawaii or P.O. boxes. US shipping is free, and shipping to Canada is quoted by email before you pay."],
    ],
  },
  {
    slug: "rambutan-vs-lychee-vs-longan",
    title: "Rambutan vs Lychee vs Longan: What's the Difference?",
    description: "Rambutan, lychee and longan are cousins with sweet white flesh. Compare how they look, taste and peel, and which one to try first.",
    published: "2026-12-04",
    img: "rambutan",
    body: `
Rambutan, lychee and longan all belong to the soapberry family. They share the same idea — a thin shell, sweet translucent flesh and a single seed — but each one has its own personality.

## Rambutan
- **Looks:** bright red (sometimes yellow) with soft green-tipped "hairs".
- **Taste:** sweet and creamy, a little less perfumed than lychee.
- **Texture:** firm, grape-like bite. The flesh can cling to the seed.
- **How to peel:** nick the skin with a thumbnail or small knife and squeeze the fruit out.

## Lychee
- **Looks:** pink-red shell with a bumpy, leathery texture.
- **Taste:** the most perfumed of the three — sweet with a floral, rose-like aroma.
- **Texture:** crisp and very juicy.
- **How to peel:** press the shell and it cracks; peel it off like an egg.

## Longan
- **Looks:** small, round and tan, often sold on the branch.
- **Taste:** sweet and musky, milder than lychee with a hint of caramel.
- **Texture:** juicy with a slightly firmer bite.
- **How to peel:** pinch the thin shell to crack it — the fruit pops out.

## Which one should I try first?
If you like strong floral flavors, start with [lychee](/fruit/lychee). If you like milder, creamier fruit, choose [rambutan](/fruit/rambutan). For an easy snack you can eat by the handful, pick [longan](/fruit/longan). Better still, order all three, or a [tropical discovery box](/shop/fruit-boxes), and compare.

## Storage
All three keep best in the fridge in a bag and taste best within a few days. The shells darken quickly, but the fruit inside stays fresh longer than it looks.

## Don't eat the seeds
Eat the flesh only. The seeds and the shells of all three fruits are not eaten.`,
  },
  {
    slug: "how-to-tell-if-dragon-fruit-is-ripe",
    title: "How to Tell If a Dragon Fruit Is Ripe (and How to Cut It)",
    description: "Learn how to pick a ripe dragon fruit by color, feel and leaves, how to cut and eat it, and the difference between white, red and yellow pitaya.",
    published: "2026-12-04",
    updated: "2026-12-09",
    img: "dragon-fruit",
    body: `
Dragon fruit — also called pitaya or pitahaya — is the fruit of a climbing cactus. The bright pink skin with green "scales" looks dramatic, but picking a good one is simple once you know what to look for.

## Signs a dragon fruit is ripe
- **Color:** the skin is bright and even. Lots of dark blotches mean it's past its best.
- **Feel:** it gives slightly when you press it, like a ripe avocado or kiwi. Rock-hard fruit is not ready; mushy fruit is overripe.
- **Leaves:** the tips of the green scales start to dry and brown a little. Completely shriveled scales mean an old fruit.

An under-ripe dragon fruit will soften at room temperature over a day or two.

## Dragon fruit ripeness chart
- **Not ready:** dull or greenish skin, very firm, bright green scales. Leave it at room temperature for a day or two.
- **Ripe:** bright, even pink (or yellow) skin, gives slightly to gentle pressure, scale tips just starting to dry. Eat now or refrigerate.
- **Very ripe:** softer, a few small dark spots, scales drier. Eat today — great for smoothies.
- **Gone bad:** see the signs below.

## How to tell if a dragon fruit is bad
- The skin has large brown or black patches, or it is wrinkled and shriveled.
- It feels mushy, or the skin breaks when you press it.
- It smells sour, fermented or moldy instead of fresh and faintly sweet.
- Inside, the flesh is brown, gray, slimy or watery instead of white, magenta or pink. If the flesh looks dull and tastes off, throw it out.
- There is any mold on the skin or flesh.

When in doubt, leave it out — dragon fruit is mild, so a bad one is easy to taste.

## How to cut a dragon fruit
- Cut it in half lengthwise with a sharp knife.
- Scoop out the flesh with a spoon, like a kiwi — or cut the halves into wedges and peel back the skin.
- Cube it for fruit salad, freeze it for smoothies, or eat it straight from the skin.

The small black seeds are edible, like kiwi seeds. The skin is not eaten.

## White, red or yellow?
- **White-fleshed (pink skin):** the most common. Mild, refreshing and lightly sweet.
- **Red-fleshed (pink skin):** deeper flavor and a stunning magenta color that stains.
- **Yellow (yellow skin, white flesh):** usually the sweetest of the three.

### How to tell if yellow dragon fruit is ripe
Yellow dragon fruit is smaller, with bumps instead of big scales. It is ripe when the skin is a deep, even golden yellow with no green left, the fruit gives slightly when pressed. Green-tinged yellow fruit needs a few more days at room temperature.

## How to store dragon fruit
Keep ripe dragon fruit in the fridge and eat it within a few days. Wrap cut fruit tightly and eat it within a day.

[Order dragon fruit](/fruit/dragon-fruit), browse all [exotic fruit](/shop/exotic-fruit), or try it in a [tropical discovery box](/shop/fruit-boxes). Curious about other tropical fruit? Read [what mangosteen tastes like](/guides/what-is-mangosteen-and-how-to-eat-it).`,
  },
  {
    slug: "wholesale-produce-case-sizes-and-pallet-counts",
    title: "Wholesale Produce Case Sizes & Pallet Counts Explained",
    description: "A buyer's guide to wholesale fruit packs: 40 lb banana boxes, 8×1 lb strawberry flats, 7/10 bushel citrus and how many cases fit on a pallet.",
    published: "2026-12-04",
    img: "banana",
    body: `
Buying fruit wholesale means buying by the case — and every fruit has its own standard pack. Knowing the packs makes it easier to compare quotes and plan how much shelf and cooler space you need.

## Common case sizes
- **Bananas:** a 40 lb box. Sold green (to ripen in your own room or store) or yellow (already ripened).
- **Strawberries:** a flat of 8 × 1 lb clamshells.
- **Blueberries and blackberries:** a flat of 12 × 6 oz clamshells.
- **Lemons and oranges:** a 7/10-bushel carton, the standard citrus carton. Fruit is sold by count — the number of fruits in the carton — so a higher count means smaller fruit.
- **Limes:** commonly a 35 lb (about 16 kg) carton.
- **Cantaloupes:** half-carton or full carton, sold by count.
- **Apples:** cartons of loose fruit, or 12 × 3 lb bags for retail shelves.
- **Mangoes:** flat single-layer boxes; the count depends on the size grade.
- **Kiwifruit:** volume-fill boxes (about 9 kg / 20 lb) or single-layer trays.

## How many cases fit on a pallet?
Pallet counts depend on the box and how it is stacked. As a guide, on our [wholesale list](/wholesale):
- Bananas: about 48 boxes per pallet.
- Strawberries: about 120 flats per pallet.
- Oranges and limes: about 50 cartons per pallet.
- Lemons: about 48 cartons per pallet.
- Cantaloupes and apples: about 60 cases per pallet.

A full pallet of one fruit is the most cost-effective way to buy. Mixed pallets work well for smaller stores and restaurants that need variety.

## Why wholesale fruit prices change
Produce is priced by the market. The same case can cost more at the start of a season, during bad weather in the growing region, or for a premium grade. That's why we show "from" prices per case and confirm the exact price in a written quote.

## Ordering wholesale from Exotic Fresh Fruits
Our minimum wholesale order is $1,000. Choose your cases on the [wholesale page](/wholesale), send the quote request, and we reply with prices, availability and a delivery date for anywhere in the US or Canada. Canadian buyers: see [ordering from Canada](/canada).`,
  },
  {
    slug: "exotic-fruit-gift-box-holiday-guide",
    title: "Exotic Fruit Gifts: How to Choose & Send a Fruit Gift Box",
    description: "Exotic fruit gifts for holidays, New Year, Lunar New Year, thank-yous and clients: which box or basket to choose, fruits that travel well and how to send one.",
    published: "2026-12-04",
    updated: "2026-12-25",
    img: "basket",
    body: `
A box of exotic fruit is one of the few gifts nobody already owns. It's colorful, it gets opened the day it arrives, and it usually starts a conversation: "What is this purple one, and how do I eat it?" This guide helps you choose the right exotic fruit gift for the person and the occasion, pick fruit that travels well, write the gift message and place the order so the box reaches the right door.

## Exotic fruit gifts at a glance
- **[Exotic fruit gift basket](/fruit/exotic-fruit-gift-basket):** hand-packed in a reusable basket, the classic gift to set on a table. The **[large basket](/fruit/exotic-fruit-gift-basket-large)** suits a family gathering or a host.
- **[Deluxe exotic collection](/fruit/deluxe-exotic-collection):** 25 or more varieties, including premium fruit — the once-a-year gift for parents, a mentor or your best client.
- **[Tropical discovery boxes](/shop/fruit-boxes):** a seasonal mix in three sizes, for recipients who love trying new food.
- **[Corporate exotic fruit gift boxes](/fruit/corporate-fruit-gift-boxes):** one gift sent to many clients or staff, priced by quote, with your message on every card.
- **[Custom holiday gift box](/fruit/holiday-exotic-fruit-gift-box):** built to order around an occasion or a favorite fruit, priced by quote.

**Choosing a date?** Order well before the day you have in mind and write the date in the order notes. Our reply with your total tells you when we can ship, before you pay anything — so you can adjust if the timing doesn't work. We don't promise delivery on a specific day.

## Why exotic fruit makes a good gift
Most fruit gifts are pears, apples and oranges. They're lovely, but familiar. An exotic fruit box brings something the recipient probably can't find at their local store — mangosteen, rambutan, dragon fruit, passion fruit, lychee and other tropical fruit — packed together in one box.

It also works for people who are hard to shop for:
- **The person who has everything.** Fruit is enjoyed, not stored in a closet.
- **Food lovers and home cooks.** Passion fruit, guava and star fruit turn an ordinary dessert into a special one.
- **Families with kids.** Peeling a rambutan or scooping out a dragon fruit is an activity as much as a snack.
- **Clients and teams.** A large box or basket can be shared around an office.

## Which exotic fruit gift for which occasion?
- **Christmas and holiday hosting:** the [gift basket](/fruit/exotic-fruit-gift-basket) looks festive on arrival; the large basket feeds a whole gathering.
- **New Year's parties:** a [large discovery box](/fruit/tropical-discovery-box-large) gives guests a fruit platter nobody has seen before.
- **Lunar New Year (February 6 in 2027):** fruit is a traditional gift for parents and elders. Ask for a [custom box](/fruit/holiday-exotic-fruit-gift-box) built around oranges, longan or dragon fruit, and read our [Lunar New Year fruit gift guide](/guides/lunar-new-year-fruit-gifts) for what each fruit means.
- **Valentine's Day and anniversaries:** a [small discovery box](/fruit/tropical-discovery-box-small) for two, with dragon fruit, passion fruit and something new to share.
- **Thank-you, get-well and "thinking of you":** the [gift basket](/fruit/exotic-fruit-gift-basket) — easy to enjoy without any cooking. Keep the message warm and simple.
- **Clients, staff and events:** [corporate gift boxes](/fruit/corporate-fruit-gift-boxes); see also our guide to [office fruit and corporate fruit gifts](/guides/office-fruit-delivery-and-corporate-fruit-gifts).

## Box or basket: which should you send?
### Tropical discovery boxes
A discovery box is a seasonal mix chosen for variety — the best pick when the goal is tasting as many new fruits as possible.
- **[Small](/fruit/tropical-discovery-box-small):** a first taste of the tropics for one person or a couple.
- **[Medium](/fruit/tropical-discovery-box-medium):** enough to share with a family.
- **[Large](/fruit/tropical-discovery-box-large):** the full tour, for parties, offices and fruit fans.

### Gift baskets
A gift basket is hand-packed to look good the moment it's opened, with your gift message inside. Choose it when presentation matters most.

**A quick rule:** a box for someone curious about food, a basket for someone who will put it on display, the [deluxe collection](/fruit/deluxe-exotic-collection) when you want the gift to be remembered.

## Fruits that travel well in winter
Every box is packed in insulated packaging with cold packs, but some fruits handle a winter trip better than others:
- **Dragon fruit:** a thick skin protects the flesh. A ripe one gives slightly to a gentle press — see [how to tell if dragon fruit is ripe](/guides/how-to-tell-if-dragon-fruit-is-ripe).
- **Passion fruit:** the hard shell is built for travel, and wrinkles mean it's ready, not damaged.
- **Rambutan, lychee and longan:** small, sturdy and fun to peel. Share [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan) with a first-timer.
- **Mangosteen:** the "queen of fruits" is a natural centerpiece — see [how to eat mangosteen](/guides/what-is-mangosteen-and-how-to-eat-it).
- **Papaya, soursop and mangoes:** often packed slightly underripe so they finish ripening on the counter. Say so in your message so nobody cuts them too early.

Large or strong-smelling fruit such as durian and jackfruit is best for an adventurous eater who knows what's coming — not a surprise for a host.

## How sending a fruit gift works
1. **Choose the gift** and add it to your cart.
2. **Enter the recipient's street address** at checkout — anywhere in the lower 48 US states, Washington DC or Canada (no Alaska, Hawaii, P.O. boxes or freight forwarders).
3. **Tick "This is a gift"** and write your message (up to 400 characters). Add any date you're aiming for in the order notes.
4. **Get the payment details by email.** Within one business day we email how to pay. US shipping is free, so your total is the one shown at checkout. For Canada we email the total with shipping first.
5. **Pay** by Zelle, Chime, Apple Pay, Cash App or bank transfer. The gift is packed cold in Perrysburg, Ohio once payment arrives.

Full details are on [how to order](/how-to-order). Canadian recipients get the same boxes and baskets; prices are in US dollars with an approximate Canadian-dollar figure, and shipping to Canada is included in the quote we email — see [ordering from Canada](/canada).

## How to write the gift message
- Name the occasion and the sender clearly, so the recipient knows who to thank.
- Add one practical line: "Some fruit may need a day or two on the counter to ripen."
- Suggest a fruit to try first. "Start with the purple one — press it with your thumbs" turns the box into a little game.
- Keep it short. The fruit is the star.

Also send the recipient a quick text — "a cold box is on its way, please bring it in" — so it doesn't sit outside. For an office, check the person will be there. If anything arrives damaged, email us within 24 hours of delivery with photos and the order number.

## Send an exotic fruit gift
Browse every [fruit box and gift basket](/shop/fruit-boxes), add your message at checkout and we'll take care of the packing. Sending to many people? Ask for a quote on [corporate gift boxes](/fruit/corporate-fruit-gift-boxes). Want to build your own mix instead? Start with our [exotic fruit](/shop/exotic-fruit).`,
    faq: [
      ["Can I send exotic fruit as a gift to someone else's address?", "Yes. Enter the recipient's street address at checkout (lower 48 US states, Washington DC or Canada), tick \"This is a gift\" and add your message. We email the total to you, not to the recipient."],
      ["Can I choose the delivery date?", "We can't promise a specific delivery day. Write the date you're aiming for in the order notes; our reply with your total tells you when we can ship, so you can decide before paying."],
      ["What fruit is in an exotic fruit gift box?", "Contents change with the season. Each box or basket is packed with the best exotic fruit we have that week — often a mix of dragon fruit, passion fruit, rambutan, lychee, mangosteen, guava and star fruit, depending on supply."],
      ["Do you send corporate fruit gifts to many addresses?", "Yes. Corporate exotic fruit gift boxes are priced by quote: send us your list, budget per box and message, and we confirm what we can pack and ship."],
      ["Do you ship fruit gifts to Alaska, Hawaii or P.O. boxes?", "No. We deliver to street addresses in the lower 48 US states, Washington DC and Canada only."],
    ],
  },
  ...FRUIT_GUIDES,
  ...TRADE_GUIDES,
  {
    slug: "exotic-fruit-distributor-us-canada",
    title: "Exotic Fruit Distributor for US & Canada: How Wholesale Works",
    description: "How to buy from an exotic fruit distributor: who we supply, wholesale case sizes, mixed pallets, the $1,000 minimum and how quotes work from our Ohio warehouse.",
    published: "2026-12-11",
    img: "market",
    body: `
If you run a grocery store, a restaurant or a juice bar, you have probably found that exotic fruit is hard to buy in the right amounts. Big importers want full containers, cash-and-carry markets rarely carry mangosteen or soursop, and retail packs are too small and too expensive for a business. An exotic fruit distributor sits in the middle: it buys from importers and growers, holds fruit cold, and sells it by the case or pallet to businesses. This guide explains how that works with us at Exotic Fresh Fruits, from our warehouse in Perrysburg, Ohio, to customers across the US and Canada.

## What an exotic fruit distributor does
A distributor's job is to make tropical and specialty fruit practical for businesses that don't import it themselves. In practice that means:
- **Buying across origins and seasons.** Exotic fruit comes from different countries at different times of the year, so a distributor follows the harvest and tells you what's good now.
- **Breaking down volume.** Instead of a container, you buy a few cases of rambutan alongside the bananas and limes you order anyway.
- **Keeping fruit cold.** Delicate fruit such as lychee, berries and mangosteen needs to stay chilled from receiving to your door.
- **Quoting honestly.** Produce prices move with weather, origin and grade, so a good distributor confirms prices in writing before you pay.

## Who we supply
Our wholesale customers are businesses in the lower 48 US states, Washington DC and Canada:
- **Grocery stores and supermarkets**, including independent, Latin, Caribbean and Asian grocers that need exotic fruit their customers already know. See [how to sell exotic fruit in a grocery store](/guides/how-to-sell-exotic-fruit-in-a-grocery-store).
- **Restaurants and caterers** using passion fruit, dragon fruit, lychee or star fruit on menus and event platters. See [exotic fruit for restaurants and caterers](/guides/wholesale-exotic-fruit-for-restaurants-and-caterers).
- **Juice bars, smoothie shops and cafés** buying bananas, berries and mangoes every week and exotic fruit for signature drinks. See [wholesale fruit for juice bars](/guides/wholesale-fruit-for-juice-bars-and-smoothie-shops).
- **Hotels and institutions** that need fruit for breakfast service and events.
- **Resellers and distributors** who add our fruit to their own range.

## What we sell by the case
Our [wholesale page](/wholesale) lists the everyday fruit that most buyers order every week, with the standard pack for each:
- **Bananas:** 40 lb case, green (to ripen yourself) or yellow (ripened). Ecuador and Central America.
- **Strawberries:** 8 × 1 lb clamshells. California and Mexico.
- **Blueberries:** 12 × 6 oz, from Peru or Mexico.
- **Blackberries:** 12 × 6 oz, medium or premium quality. Mexico.
- **Valencia oranges:** a case from Peru, or a 15 kg (33 lb) carton from Morocco.
- **Lemons:** 7/10 bushel carton. US and Mexico.
- **Limes:** 16 kg (35 lb) carton. Mexico.
- **Cantaloupes:** half box. Central America and the US.
- **Red Delicious apples:** 12 × 3 lb bags. Washington State.
- **Tommy Atkins mangoes:** flat box; the count depends on the size grade. Ecuador.
- **Kiwifruit:** 9 kg (20 lb) volume-fill box or single-layer tray. Chile.

For pallet counts (for example, about 48 banana cases or about 120 strawberry flats per pallet), read [wholesale case sizes and pallet counts explained](/guides/wholesale-produce-case-sizes-and-pallet-counts).

### Exotic fruit by the case
Exotic fruit is quoted on request, because availability changes with the season. Depending on the time of year, that includes [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan), [lychee](/fruit/lychee), [dragon fruit](/fruit/dragon-fruit), [passion fruit](/fruit/passion-fruit), [soursop](/fruit/soursop), [papaya](/fruit/papaya) and [guava](/fruit/guava). Write what you need in the "exotic fruit or other items" box on the quote form, for example "6 cases dragon fruit, 4 cases passion fruit", and we'll tell you what's available and suggest an alternative when something is between seasons. The [exotic fruit season calendar](/guides/exotic-fruit-season-calendar) shows when each fruit is usually at its best.

## The $1,000 minimum, and how to reach it
Our minimum wholesale order is **$1,000**, and you can mix any fruit to reach it. Most buyers get there by combining a few cases of exotic fruit with the staples they already buy every week. A smoothie shop might pair bananas and strawberries with passion fruit and dragon fruit; a grocer might pair citrus, apples and melons with mangosteen and rambutan for the produce display. The quote form adds up your estimate at "from" prices as you choose cases, so you can see where you stand before you send it.

## Full and mixed pallets
If you have the cooler space, a full pallet of one fruit is the most efficient way to buy, and the quote form has a "+ 1 pallet" button for each fruit with a standard pallet count. Smaller stores and kitchens usually do better with a mixed pallet, several fruits on one pallet, so they get variety without overbuying any single item.

## How a wholesale order works
1. **Choose your cases** on the [wholesale page](/wholesale) and add any exotic fruit in the notes.
2. **Tell us about your business:** business name, business type, delivery city and state or province, and when you need the fruit. A resale certificate or business number is optional.
3. **Get a written quote within one business day,** with prices, availability and a delivery date. Case prices on the site are "from" prices; your quote confirms the exact price, pack and count before you pay.
4. **Pay** by bank transfer (ACH or wire), Zelle, Chime, Apple Pay or Cash App. Payment details come with your quote.
5. **Receive your order** by refrigerated freight at your loading dock or door. Check the fruit on arrival and tell us right away if anything is wrong.

If you order on a schedule (every Monday, for example), say so in the "When do you need it?" field and we'll plan around it.

## Why an Ohio distributor works for the whole region
Our warehouse is in Perrysburg, Ohio, just outside Toledo. From there we serve businesses across Ohio and the Midwest, the East Coast, the South and the West, plus Canada. If you are close by, see [exotic fruit delivery in Ohio](/exotic-fruit-delivery/ohio) for local details. Freight is quoted for your exact address, so you know the full cost before you commit.

## Buying wholesale from Canada
We supply Canadian grocers, restaurants and juice bars as well as US customers. Prices are in US dollars. In the quote form, tell us whether you hold your own Safe Food for Canadians licence or use a customs broker, and we'll include what's needed to import fresh produce in your quote. More on [ordering from Canada](/canada).

## Tips for choosing an exotic fruit distributor
Whoever you buy from, ask these questions before your first order:
- **Do they confirm prices in writing?** Produce prices change; a written quote protects you.
- **What are the pack sizes?** Compare quotes case for case: a 40 lb banana box is not the same as a smaller box.
- **Can you mix fruit on one order and one pallet?** That matters for smaller businesses.
- **How is the fruit kept cold in transit?** Ask how it ships, not just how fast.
- **What happens when a fruit is out of season?** A good distributor tells you early and offers an alternative.

## Get a wholesale quote
Ready to compare? Choose your cases and send your list on our [wholesale quote form](/wholesale). We'll reply within one business day with prices, availability and a delivery date for your business anywhere in the lower 48 US states, Washington DC or Canada.`,
  },
  {
    slug: "exotic-fruit-delivery-how-it-works",
    title: "Exotic Fruit Delivery in the US: How It Works",
    description: "How exotic fruit delivery works: cold packing in Ohio, where we deliver in the US and Canada, which fruits travel well and what to do when your box arrives.",
    published: "2026-12-15",
    updated: "2026-12-30",
    img: "market",
    body: `
Ordering tropical fruit online can feel like a leap of faith. Will a mangosteen survive a trip across the country? Should a papaya arrive hard? Who decides what shipping costs? This guide walks through exotic fruit delivery with us from start to finish: how an order moves from our warehouse in Perrysburg, Ohio to your door, which fruits travel best, and what to do in the first hour after the box arrives.

## How exotic fruit delivery works, step by step
We keep the process simple and we don't charge anything until you have seen the full total.
- **1. Choose your fruit.** Add single fruits, [tropical discovery boxes](/shop/fruit-boxes) or gift baskets to your cart from the [shop](/shop), then place the order. No payment is taken at this point.
- **2. Get the payment details by email.** Shipping is free to the lower 48 states and Washington DC, so the total at checkout is what you pay. For Canada, we work out shipping for your address and box size and email you the full total. Either way you hear from us within one business day.
- **3. Pay the way that suits you.** We accept Zelle, Chime, Apple Pay, Cash App and bank transfer. Payment details only ever come by email with your order number, and we hold your order for 48 hours while payment arrives.
- **4. We pack it cold.** Your fruit is hand-packed at our Perrysburg warehouse in an insulated box with cold packs.
- **5. We ship and send tracking.** After payment, we ship on the next available shipping day with the carrier service that suits the distance, and we email you the tracking number.

The details are on [how to order and pay](/how-to-order) and our [delivery page](/shipping).

## Where we deliver
- **United States:** street addresses in all of the lower 48 states and Washington DC.
- **Canada:** home and wholesale orders across Canada. Your emailed total includes shipping and the paperwork for bringing fresh fruit into Canada. See [ordering from Canada](/canada).
- **Not available:** Alaska, Hawaii, P.O. boxes and freight forwarders. Fresh fruit needs a real street address where someone can bring the box inside.

If you want local tips for your state or province, find it in our [delivery areas](/exotic-fruit-delivery). City pages cover apartment, office and climate tips plus a gift idea for each place:
- **East and Midwest:** [New York City](/exotic-fruit-delivery/new-york/new-york-city), [Boston](/exotic-fruit-delivery/massachusetts/boston), [Philadelphia](/exotic-fruit-delivery/pennsylvania/philadelphia), [Chicago](/exotic-fruit-delivery/illinois/chicago), [Detroit](/exotic-fruit-delivery/michigan/detroit), [Columbus](/exotic-fruit-delivery/ohio/columbus)
- **South:** [Austin](/exotic-fruit-delivery/texas/austin), [Houston](/exotic-fruit-delivery/texas/houston), [Dallas](/exotic-fruit-delivery/texas/dallas), [Atlanta](/exotic-fruit-delivery/georgia/atlanta), [Miami](/exotic-fruit-delivery/florida/miami)
- **West:** [Los Angeles](/exotic-fruit-delivery/california/los-angeles), [San Francisco](/exotic-fruit-delivery/california/san-francisco), [Seattle](/exotic-fruit-delivery/washington/seattle), [Denver](/exotic-fruit-delivery/colorado/denver)
- **Canada:** [Toronto](/exotic-fruit-delivery/ontario/toronto), [Montreal](/exotic-fruit-delivery/quebec/montreal), [Vancouver](/exotic-fruit-delivery/british-columbia/vancouver)

## Ripe on arrival vs. ripen at home
This is the part that surprises most first-time buyers. Not every fruit should arrive ready to eat.
- **Packed to arrive ready to eat:** delicate fruit that does not get sweeter after picking, such as [mangosteen](/fruit/mangosteen), [lychee](/fruit/lychee), [rambutan](/fruit/rambutan) and berries. Eat these first.
- **Sent slightly firm:** fruit that keeps ripening after harvest, such as [papaya](/fruit/papaya), [soursop](/fruit/soursop), [Ataulfo mangoes](/fruit/ataulfo-mangoes) and bananas. Shipping them firm protects them on the road; a few days on your counter finishes the job.

A firm papaya or soursop on day one is normal and expected. It is not underripe fruit that was sent by mistake.

## Which exotic fruits travel well?
Some fruits are naturally better travelers than others, which is worth knowing if you are ordering for the first time or sending a gift.
- **Tough-skinned fruit:** [dragon fruit](/fruit/dragon-fruit), [passion fruit](/fruit/passion-fruit), [longan](/fruit/longan) and mangosteen have shells or thick skins that protect the flesh.
- **Fruit that ripens after picking:** papaya, mangoes, [guava](/fruit/guava) and soursop travel firm and soften at home.
- **Large whole fruit:** [jackfruit](/fruit/jackfruit) and [durian](/fruit/durian) are heavy and sturdy; durian is offered fresh in season or frozen, depending on the time of year.
- **More delicate fruit:** lychee, rambutan, [star fruit](/fruit/star-fruit) and berries are perfectly fine in a cold-packed box, but they are best eaten within a few days of arrival.

Not sure where to start? A [medium tropical discovery box](/fruit/tropical-discovery-box-medium) mixes fruit chosen for the season, so you can taste several at once.

## What to do when your box arrives
- **Bring it inside right away.** Fresh fruit should not sit on a porch in heat or frost.
- **Unpack the same day.** Lift everything out of the insulated box and remove the cold packs.
- **Sort into two groups.** Delicate, ready-to-eat fruit goes in the fridge; firm fruit goes on the counter to ripen.
- **Check everything.** If any fruit is damaged, email sales@exoticfreshfruitsllc.com within 24 hours of delivery with your order number and photos of the box and the fruit. We replace or refund the affected items.

## How to store each fruit after delivery
A quick reference for the fruits in our shop:
- **Mangosteen:** a day or two at room temperature, then the fridge. Eat within three or four days.
- **Lychee, longan and rambutan:** fridge, in a bag or container so they don't dry out. Eat within a few days.
- **Dragon fruit:** fridge, for up to about a week.
- **Star fruit:** fridge once it turns golden.
- **Passion fruit:** counter until the skin wrinkles, then the fridge.
- **Papaya:** counter until mostly yellow, then the fridge.
- **Soursop:** counter until it gives like a ripe avocado, then eat or freeze the pulp.
- **Mangoes and guava:** counter until fragrant and slightly soft.
- **Jackfruit:** counter until it smells sweet; freeze any extra chunks.
- **Durian:** keep frozen durian in the freezer and thaw before eating.

To speed up slow fruit, put it in a paper bag with a banana or apple. For more detail, read [how to store and ripen tropical fruit](/guides/how-to-store-and-ripen-tropical-fruit), and for help with individual fruits see our [guides](/guides) on [dragon fruit ripeness](/guides/how-to-tell-if-dragon-fruit-is-ripe) and [papaya](/guides/how-to-tell-if-papaya-is-ripe).

## Sending exotic fruit as a gift
Exotic fruit delivery works the same way for gifts. Choose a box or basket from [fruit boxes and gift baskets](/shop/fruit-boxes), enter the recipient's address at checkout, tick "This is a gift" and add your message. A few tips:
- **Check the address.** It must be a street address in the lower 48, DC or Canada, not a P.O. box.
- **Make sure someone is home.** The box should be brought inside and unpacked promptly.
- **Give the recipient a heads-up** if fruit like papaya might need a few days to ripen, or include it in your gift message.

Our [exotic fruit gift box guide](/guides/exotic-fruit-gift-box-holiday-guide) helps you choose between boxes and baskets. Ordering for a business or by the case? Use the [wholesale quote form](/wholesale) instead.

## Order exotic fruit for delivery
Browse the [shop](/shop), add the fruit or box you want and place your order. US shipping is free, so the total you see at checkout is what you pay. For Canada we email your total with shipping first. Payment details follow by email within one business day.`,
  },
  {
    slug: "where-to-buy-soursop-guanabana",
    title: "Where to Buy Soursop (Guanábana) in the US & Canada",
    description: "Can you buy soursop in the US? Where to find fresh guanábana and frozen pulp, the names to search for, how to pick a good fruit and how to order it online.",
    published: "2027-01-01",
    img: "soursop",
    body: `
Yes, you can buy soursop in the US and Canada — it just takes a little more looking than a mango or a pineapple. Fresh soursop is a large, spiny green fruit with creamy white flesh, and it is a favorite in Latin American, Caribbean, West African and Southeast Asian kitchens. Because the ripe fruit is soft and doesn't keep long, most stores never stock it, and the ones that do often have it only part of the year. This guide explains where to buy soursop, fresh or frozen, what to look for and how to get a whole fruit delivered.

## Buy soursop online
- **[Fresh soursop, 1 whole fruit](/fruit/soursop)** (about 2–3 lb) — from Mexico, Colombia or the Caribbean, depending on the season.
- **[Frozen soursop (guanábana) pulp](/fruit/frozen-soursop-pulp)** — seedless pulp for juice, batidos and ice cream, sourced to order in retail packs or food-service cases.
- **[Tropical discovery boxes](/shop/fruit-boxes)** — mixed boxes where soursop sometimes appears among the seasonal specials.

Every order is packed cold in Perrysburg, Ohio, and delivered to street addresses in the lower 48 US states, Washington DC and across Canada (no Alaska, Hawaii or P.O. boxes). See [how ordering works](/how-to-order) for the steps.

## Search for soursop under all its names
Half the trouble of finding soursop is that it is sold under many names. If a store or website has nothing under "soursop", try:
- **Guanábana** (or guanabana) — the Spanish name, used in most Latin American markets.
- **Graviola** — the Brazilian Portuguese name.
- **Guyabano** — the Filipino name, common in Filipino and Asian grocery stores.
- **Corossol** — the French and Haitian Creole name, used in Caribbean and Quebec shops.
- **Mãng cầu xiêm** — the Vietnamese name.

Don't mix it up with **sweetsop** (sugar apple) or **cherimoya**, which are relatives with bumpy, scaly skin rather than soft spines. They taste different and are sold separately — see [cherimoya](/fruit/cherimoya) if that's what you are after.

## Where to buy soursop in the US
**Latin American and Caribbean markets.** Neighborhood tiendas, Caribbean grocers and larger Hispanic supermarket chains are the most likely places to find whole fresh soursop, usually near the papaya and mamey. Supply comes and goes, so ask the produce manager when the next delivery arrives.

**Asian supermarkets.** Filipino, Vietnamese and pan-Asian supermarkets often carry guyabano fresh or frozen, especially in cities with large communities.

**Regular supermarkets.** A few regional chains list fresh soursop in some stores, mostly in the South and Southwest, but it is rarely a permanent item. In most of the Midwest and Northeast you are unlikely to see it at all.

**The freezer aisle.** Frozen guanábana pulp is by far the easiest form to find. Latin American brands sell it in small retail packs, and it is available all year.

**Online.** Ordering online is the simplest option if you live far from a large Latin or Caribbean community. Look for a seller who ships whole fruit cold, tells you where it comes from and explains what to do if it arrives damaged.

## Where to buy soursop in Canada
In Canada, fresh soursop turns up mostly in Caribbean, Latin American and Asian grocers in Toronto, Montreal and Vancouver, where you may also see it labeled corossol or guanábana. Outside those cities, frozen pulp is the common form. We deliver fresh soursop across Canada too; shipping to Canadian addresses is quoted by email before you pay — read more on our [Canada page](/canada).

## Fresh soursop or frozen pulp?
Both are the same fruit, but they suit different uses.
- **Choose fresh soursop** when you want to eat the segments with a spoon, serve it to guests, or make drinks with the fullest flavor. A whole fruit gives you a good amount of pulp once the seeds and skin are removed.
- **Choose frozen pulp** for regular juice, batidos, smoothies, popsicles and ice cream. It is already seeded, it keeps for months in the freezer and you can thaw only what you need.

Many households do both: a fresh fruit when it's in season and frozen pulp the rest of the year. Juice bars and restaurants usually rely on frozen pulp for steady supply and buy fresh fruit for specials.

## How to choose a good soursop
Whether you buy in a store or open a delivery box, look for:
- **Shape:** an even heart or oval shape. Lopsided fruit often has underdeveloped flesh on one side.
- **Skin:** green to yellowish green, with no large black patches, mold or split skin. A few brown marks on the spines are normal.
- **Feel:** a firm fruit is fine — soursop ripens after picking. Avoid fruit that is very soft in one spot and hard elsewhere, or that leaks juice.
- **Smell:** a ripe fruit smells sweet and fruity; a sour, fermented smell means it is past its best.

Soursop is usually shipped firm so it survives the trip, then finishes ripening on your counter. It's ready when it gives to gentle pressure like a ripe avocado and the spines feel soft. Our guide on [how to eat soursop](/guides/how-to-eat-soursop) shows how to tell when it's ripe, how to cut it and how to remove the seeds.

## When is soursop in season?
Soursop is available most of the year from different growing regions, with the best supply in spring. Fruit from Mexico, Colombia and the Caribbean fills the gaps as one region's harvest ends and another begins, but there can still be weeks with little fresh fruit. Our [exotic fruit season calendar](/guides/exotic-fruit-season-calendar) shows what is at its peak each month.

## What to ask before you buy soursop online
A good seller answers these questions clearly:
- **Where does the fruit come from** this week?
- **How is it packed?** Soursop bruises easily, so it should travel cold and well padded.
- **Will it arrive ripe or firm?** Firm is normal; you should know to let it ripen.
- **What happens if it arrives damaged?** With us, email sales@exoticfreshfruitsllc.com within 24 hours of delivery with photos and we replace or refund the affected fruit — see our [returns policy](/returns).

Once it arrives, keep a firm fruit at room temperature, out of the sun, and check it every day. When it softens, eat it within a day or two or scoop out the pulp, remove the seeds and freeze it. Our guide to [storing and ripening tropical fruit](/guides/how-to-store-and-ripen-tropical-fruit) has more tips.

A note on what this guide covers: you'll also see soursop leaf teas and supplements sold online. This guide is about the fruit as food only.

## Buying soursop for a business
Juice bars, Latin and Caribbean restaurants, bakeries and ice cream makers can order fresh soursop and frozen guanábana pulp by the case together with other tropical fruit. Send your list on the [wholesale quote form](/wholesale) and we reply with a written quote, or read our guide to [wholesale fruit for juice bars and smoothie shops](/guides/wholesale-fruit-for-juice-bars-and-smoothie-shops).

## Order fresh soursop
Ready to try it? Order a [fresh soursop](/fruit/soursop) or ask a price for [frozen guanábana pulp](/fruit/frozen-soursop-pulp), and browse more [exotic and tropical fruit](/shop/exotic-fruit) in our shop. We email your order confirmation and payment details within one business day.`,
    faq: [
      ["Can you buy soursop in the US?", "Yes. Fresh soursop is sold in many Latin American, Caribbean and Asian markets and online, though supply varies through the year. Frozen guanábana pulp is easier to find and available all year."],
      ["What is soursop called in Spanish?", "Guanábana. It is also called graviola in Brazil, guyabano in the Philippines and corossol in French-speaking countries."],
      ["Why is soursop hard to find?", "Ripe soursop is soft, bruises easily and only keeps a day or two, so most supermarkets don't stock it. It is usually sold firm and left to ripen at home."],
      ["Is frozen soursop pulp as good as fresh?", "For drinks, batidos and ice cream, frozen pulp works very well and saves you seeding the fruit. For eating with a spoon, fresh soursop has the best texture."],
      ["Do you deliver soursop to Canada?", "Yes. We deliver fresh soursop to street addresses across Canada. Shipping to Canada is quoted by email before you pay."],
    ],
  },
];
export const GUIDE_BY = new Map(GUIDES.map((g) => [g.slug, g]));
