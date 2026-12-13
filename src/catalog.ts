// Retail shop (home delivery) and wholesale case list.
// Slugs are permanent URLs — never rename; add a redirect in src/index.ts if one must change.
// Retail prices are starting prices set at launch (USD) — the client can change any of them here.

export type Cat = { slug: string; name: string; short: string; title: string; intro: string; img: string; /** optional mini-markdown shown under the product grid */ more?: string };
export const CATS: Cat[] = [
  {
    slug: "exotic-fruit", name: "Exotic & tropical fruit", short: "Exotic fruit", img: "mangosteen",
    title: "Buy Exotic Fruit Online — Delivered Across the US & Canada",
    intro: "Mangosteen, rambutan, lychee, dragon fruit, soursop, durian and more — the fruit you rarely find at the supermarket, packed cold in Ohio and shipped to your door.",
  },
  {
    slug: "everyday-fruit", name: "Fresh everyday fruit", short: "Everyday fruit", img: "strawberry",
    title: "Fresh Fruit Delivery — Berries, Citrus, Mangoes & Melons",
    intro: "The staples, picked for flavor: berries, citrus, mangoes, kiwi, melons and apples from the same cold chain as our exotic range.",
  },
  {
    slug: "fruit-boxes", name: "Fruit boxes & gift baskets", short: "Boxes & gifts", img: "basket",
    title: "Exotic Fruit Boxes & Gift Baskets — Ship a Fruit Gift",
    intro: "Mixed tropical boxes and hand-packed gift baskets. Add a gift message at checkout and send fruit to someone you love.",
    more: `
## Send fruit online as a gift
Ordering a fruit box online works the same way as ordering fruit for yourself: pick a box or basket, enter the recipient's address at checkout (anywhere in the lower 48 US states, Washington DC or Canada) and add your gift message. We pack it cold in Ohio and email you the final total, including shipping, before anything is charged — see [how ordering works](/how-to-order).

## Which fruit box should I choose?
- **[Tropical discovery box — small](/fruit/tropical-discovery-box-small):** a first taste of exotic fruit for one or two people.
- **[Tropical discovery box — medium](/fruit/tropical-discovery-box-medium):** our best value, enough variety for a family or an office to share.
- **[Tropical discovery box — large](/fruit/tropical-discovery-box-large):** for big households, parties and serious fruit lovers.
- **[Exotic fruit gift basket](/fruit/exotic-fruit-gift-basket)** and the **[large basket](/fruit/exotic-fruit-gift-basket-large):** hand-packed in a reusable basket to look good the moment it's opened.
- **[Deluxe exotic collection](/fruit/deluxe-exotic-collection):** the widest selection, for a gift that really stands out.

Box contents change with the season, so each one is packed with the best exotic fruit we have that week. For ideas on who gets which box, read our [exotic fruit gift box guide](/guides/exotic-fruit-gift-box-holiday-guide). Ordering boxes for a team, clients or an event? Ask about [wholesale](/wholesale).`,
  },
];
export const CAT_BY = new Map(CATS.map((c) => [c.slug, c]));

export type Product = {
  slug: string; name: string; cat: string; img: string; img2?: string;
  pack: string; price: number; origin: string; season: string;
  blurb: string; taste: string; eat: string; keep: string; badge?: string;
};

