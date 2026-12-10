// Fruit guides — served at /guides/<slug>.
// FORMAT for new guides (SEO task): append an object to GUIDES with a unique kebab-case slug,
// title ≤ 65 chars, description 110–160 chars, published "YYYY-MM-DD", img = a file name in public/img (no extension),
// body in mini-markdown: "## " / "### " headings, "- " lists, **bold**, [text](/internal-link). American English.
// Link real pages only: /shop, /shop/<cat>, /fruit/<slug>, /wholesale, /shipping, /canada, /how-to-order, /faq, /guides/<slug>.
// Never: invented statistics, health/cure claims, prices in guide text, promises beyond src/site.ts PROMISES.

import { FRUIT_GUIDES } from "./guides-fruit";
import { TRADE_GUIDES } from "./guides-trade";

export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; img: string; body: string };

export const GUIDES: Guide[] = [
  {
    slug: "what-is-mangosteen-and-how-to-eat-it",
    title: "What Is Mangosteen? Taste, How to Eat It & How to Pick One",
    description: "Mangosteen explained: what the queen of fruits tastes like, when it is in season, how to open it without staining, how to pick a ripe one and how long it keeps.",
    published: "2026-12-04",
    updated: "2026-12-09",
    img: "mangosteen",
    body: `
Mangosteen is a small, round tropical fruit with a thick purple shell and a green cap. Inside are soft, snow-white segments arranged like the cloves of a garlic bulb. It is often called the "queen of fruits", and once you taste one it's easy to see why.

## What does mangosteen taste like?
The flavor is sweet and gently tangy. Most people describe it as a mix of peach, lychee, pineapple and a hint of vanilla. The texture is soft and juicy — it melts rather than crunches.

### Is mangosteen sweet?
Yes. A ripe mangosteen is clearly sweet, balanced by a light, fresh acidity, so it never tastes sugary or heavy. Fruit that tastes sharp or sour was usually picked too early; fruit with dry, yellowish or translucent segments is past its best.

### Mangosteen vs lychee and longan
If you like lychee or longan you will probably love mangosteen. All three have white, juicy flesh, but mangosteen is softer and more delicate, with more tang and a peachy note. Lychee is more floral and longan milder and muskier — see [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan) for a side-by-side.

## How to open a mangosteen
- Hold the fruit with the green cap facing up.
- Press the sides gently with both thumbs until the shell cracks, or run a knife around the middle — cut only through the shell, not into the fruit.
- Twist off the top half and lift the white segments out with your fingers or a fork.
- The larger segments may hold a seed; eat around it.

Tip: the purple juice in the shell stains fabric and cutting boards, so open mangosteens over a plate.

## How to pick a good mangosteen
Look for a deep, even purple shell and a fresh-looking green cap. The shell should give slightly when you press it. A rock-hard shell usually means an old, dried-out fruit. A small yellow drip of resin on the outside is normal.

Fun fact: count the petal-like bumps on the bottom of the fruit — the number usually matches the number of white segments inside.

## When is mangosteen in season?
Mangosteen is a seasonal fruit, and the supply moves around the world during the year:
- **Thailand and Southeast Asia:** the main harvest runs roughly from late spring through summer.
- **Mexico, Central America and Puerto Rico:** fruit comes mostly in summer and fall.
- **Winter and early spring:** supply is smaller, so availability can change from week to week.

That is why our [mangosteen](/fruit/mangosteen) is sourced from Thailand, Mexico or Puerto Rico depending on the time of year, with the best supply from spring to fall. If it is out of stock, a [tropical discovery box](/shop/fruit-boxes) is a good way to try other exotic fruit in the meantime.

## How long does mangosteen keep?
Eat mangosteens within three or four days. Keep them at room temperature for a day or two, or refrigerate to slow them down. Don't freeze whole fruit — the shell hardens and the flesh turns mushy.

## Where does mangosteen come from?
Mangosteen grows in hot, humid places: Thailand, Indonesia, Malaysia, the Philippines, and closer to home in Puerto Rico, Mexico and Central America. The trees take years to fruit, which is one reason the fruit is special.

## Buy mangosteen online
We ship [fresh mangosteen](/fruit/mangosteen) packed cold from Ohio to the US and Canada, and it's part of most of our [tropical discovery boxes](/shop/fruit-boxes). New to exotic fruit? Read [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan) next.`,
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
    title: "Exotic Fruit Gift Box Guide: Holiday Fruit Gifts That Wow",
    description: "How to choose an exotic fruit gift box for the holidays: which box suits whom, fruits that travel well, gift message tips and how to order for the US or Canada.",
    published: "2026-12-04",
    img: "basket",
    body: `
A box of exotic fruit is one of the few holiday gifts that nobody already owns. It's colorful, it gets opened the day it arrives, and it usually starts a conversation: "What is this purple one, and how do I eat it?" This guide walks you through choosing the right exotic fruit gift box, picking fruit that travels well in winter, writing the gift message and placing the order so the box reaches the right door.

## Why exotic fruit makes a good holiday gift
Most fruit gifts in December are pears, apples and oranges. They're lovely, but they're familiar. An exotic fruit box gives the recipient something they probably can't find at their local store: mangosteen, rambutan, dragon fruit, passion fruit, lychee and other tropical fruit, packed together in one box.

It also works for people who are hard to shop for:
- **The person who has everything.** Fruit is used up, not stored in a closet.
- **Food lovers and home cooks.** Passion fruit, guava and star fruit turn an ordinary dessert into a holiday one.
- **Families with kids.** Opening a rambutan or scooping out a dragon fruit is an activity as much as a snack.
- **Clients and teams.** A large box or basket can be shared around an office.

## Box or basket: which one should you send?
We offer two styles of fruit gift, and they suit different people. You can see them all on our [fruit boxes and gift baskets page](/shop/fruit-boxes).

### Tropical discovery boxes
A discovery box is a seasonal mix of exotic fruit chosen for variety. It's the best pick when the goal is tasting as many new fruits as possible.
- **Small discovery box:** a first taste of the tropics for one person or a couple.
- **[Medium discovery box](/fruit/tropical-discovery-box-medium):** enough to share with a family over the holidays.
- **Large discovery box:** the full tour, ideal for parties, offices and fruit fans.

### Gift baskets
A gift basket is hand-packed to look good the moment it's opened, with your gift message inside.
- **[Exotic fruit gift basket](/fruit/exotic-fruit-gift-basket):** colorful and easy to place on a table or kitchen counter.
- **Large gift basket:** a showpiece for a family gathering, a thank-you to a host or a client gift.

### The most generous option
For a once-a-year gift — parents, a mentor, your best client — the deluxe exotic collection brings together 25 or more varieties, including premium fruit.

**A quick rule:** choose a box when the recipient is curious about food, and a basket when presentation matters most.

## Fruits that travel well in winter
Every box is packed in insulated packaging with cold packs, but some fruits handle a winter trip better than others. That matters if you're choosing single fruits to add to a gift.

- **Dragon fruit:** a thick skin protects the flesh. It arrives looking as dramatic as it does in photos. A ripe one gives slightly to a gentle press.
- **Passion fruit:** the hard shell is built for travel, and wrinkles mean it's ready, not damaged.
- **Rambutan, lychee and longan:** small, sturdy and fun to peel. If the recipient hasn't met them before, share [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan).
- **Mangosteen:** the "queen of fruits" is a natural centerpiece. See [how to eat mangosteen](/guides/what-is-mangosteen-and-how-to-eat-it).
- **Papaya, soursop and mangoes:** often packed slightly underripe so they survive the trip and finish ripening on the counter. Mention this in your gift message so nobody cuts them too early.

Large or strong-smelling fruit such as durian and jackfruit is better as a gift for an adventurous eater who knows what they're getting — not as a surprise for a host.

## How to write the gift message
At checkout, tick "This is a gift" and add a short message. A few ideas that work:
- Name the occasion and the sender clearly, so the recipient knows who to thank.
- Add one practical line, such as "Some fruit may need a day or two on the counter to ripen."
- Suggest a fruit to try first. "Start with the purple one — press it with your thumbs" turns the box into a little game.
- Keep it short. The fruit is the star.

## Ordering tips for holiday fruit gifts
A little planning makes the difference between a gift that delights and one that waits on a cold porch.

### Check the address before you order
We deliver to the lower 48 US states, Washington DC and Canada. We can't ship to Alaska, Hawaii, P.O. boxes or freight forwarders. Use a street address where someone can bring the box inside soon after it arrives. For an office, check the recipient will be there and not on holiday leave.

### Order early in December
Holiday weeks are busy for carriers everywhere. Ordering early gives you time to receive your total, pay and let the box ship on a normal shipping day. If you need the gift around a particular date, add it to the order notes — our reply with your total tells you when we can ship.

### Understand how payment works
There's no card checkout. You place the order, we email your final total including shipping within one business day, and you pay by Zelle, Chime, Apple Pay, Cash App or bank transfer. The box is packed once payment arrives. Read [how to order and pay](/how-to-order) for the full steps.

### Sending a gift to Canada
Canadian recipients get the same boxes and baskets. Prices are charged in US dollars, with an approximate Canadian-dollar figure shown on the site. Shipping and any import paperwork are covered in the quote we email you.

### Tell the recipient to unpack right away
Fruit should come out of the box and into the fridge or fruit bowl soon after delivery. A quick text — "a cold box is on its way, please bring it in" — avoids a box sitting outside overnight. If anything arrives damaged, email us within 24 hours of delivery with photos and the order number.

## Ideas beyond Christmas
The same boxes work all winter: New Year's parties, Lunar New Year (when fruit gifts are a long tradition in many families), Valentine's Day, birthdays and thank-you gifts. Because contents change with the season, a box sent in January won't look exactly like one sent in December — which keeps repeat gifts interesting.

## Gifts for a whole team or customer list?
Sending fruit to many addresses, or stocking a store, café or hotel with exotic fruit for the season? Businesses can request a wholesale quote by the case — use the Wholesale link at the top of any page.

## Send an exotic fruit gift box today
Browse every [fruit box and gift basket](/shop/fruit-boxes), add your gift message at checkout and we'll take care of the packing. Prefer to build your own mix? Start from the full range of exotic fruit.`,
  },
  ...FRUIT_GUIDES,
  ...TRADE_GUIDES,
];
export const GUIDE_BY = new Map(GUIDES.map((g) => [g.slug, g]));
