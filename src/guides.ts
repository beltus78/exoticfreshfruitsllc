// Fruit guides — served at /guides/<slug>.
// FORMAT for new guides (SEO task): append an object to GUIDES with a unique kebab-case slug,
// title ≤ 65 chars, description 110–160 chars, published "YYYY-MM-DD", img = a file name in public/img (no extension),
// body in mini-markdown: "## " / "### " headings, "- " lists, **bold**, [text](/internal-link). American English.
// Link real pages only: /shop, /shop/<cat>, /fruit/<slug>, /wholesale, /shipping, /canada, /how-to-order, /faq, /guides/<slug>.
// Never: invented statistics, health/cure claims, prices in guide text, promises beyond src/site.ts PROMISES.

export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; img: string; body: string };

export const GUIDES: Guide[] = [
  {
    slug: "what-is-mangosteen-and-how-to-eat-it",
    title: "What Is Mangosteen? Taste, How to Eat It & How to Pick One",
    description: "Mangosteen explained: what the queen of fruits tastes like, how to open it without staining, how to choose a ripe one and how long it keeps.",
    published: "2026-12-04",
    img: "mangosteen",
    body: `
Mangosteen is a small, round tropical fruit with a thick purple shell and a green cap. Inside are soft, snow-white segments arranged like the cloves of a garlic bulb. It is often called the "queen of fruits", and once you taste one it's easy to see why.

## What does mangosteen taste like?
The flavor is sweet and gently tangy. Most people describe it as a mix of peach, lychee, pineapple and a hint of vanilla. The texture is soft and juicy — it melts rather than crunches.

## How to open a mangosteen
- Hold the fruit with the green cap facing up.
- Press the sides gently with both thumbs until the shell cracks, or run a knife around the middle — cut only through the shell, not into the fruit.
- Twist off the top half and lift the white segments out with your fingers or a fork.
- The larger segments may hold a seed; eat around it.

Tip: the purple juice in the shell stains fabric and cutting boards, so open mangosteens over a plate.

## How to pick a good mangosteen
Look for a deep, even purple shell and a fresh-looking green cap. The shell should give slightly when you press it. A rock-hard shell usually means an old, dried-out fruit. A small yellow drip of resin on the outside is normal.

Fun fact: count the petal-like bumps on the bottom of the fruit — the number usually matches the number of white segments inside.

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
    img: "dragon-fruit",
    body: `
Dragon fruit — also called pitaya or pitahaya — is the fruit of a climbing cactus. The bright pink skin with green "scales" looks dramatic, but picking a good one is simple once you know what to look for.

## Signs a dragon fruit is ripe
- **Color:** the skin is bright and even. Lots of dark blotches mean it's past its best.
- **Feel:** it gives slightly when you press it, like a ripe avocado or kiwi. Rock-hard fruit is not ready; mushy fruit is overripe.
- **Leaves:** the tips of the green scales start to dry and brown a little. Completely shriveled scales mean an old fruit.

An under-ripe dragon fruit will soften at room temperature over a day or two.

## How to cut a dragon fruit
- Cut it in half lengthwise with a sharp knife.
- Scoop out the flesh with a spoon, like a kiwi — or cut the halves into wedges and peel back the skin.
- Cube it for fruit salad, freeze it for smoothies, or eat it straight from the skin.

The small black seeds are edible, like kiwi seeds. The skin is not eaten.

## White, red or yellow?
- **White-fleshed (pink skin):** the most common. Mild, refreshing and lightly sweet.
- **Red-fleshed (pink skin):** deeper flavor and a stunning magenta color that stains.
- **Yellow (yellow skin, white flesh):** usually the sweetest of the three.

## How to store dragon fruit
Keep ripe dragon fruit in the fridge and eat it within a few days. Wrap cut fruit tightly and eat it within a day.

[Order dragon fruit](/fruit/dragon-fruit) or browse all [exotic fruit](/shop/exotic-fruit).`,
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
];
export const GUIDE_BY = new Map(GUIDES.map((g) => [g.slug, g]));