export const PRODUCTS: Product[] = [
  // ---------- exotic ----------
  { slug: "mangosteen", name: "Mangosteen", cat: "exotic-fruit", img: "mangosteen", img2: "mangosteen-2", pack: "1 lb (about 6–8 fruits)", price: 14.99, origin: "Thailand, Mexico or Puerto Rico (by season)", season: "Best supply spring to fall", badge: "Best seller",
    blurb: "The \"queen of fruits\": a deep purple shell around snow-white segments.",
    taste: "Sweet and lightly tangy, with notes of peach, lychee and vanilla. Soft, juicy segments that melt in the mouth.",
    eat: "Press the shell gently with both thumbs or score around the middle with a knife, twist the top off and lift out the white segments. The larger segments can hold a seed.",
    keep: "Eat within 3–4 days. Keep at room temperature for a day or two, or in the fridge to slow ripening. Purple juice stains — handle the shell over a plate." },
  { slug: "rambutan", name: "Rambutan", cat: "exotic-fruit", img: "rambutan", img2: "rambutan-2", pack: "1 lb (about 12–15 fruits)", price: 9.99, origin: "Guatemala, Honduras or Mexico (by season)", season: "Best supply summer to winter",
    blurb: "Red, hairy and fun to open — a close cousin of the lychee.",
    taste: "Sweet, floral and juicy with a firm, grape-like bite around a single seed.",
    eat: "Nick the skin with your thumbnail or a small knife, peel it away and eat the white fruit around the seed. Don't eat the seed.",
    keep: "Refrigerate in the bag and eat within 4–5 days. The 'hairs' darken first — the fruit inside stays fresh longer." },
  { slug: "lychee", name: "Lychee", cat: "exotic-fruit", img: "lychee", pack: "1 lb", price: 11.99, origin: "Mexico, Florida or imported (by season)", season: "Late spring and summer; imported off-season",
    blurb: "Perfumed, translucent fruit in a bumpy pink-red shell.",
    taste: "Very sweet with a rose-like perfume and crisp, juicy flesh.",
    eat: "Peel the thin shell with your fingers and eat around the shiny brown seed. Great in cocktails, fruit salads and with ice cream.",
    keep: "Refrigerate and eat within 5 days. The shell browns quickly but the fruit stays good." },
  { slug: "longan", name: "Longan", cat: "exotic-fruit", img: "longan", img2: "longan-2", pack: "1 lb", price: 8.99, origin: "Thailand or Vietnam", season: "Summer and fall",
    blurb: "The \"dragon's eye\": a small tan fruit with sweet, clear flesh.",
    taste: "Sweet and musky, a little like a milder lychee with a hint of caramel.",
    eat: "Pinch the thin shell to crack it, peel and pop the fruit off the round black seed.",
    keep: "Refrigerate and eat within a week." },
  { slug: "dragon-fruit", name: "Dragon fruit (pitaya)", cat: "exotic-fruit", img: "dragon-fruit", img2: "dragon-fruit-2", pack: "2 fruits", price: 12.99, origin: "Ecuador, Vietnam or Mexico", season: "All year", badge: "Popular",
    blurb: "Bright pink skin with green scales and speckled flesh inside.",
    taste: "Mild, refreshing and lightly sweet, like a cross between kiwi and pear, with tiny crunchy seeds.",
    eat: "Cut in half lengthwise and scoop out the flesh with a spoon, or peel and slice. Lovely in smoothie bowls.",
    keep: "Ripe when the skin gives a little to a gentle press. Refrigerate ripe fruit and eat within 3–5 days." },
  { slug: "passion-fruit", name: "Passion fruit", cat: "exotic-fruit", img: "passion-fruit", pack: "6 fruits", price: 11.99, origin: "Colombia, Ecuador or Peru", season: "All year",
    blurb: "Wrinkly purple shells full of fragrant golden pulp.",
    taste: "Intensely aromatic, sweet-tart and tropical. A little goes a long way.",
    eat: "Cut in half and scoop out the pulp and seeds with a spoon. Spoon over yogurt, pavlova or cheesecake, or stir into drinks.",
    keep: "A wrinkled shell means ripe and sweet. Keep at room temperature until wrinkled, then refrigerate up to a week." },
  { slug: "soursop", name: "Soursop (guanábana)", cat: "exotic-fruit", img: "soursop", pack: "1 fruit (about 2–3 lb)", price: 24.99, origin: "Mexico, Colombia or the Caribbean", season: "Most of the year, peak in spring",
    blurb: "A large spiky green fruit with creamy white flesh.",
    taste: "Creamy and tangy — pineapple, strawberry and citrus with a custard-like texture.",
    eat: "When it yields to a gentle press, cut it open, pull the flesh apart and remove the black seeds (don't eat them). Blend into juice, smoothies or ice cream.",
    keep: "Let it ripen at room temperature (1–3 days) until soft, then eat or refrigerate for a day. Freeze the seeded pulp for later." },
  { slug: "durian", name: "Durian", cat: "exotic-fruit", img: "durian", pack: "1 whole fruit (about 4–6 lb)", price: 84.99, origin: "Thailand, Vietnam or Malaysia (fresh or frozen by season)", season: "Fresh in season; frozen all year",
    blurb: "The famous \"king of fruits\" — strong aroma, rich custard flesh.",
    taste: "Rich, creamy and sweet with caramel, almond and savory onion-like notes. People love it or don't — try it once.",
    eat: "Wear gloves and use a sturdy knife along the seams to open the pods, then lift out the golden flesh. Eat fresh or use in desserts.",
    keep: "Keep sealed — the aroma travels. Eat fresh fruit within 2–3 days or freeze the flesh in an airtight container." },
  { slug: "jackfruit", name: "Jackfruit", cat: "exotic-fruit", img: "jackfruit", pack: "1 whole fruit (about 12–18 lb)", price: 79.99, origin: "Mexico or Southeast Asia", season: "Most of the year",
    blurb: "The world's largest tree fruit, sweet and fragrant when ripe.",
    taste: "Ripe jackfruit tastes like a blend of banana, pineapple and mango, with a chewy texture. Young green jackfruit is used as a meat substitute.",
    eat: "Oil your knife and hands (the sap is sticky), cut into wedges, remove the core and pull out the yellow bulbs. Remove the seeds — they can be boiled or roasted.",
    keep: "Ripen at room temperature until fragrant, then refrigerate cut bulbs up to 5 days or freeze." },
  { slug: "guava", name: "Pink guava", cat: "exotic-fruit", img: "guava", pack: "2 lb", price: 9.99, origin: "Mexico", season: "Fall to spring",
    blurb: "Fragrant tropical fruit with pink flesh and edible skin.",
    taste: "Sweet and floral, somewhere between strawberry and pear, with a very strong tropical aroma.",
    eat: "Wash and eat whole, skin and all, or slice. The small seeds are edible. Excellent in juice, jam and pastries.",
    keep: "Ripe when it smells fragrant and gives slightly. Refrigerate ripe guavas and eat within 3–4 days." },
  { slug: "papaya", name: "Papaya", cat: "exotic-fruit", img: "papaya", pack: "1 large fruit (about 3 lb)", price: 7.99, origin: "Mexico, Guatemala or Belize", season: "All year",
    blurb: "Sunset-orange flesh, buttery soft and tropical.",
    taste: "Sweet, mellow and musky. A squeeze of lime makes it sing.",
    eat: "Halve lengthwise, scoop out the black seeds and eat with a spoon, or peel and cube.",
    keep: "Ripen at room temperature until mostly yellow, then refrigerate and eat within 3 days." },
  { slug: "star-fruit", name: "Star fruit (carambola)", cat: "exotic-fruit", img: "star-fruit", pack: "4 fruits", price: 9.99, origin: "Florida, Malaysia or Mexico", season: "Late summer to winter",
    blurb: "Waxy golden fruit that slices into perfect stars.",
    taste: "Crisp and juicy, sweet-tart like a mix of apple, grape and citrus.",
    eat: "Wash, trim the brown edges of the ribs and slice crosswise. The skin is edible. Note: people with kidney problems should avoid star fruit.",
    keep: "Ripe when golden yellow. Refrigerate up to a week." },
  // ---------- everyday ----------
  { slug: "ataulfo-mangoes", name: "Ataulfo (honey) mangoes", cat: "everyday-fruit", img: "mango", pack: "4 mangoes", price: 8.99, origin: "Mexico or Ecuador", season: "Spring and summer; Ecuador in winter",
    blurb: "Golden honey mangoes with silky, fiber-free flesh.",
    taste: "Very sweet and creamy with almost no fibers.",
    eat: "Slice the two cheeks off either side of the flat seed, score in a grid and turn inside out.",
    keep: "Ripen at room temperature until the skin wrinkles slightly; then refrigerate up to 5 days." },
  { slug: "bananas", name: "Bananas", cat: "everyday-fruit", img: "banana", pack: "3 lb bunch", price: 4.49, origin: "Ecuador, Guatemala or Costa Rica", season: "All year",
    blurb: "Shipped slightly green so they arrive ready to ripen in your kitchen.",
    taste: "Classic sweet banana flavor once yellow with a few freckles.",
    eat: "Peel and enjoy, slice onto cereal or blend into smoothies.",
    keep: "Keep at room temperature, away from other fruit if you want them to ripen slowly." },
  { slug: "strawberries", name: "Strawberries", cat: "everyday-fruit", img: "strawberry", pack: "2 lb", price: 8.99, origin: "California, Florida or Mexico (by season)", season: "All year",
    blurb: "Red, ripe and fragrant — picked for flavor, not just shelf life.",
    taste: "Sweet and juicy with a bright, berry tang.",
    eat: "Rinse just before eating and hull with a small knife.",
    keep: "Refrigerate unwashed in a single layer and eat within 2–3 days." },
  { slug: "blueberries", name: "Blueberries", cat: "everyday-fruit", img: "blueberry", pack: "2 × 6 oz", price: 7.99, origin: "Mexico or Peru (by season)", season: "All year",
    blurb: "Plump blueberries with a natural silvery bloom.",
    taste: "Sweet with a gentle tartness.",
    eat: "Rinse and eat by the handful, or bake into muffins and pancakes.",
    keep: "Refrigerate unwashed and eat within a week." },
  { slug: "blackberries", name: "Blackberries", cat: "everyday-fruit", img: "blackberry", pack: "2 × 6 oz", price: 8.99, origin: "Mexico", season: "All year",
    blurb: "Glossy, juicy blackberries.",
    taste: "Deep, sweet-tart berry flavor.",
    eat: "Rinse gently just before eating. Great with yogurt or in cobblers.",
    keep: "Refrigerate unwashed and eat within 2–3 days." },
  { slug: "kiwi", name: "Kiwifruit", cat: "everyday-fruit", img: "kiwi", pack: "2 lb (about 8–10 fruits)", price: 6.99, origin: "Chile, Italy or California", season: "All year",
    blurb: "Bright green flesh in a fuzzy brown skin.",
    taste: "Tangy-sweet and juicy with tiny crunchy seeds.",
    eat: "Halve and scoop with a spoon, or peel and slice. The fuzzy skin is edible too.",
    keep: "Ripen at room temperature until it yields slightly, then refrigerate up to 2 weeks." },
  { slug: "valencia-oranges", name: "Valencia oranges", cat: "everyday-fruit", img: "orange", pack: "5 lb", price: 9.99, origin: "Peru, Morocco or the US (by season)", season: "All year",
    blurb: "The juicing orange — thin-skinned and full of juice.",
    taste: "Sweet, bright and juicy with a good acid balance.",
    eat: "Squeeze for fresh juice or peel and eat.",
    keep: "Keep in the fridge for up to 3 weeks." },
  { slug: "lemons", name: "Lemons", cat: "everyday-fruit", img: "lemon", pack: "2 lb", price: 5.99, origin: "California, Mexico or Argentina", season: "All year",
    blurb: "Juicy, fragrant lemons for cooking, baking and drinks.",
    taste: "Bright and sour with aromatic zest.",
    eat: "Roll on the counter before squeezing to get more juice.",
    keep: "Refrigerate in a bag for up to 4 weeks." },
  { slug: "limes", name: "Limes", cat: "everyday-fruit", img: "lime", pack: "2 lb", price: 4.99, origin: "Mexico", season: "All year",
    blurb: "Seedless Persian limes for tacos, drinks and marinades.",
    taste: "Sharp, zesty and aromatic.",
    eat: "Cut into wedges or squeeze fresh into drinks, salsa and dressings.",
    keep: "Refrigerate for up to 3 weeks." },
  { slug: "cantaloupe", name: "Cantaloupe", cat: "everyday-fruit", img: "cantaloupe", pack: "2 melons", price: 7.99, origin: "Guatemala, Honduras or the US", season: "All year",
    blurb: "Netted melons with sweet orange flesh.",
    taste: "Sweet, juicy and fragrant.",
    eat: "Wash the rind, halve, scoop out the seeds and slice.",
    keep: "Ripe when the stem end smells sweet. Refrigerate cut melon and eat within 3 days." },
  { slug: "red-delicious-apples", name: "Red Delicious apples", cat: "everyday-fruit", img: "apple", pack: "3 lb", price: 5.99, origin: "Washington State", season: "All year",
    blurb: "Deep red, crunchy apples for snacking and lunch boxes.",
    taste: "Mild and sweet with a crisp bite.",
    eat: "Wash and eat, or slice with peanut butter.",
    keep: "Refrigerate for up to 4 weeks." },
  // ---------- boxes ----------
  { slug: "tropical-discovery-box-small", name: "Tropical discovery box — small", cat: "fruit-boxes", img: "market", pack: "6–8 varieties, about 6 lb", price: 49.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "A first taste of the tropics — a seasonal mix of our favorite exotic fruit.",
    taste: "A seasonal mix such as mangosteen, rambutan, dragon fruit, passion fruit, guava and honey mangoes.",
    eat: "Our fruit guides (on this site) explain how to tell when each fruit is ripe and how to open it.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer." },
  { slug: "tropical-discovery-box-medium", name: "Tropical discovery box — medium", cat: "fruit-boxes", img: "market", pack: "10–12 varieties, about 10 lb", price: 79.0, origin: "Mixed origins", season: "Contents change with the season", badge: "Best value",
    blurb: "Our most popular box — enough to share with the family.",
    taste: "Everything in the small box plus seasonal specials such as lychee, longan, star fruit, soursop or papaya.",
    eat: "Our fruit guides (on this site) explain how to open and enjoy every fruit.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer." },
  { slug: "tropical-discovery-box-large", name: "Tropical discovery box — large", cat: "fruit-boxes", img: "market", pack: "14–16 varieties, about 16 lb", price: 129.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "The full tour of the tropics for parties, offices and fruit lovers.",
    taste: "Our widest seasonal mix, including rarer fruits when available.",
    eat: "Our fruit guides (on this site) explain how to open and enjoy every fruit.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer." },
  { slug: "exotic-fruit-gift-basket", name: "Exotic fruit gift basket", cat: "fruit-boxes", img: "basket", pack: "10–14 fruits in a reusable basket", price: 69.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "A hand-packed basket of colorful exotic fruit with your gift message.",
    taste: "A colorful mix of seasonal exotic and everyday fruit.",
    eat: "Add your gift message at checkout. Our fruit guides (on this site) explain how to open every fruit.",
    keep: "Eat the softest fruit first." },
  { slug: "exotic-fruit-gift-basket-large", name: "Exotic fruit gift basket — large", cat: "fruit-boxes", img: "basket", pack: "20–30 fruits in a large basket", price: 109.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "A generous showpiece basket for birthdays, thank-yous and the holidays.",
    taste: "A wide mix of seasonal exotic and everyday fruit.",
    eat: "Add your gift message at checkout. Our fruit guides (on this site) explain how to open every fruit.",
    keep: "Eat the softest fruit first." },
  { slug: "deluxe-exotic-collection", name: "Deluxe exotic collection", cat: "fruit-boxes", img: "market", pack: "25+ varieties", price: 299.0, origin: "Mixed origins", season: "Contents change with the season", badge: "Gift",
    blurb: "Our most generous box: 25 or more varieties, including premium fruit.",
    taste: "A wide seasonal selection, including higher-priced fruits such as durian or jackfruit when available.",
    eat: "Add your gift message at checkout. Our fruit guides (on this site) explain how to open every fruit.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer." },
];
export const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));
export const img = (name: string) => `/img/${name}.webp`;
/** Descriptive alt text for a photo in public/img, from its file name. */
export const imgAlt = (name: string) => {
  const special: Record<string, string> = { hero: "Fresh exotic fruit", market: "Fresh fruit at a market", basket: "Basket of fresh fruit" };
  return special[name] ?? `Fresh ${name.replace(/-\d+$/, "").replace(/-/g, " ")}`;
};

// ---------- wholesale (prices from the client, per case, USD; they move with season and quality) ----------
export type Case = {
  slug: string; name: string; pack: string; from: number; range: string; img: string; origin: string;
  perPallet?: number; palletEst?: string; note?: string;
};
export const CASES: Case[] = [
  { slug: "bananas-green", name: "Bananas — green", pack: "40 lb case", from: 15, range: "$15–16 per case", img: "banana", origin: "Ecuador / Central America", perPallet: 48, palletEst: "≈ $720–770 per pallet" },
  { slug: "bananas-yellow", name: "Bananas — yellow (ripened)", pack: "40 lb case", from: 20, range: "$20–23 per case", img: "banana", origin: "Ecuador / Central America", perPallet: 48, palletEst: "≈ $960–1,100 per pallet" },
  { slug: "strawberries", name: "Strawberries", pack: "8 × 1 lb clamshells", from: 36, range: "$36–38 early in the month · around $40 · $50–55 for premium fruit later in the month", img: "strawberry", origin: "California / Mexico", perPallet: 120, palletEst: "≈ $4,300–4,800 per pallet" },
  { slug: "blueberries-peru", name: "Blueberries — Peru", pack: "12 × 6 oz", from: 29, range: "$29–36 per case", img: "blueberry", origin: "Peru" },
  { slug: "blueberries-mexico", name: "Blueberries — Mexico", pack: "12 × 6 oz", from: 34, range: "$34–36 per case", img: "blueberry", origin: "Mexico" },
  { slug: "blackberries", name: "Blackberries", pack: "12 × 6 oz", from: 22, range: "$22 medium size · $32–33 premium quality", img: "blackberry", origin: "Mexico" },
  { slug: "oranges-valencia", name: "Oranges — Valencia", pack: "Case (Peru) · 15 kg / 33 lb (Morocco)", from: 20, range: "$20–21 Peru · $27 Morocco (15 kg)", img: "orange", origin: "Peru / Morocco", perPallet: 50, palletEst: "≈ $1,000–1,350 per pallet" },
  { slug: "lemons", name: "Lemons", pack: "7/10 bushel", from: 35, range: "$35–42 per case", img: "lemon", origin: "US / Mexico", perPallet: 48, palletEst: "≈ $1,700–2,000 per pallet" },
  { slug: "limes", name: "Limes", pack: "16 kg / 35 lb", from: 26, range: "$26–30 per case (mostly $26–28)", img: "lime", origin: "Mexico", perPallet: 50, palletEst: "≈ $1,300–1,500 per pallet" },
  { slug: "cantaloupes", name: "Cantaloupes", pack: "Half box", from: 28, range: "$28–32 per case", img: "cantaloupe", origin: "Central America / US", perPallet: 60, palletEst: "≈ $1,700–1,900 per pallet" },
  { slug: "apples-red-delicious", name: "Apples — Red Delicious", pack: "12 × 3 lb bags", from: 40, range: "$40–42 per case", img: "apple", origin: "Washington State", perPallet: 60, palletEst: "≈ $2,400–2,500 per pallet" },
  { slug: "mangoes-tommy-atkins", name: "Mangoes — Tommy Atkins", pack: "Flat box (count varies by size)", from: 10, range: "$10–12 per flat", img: "mango", origin: "Ecuador", note: "Fruit count per box depends on the size grade." },
  { slug: "kiwifruit", name: "Kiwifruit", pack: "9 kg / 20 lb (30 count) · single layer (33 count)", from: 23, range: "$44 for 9 kg · $23 single layer", img: "kiwi", origin: "Chile", note: "Count per box depends on the pack format." },
];
export const CASE_BY = new Map(CASES.map((c) => [c.slug, c]));
