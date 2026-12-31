// Retail shop (home delivery) and wholesale case list.
// Slugs are permanent URLs — never rename; add a redirect in src/index.ts if one must change.
// Retail prices are starting prices set at launch (USD) — the client can change any of them here.

export type Cat = { slug: string; name: string; short: string; title: string; intro: string; img: string; /** optional mini-markdown shown under the product grid */ more?: string; /** optional page heading (default: name) */ h1?: string; /** optional questions shown under `more`, with FAQPage schema */ faq?: [string, string][] };
export const CATS: Cat[] = [
  {
    slug: "exotic-fruit", name: "Exotic & tropical fruit", short: "Exotic fruit", img: "mangosteen",
    title: "Buy Tropical Fruits & Exotic Fruit Online — US & Canada",
    h1: "Exotic & tropical fruits",
    intro: "Tropical fruits you rarely find at the supermarket — mangosteen, rambutan, lychee, dragon fruit, soursop, durian and more, packed cold and shipped to your door.",
    more: `
## Tropical fruits by taste
Tropical fruits come from warm, frost-free countries, and most never reach an ordinary supermarket. If you know what flavors you like, start here:
- **Sweet and floral:** [lychee](/fruit/lychee), [rambutan](/fruit/rambutan) and [longan](/fruit/longan) — small fruits you peel with your fingers.
- **Sweet and tangy:** [mangosteen](/fruit/mangosteen), [passion fruit](/fruit/passion-fruit) and [star fruit](/fruit/star-fruit).
- **Mild and refreshing:** [dragon fruit](/fruit/dragon-fruit), [yellow dragon fruit](/fruit/yellow-dragon-fruit) and [kiwano](/fruit/kiwano).
- **Rich and creamy:** [soursop](/fruit/soursop), [durian](/fruit/durian), [cherimoya](/fruit/cherimoya), [mamey sapote](/fruit/mamey-sapote) and [sapodilla](/fruit/sapodilla).
- **Classic tropical flavor:** [papaya](/fruit/papaya), [pink guava](/fruit/guava), [jackfruit](/fruit/jackfruit) and [Ataulfo mangoes](/fruit/ataulfo-mangoes).
- **For the kitchen and bar:** [finger limes](/fruit/finger-limes), [Buddha's hand](/fruit/buddhas-hand) and [feijoa](/fruit/feijoa).

Can't decide? A [tropical fruit box](/shop/fruit-boxes) mixes several of them. Our [exotic fruits list](/guides/exotic-fruits-list-names-and-how-to-eat-them) shows what each fruit looks like and how to eat it, and the [season calendar](/guides/exotic-fruit-season-calendar) shows when each one is at its best.

## Tropical fruits in bulk
Juice bars, restaurants and grocers can buy [bulk tropical fruit](/wholesale) by the case, fresh or [frozen](/shop/frozen-fruit).`,
    faq: [
      ["What are tropical fruits?", "Fruits from plants that need a warm, frost-free climate. Bananas, mangoes, papaya and pineapple are the best known; mangosteen, rambutan, durian, soursop and longan are tropical fruits that are harder to find in North America."],
      ["What is the difference between tropical and exotic fruit?", "Tropical describes where a fruit grows. Exotic simply means unfamiliar where you live. Most exotic fruit sold in the US and Canada is tropical, but some is not: feijoa and cherimoya, for example, prefer cooler, subtropical climates."],
      ["Which tropical fruits are available all year?", "Dragon fruit, passion fruit and papaya are grown in several countries, so supply is steady through the year. Mangosteen, lychee, longan and rambutan are seasonal. Each product page shows the season and origin."],
    ],
  },
  {
    slug: "everyday-fruit", name: "Fresh everyday fruit", short: "Everyday fruit", img: "strawberry",
    title: "Fresh Fruit Delivery — Berries, Citrus, Mangoes & Melons",
    intro: "The staples, picked for flavor: berries, citrus, mangoes, kiwi, melons and apples from the same cold chain as our exotic range.",
  },
  {
    slug: "fruit-boxes", name: "Fruit boxes & gift baskets", short: "Boxes & gifts", img: "basket",
    title: "Exotic Fruit Boxes & Tropical Fruit Baskets — Delivered",
    h1: "Exotic fruit boxes & tropical fruit baskets",
    intro: "Mixed exotic fruit boxes in three sizes, hand-packed tropical fruit baskets and a deluxe 25-variety collection. Order for yourself or add a gift message.",
    more: `
## Send fruit online as a gift
Ordering a fruit box online works the same way as ordering fruit for yourself: pick a box or basket, enter the recipient's address at checkout (anywhere in the lower 48 US states, Washington DC or Canada) and add your gift message. Shipping is free within the lower 48 states and DC, and shipping to Canada is quoted by email before you pay. We pack it cold in Ohio — see [how ordering works](/how-to-order).

## What's in each fruit box and basket?
- **[Tropical discovery box — small](/fruit/tropical-discovery-box-small):** 6–8 varieties, about 6 lb. A seasonal mix such as mangosteen, rambutan, dragon fruit, passion fruit, guava and honey mangoes, for one or two people.
- **[Tropical discovery box — medium](/fruit/tropical-discovery-box-medium):** 10–12 varieties, about 10 lb. Everything in the small box plus seasonal specials such as lychee, longan, star fruit, soursop or papaya. Our best value, for a family or an office to share.
- **[Tropical discovery box — large](/fruit/tropical-discovery-box-large):** 14–16 varieties, about 16 lb. Our widest discovery mix, with rarer fruits when available, for parties and serious fruit lovers.
- **[Exotic fruit gift basket](/fruit/exotic-fruit-gift-basket):** 10–14 exotic and everyday fruits, hand-packed in a reusable basket.
- **[Exotic fruit gift basket — large](/fruit/exotic-fruit-gift-basket-large):** 20–30 fruits in a large basket, a centerpiece for a family or a host.
- **[Deluxe exotic collection](/fruit/deluxe-exotic-collection):** 25 or more varieties, including fruits such as durian or jackfruit when available.

## Fruit gifts by occasion
- **Christmas, New Year and other holidays:** the [large basket](/fruit/exotic-fruit-gift-basket-large) for a host, or a [custom holiday box](/fruit/holiday-exotic-fruit-gift-box). For February, see [Lunar New Year fruit gifts](/guides/lunar-new-year-fruit-gifts).
- **Birthdays and thank-yous:** the [gift basket](/fruit/exotic-fruit-gift-basket), or a [medium discovery box](/fruit/tropical-discovery-box-medium) for someone who loves trying new food.
- **Get-well and "thinking of you":** the [gift basket](/fruit/exotic-fruit-gift-basket), because it needs no cooking. Send it to a home address; hospitals have their own rules on food gifts.
- **Clients, staff and events:** [corporate fruit gift boxes](/fruit/corporate-fruit-gift-boxes), one quote for many addresses.

Box contents change with the season, so each one is packed with the best exotic fruit we have that week. For ideas on who gets which box, read our [exotic fruit gift box guide](/guides/exotic-fruit-gift-box-holiday-guide). Ordering boxes for a team, clients or an event? Ask about [wholesale](/wholesale).

## Holiday, corporate and single-fruit boxes
Need something the shop doesn't list? We build gifts and bulk boxes to order, priced by quote:
- **[Holiday exotic fruit gift box](/fruit/holiday-exotic-fruit-gift-box):** a custom box for Christmas, Lunar New Year or Diwali, packed with the best fruit of the season.
- **[Corporate fruit gift boxes](/fruit/corporate-fruit-gift-boxes):** one gift sent to many clients or staff, with your message on every card.
- **[Mangosteen box](/fruit/mangosteen-box)** and **[dragon fruit box](/fruit/dragon-fruit-box):** a full box of one favorite fruit for families, parties and fans.`,
    faq: [
      ["What comes in an exotic fruit box?", "A seasonal mix. The small box has 6–8 varieties, the medium 10–12, the large 14–16 and the deluxe collection 25 or more. Mangosteen, rambutan, dragon fruit, passion fruit, guava, lychee and star fruit are typical, depending on what is in season."],
      ["Do you have an exotic fruit subscription box?", "There is no subscription on this site. Every exotic fruit box is a one-time order, so nothing renews and nothing is charged automatically. If you'd like fruit again, place a new order; because contents follow the season, the next box is usually different."],
      ["What is the difference between a fruit box and a fruit basket?", "A box is chosen for variety and is best for tasting new fruit. A basket is hand-packed to be displayed and given, in a basket the recipient can keep."],
      ["Where do you deliver fruit boxes?", "To street addresses in the lower 48 US states, Washington DC and Canada. We don't deliver to Alaska, Hawaii or P.O. boxes. Shipping is free in the US; for Canada it is quoted by email before you pay anything."],
    ],
  },
  {
    slug: "frozen-fruit", name: "Frozen tropical fruit & pulp", short: "Frozen fruit", img: "soursop",
    title: "Frozen Tropical Fruit & Pulp — Durian, Soursop, Açaí",
    intro: "Frozen durian, soursop (guanábana) pulp, açaí and jackfruit for juice bars, restaurants, stores and home freezers — sourced to order and priced by quote.",
    more: `
## Buying frozen tropical fruit
Need [bulk tropical fruit](/wholesale) for a business? Order frozen and fresh together by the case on the wholesale page. Frozen pulp and fruit let you serve soursop, açaí or durian all year, whatever the fresh season. Every frozen item here is **sourced to order**: ask for a price and we confirm the pack size, brand options, availability and a delivery quote before you pay anything.

- **Businesses:** juice bars, smoothie shops, restaurants, bakeries and grocers usually buy frozen pulp by the case. Use the [wholesale quote form](/wholesale) (minimum order $1,000, mixed with fresh fruit if you like) and list the frozen items in the "exotic fruit or other items" box.
- **Home buyers:** ask on the product page. Frozen goods ship separately from our fresh cold-packed boxes, so we tell you whether and how we can ship them frozen to your address before you order.

Prefer fresh? See [fresh soursop](/fruit/soursop), [durian](/fruit/durian) and [jackfruit](/fruit/jackfruit), and our guide to [storing and ripening tropical fruit](/guides/how-to-store-and-ripen-tropical-fruit).`,
  },
];
export const CAT_BY = new Map(CATS.map((c) => [c.slug, c]));

export type Product = {
  slug: string; name: string; cat: string; img: string; img2?: string;
  /** USD. Leave it out for "Price on request": the item is never added to the cart or checkout — buyers ask for a quote instead. */
  price?: number;
  pack: string; origin: string; season: string;
  blurb: string; taste: string; eat: string; keep: string; badge?: string;
  /** optional: other spellings / names shown on the product page ("Also spelled …") */
  aka?: string;
  /** optional: custom <title> and meta description (default: built from name, pack and blurb) */
  seoTitle?: string; seoDesc?: string;
  /** optional mini-markdown shown on the product page above "How ordering works" */
  about?: string;
  /** true when the photo does not show exactly this item (wrong variety, or a generic market photo). Google rejects those, so the item stays out of /merchant-feed.xml until a real photo is added — then delete this line. */
  photoPending?: boolean;
};
/** True when the product has a real price and can go in the cart. */
export const hasPrice = (p: Product): p is Product & { price: number } => typeof p.price === "number" && Number.isFinite(p.price) && p.price > 0;
/** Product that may be ordered through the cart (known slug with a real price). Price-on-request items return undefined. */
export const orderable = (slug: string) => { const p = BY_SLUG.get(slug); return p && hasPrice(p) ? p : undefined; };

export const PRODUCTS: Product[] = [
  // ---------- exotic ----------
  { slug: "mangosteen", name: "Mangosteen", cat: "exotic-fruit", img: "mangosteen", img2: "mangosteen-2", pack: "1 lb (about 6–8 fruits)", price: 14.99, origin: "Thailand, Mexico or Puerto Rico (by season)", season: "Best supply spring to fall", badge: "Featured",
    aka: "mongosteen, mangostine, mangustine, mangostien or mangostein; măng cụt in Vietnamese, manggis in Malay and Indonesian",
    seoTitle: "Mangosteen Fruit — Buy Fresh Mangosteens Online, US & Canada",
    seoDesc: "Buy fresh mangosteen fruit online: sweet, tangy purple mangosteens from Thailand, Mexico or Puerto Rico, packed cold in Ohio for the US and Canada.",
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
    seoTitle: "Buy Fresh Lychee Fruit Online — Imported, US & Canada",
    seoDesc: "Where to buy fresh lychee: order imported or US-grown lychee fruit online in 1 lb packs, packed cold in Ohio for the lower 48, DC and Canada.",
    blurb: "Perfumed, translucent fruit in a bumpy pink-red shell.",
    taste: "Very sweet with a rose-like perfume and crisp, juicy flesh.",
    eat: "Peel the thin shell with your fingers and eat around the shiny brown seed. Great in cocktails, fruit salads and with ice cream.",
    keep: "Refrigerate and eat within 5 days. The shell browns quickly but the fruit stays good." },
  { slug: "longan", name: "Longan", cat: "exotic-fruit", img: "longan", img2: "longan-2", pack: "1 lb", price: 8.99, origin: "Thailand or Vietnam", season: "Summer and fall",
    blurb: "The \"dragon's eye\": a small tan fruit with sweet, clear flesh.",
    taste: "Sweet and musky, a little like a milder lychee with a hint of caramel.",
    eat: "Pinch the thin shell to crack it, peel and pop the fruit off the round black seed.",
    keep: "Refrigerate and eat within a week." },
  { slug: "dragon-fruit", name: "Dragon fruit (pitaya)", cat: "exotic-fruit", img: "dragon-fruit", img2: "dragon-fruit-2", pack: "2 fruits", price: 12.99, origin: "Ecuador, Vietnam or Mexico", season: "All year",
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
  // ---------- exotic, price on request (sourced to order — no price field, so they can only be quoted) ----------
  { slug: "cherimoya", name: "Cherimoya (custard apple)", cat: "exotic-fruit", img: "art/cherimoya.svg", pack: "By the piece or by the case — quoted on request", origin: "California, Chile, Peru or Spain (by season)", season: "Mainly winter and spring",
    aka: "chirimoya, chirimoyo; often called custard apple",
    seoTitle: "Cherimoya (Custard Apple) — Buy Online, US & Canada",
    seoDesc: "Order cherimoya, the creamy custard apple from the Andes, sourced to order and packed cold in Ohio for homes and businesses in the US and Canada. Ask a price.",
    blurb: "A heart-shaped green fruit with creamy, spoonable white flesh.",
    taste: "Sweet and creamy, often compared to banana, pineapple and vanilla custard, with a soft, sherbet-like texture.",
    eat: "When it gives like a ripe avocado, cut it in half and eat the flesh with a spoon. Spit out the large black seeds — they are not edible.",
    keep: "Ripen at room temperature until it yields to gentle pressure (the skin may darken a little), then refrigerate and eat within a day or two.",
    about: `## About cherimoya
Cherimoya (Annona cherimola) is a subtropical fruit native to the Andes, now grown in California, Chile, Peru and southern Spain. Each fruit is roughly the size of a large apple to a grapefruit, with green, scaly skin and smooth white flesh dotted with big black seeds.

Home buyers love it chilled and eaten with a spoon; pastry chefs and juice bars use it in mousses, ice cream and licuados. Because cherimoya bruises easily and ripens fast, we source it to order rather than keeping it on the shelf.

**When you ask for a price, tell us:** how many fruits (or cases) you need, whether you want them ready to eat or firm to ripen at home, and your delivery ZIP or postal code.` },
  { slug: "sapodilla", name: "Sapodilla (chico, chikoo)", cat: "exotic-fruit", img: "art/sapodilla.svg", pack: "By the pound or by the case — quoted on request", origin: "Mexico, Central America or Florida (by season)", season: "Varies by origin; best supply late winter to summer",
    aka: "chico, chikoo, chiku, níspero, zapote chico or sapota",
    seoTitle: "Sapodilla (Chikoo) Fruit — Buy Online, US & Canada",
    seoDesc: "Order sapodilla (chico, chikoo, níspero), the brown-sugar tropical fruit, sourced to order and packed cold in Ohio for the US and Canada. Ask us for a price.",
    blurb: "A small brown fruit with malty, brown-sugar flesh.",
    taste: "Very sweet, like brown sugar, pear and caramel, with a soft, slightly grainy texture when fully ripe.",
    eat: "Wait until it is soft all over, then halve it and scoop out the flesh, or peel and slice. Remove the shiny black seeds — don't eat them.",
    keep: "Ripen at room temperature until soft (unripe sapodilla tastes astringent and chalky). Refrigerate ripe fruit and eat within 2–3 days.",
    about: `## About sapodilla
Sapodilla (Manilkara zapota) grows across Mexico, Central America, the Caribbean, South Florida and South and Southeast Asia. It is known as **chico** or **níspero** in Latin American markets and **chikoo** or **chiku** in Indian and Pakistani homes, where it goes into milkshakes and ice cream.

The fruit is about the size of a small apple, with thin, sandy-brown skin. It must be fully soft before eating, so we usually send it firm with ripening instructions.

**When you ask for a price, tell us:** how many pounds or cases you need, the name you know it by (chico, chikoo, níspero), whether it's for home or a business, and your delivery ZIP or postal code.` },
  { slug: "mamey-sapote", name: "Mamey sapote", cat: "exotic-fruit", img: "art/mamey-sapote.svg", pack: "By the piece or by the case — quoted on request", origin: "Florida, Mexico, Guatemala or the Dominican Republic (by season)", season: "Florida mainly summer; imports most of the year",
    aka: "mamey, mamey colorado, zapote or sapote",
    seoTitle: "Mamey Sapote — Buy Mamey Fruit Online, US & Canada",
    seoDesc: "Order mamey sapote with salmon-orange flesh for batidos, ice cream and desserts, sourced to order and packed cold in Ohio for the US and Canada. Ask a price.",
    blurb: "A football-shaped brown fruit with silky salmon-orange flesh.",
    taste: "Rich and sweet — like sweet potato, pumpkin pie, apricot and almond — with a smooth, creamy texture.",
    eat: "When it gives slightly, cut it lengthwise, remove the large glossy seed and scoop out the flesh. Blend into a batido (milkshake) or eat it chilled.",
    keep: "Ripen at room temperature. Scratch the skin near the stem with a fingernail: salmon-orange underneath means it's ripening; green means wait. Refrigerate ripe fruit and eat within 2–3 days, or freeze the flesh.",
    about: `## About mamey sapote
Mamey sapote (Pouteria sapota) is a large tropical fruit from Mexico and Central America, also grown in South Florida and the Caribbean. One fruit usually weighs between one and several pounds, with rough brown skin and dense, salmon-colored flesh around one or two big seeds.

It's a favorite in Cuban, Mexican and Central American homes — **batido de mamey** is the classic — and a staple for ice cream shops, bakeries and juice bars that serve those communities.

**When you ask for a price, tell us:** how many fruits or cases you need, roughly what size, whether you want them ready to eat or firm, and your delivery ZIP or postal code.` },
  { slug: "kiwano", name: "Kiwano (horned melon)", cat: "exotic-fruit", img: "art/kiwano.svg", pack: "By the piece or by the case — quoted on request", origin: "New Zealand and other warm-climate growers (by season)", season: "Most of the year",
    aka: "horned melon, African horned cucumber or jelly melon",
    seoTitle: "Kiwano (Horned Melon) — Buy Online, US & Canada",
    seoDesc: "Order kiwano, the spiky orange horned melon with lime-green jelly inside, sourced to order and packed cold in Ohio for the US and Canada. Ask us for a price.",
    blurb: "A spiky orange fruit full of lime-green, jelly-like pulp.",
    taste: "Mild and refreshing — cucumber, banana and a little lime — with soft seeds in a juicy jelly.",
    eat: "Cut it in half lengthwise and squeeze or spoon out the green jelly. Add a pinch of sugar or salt, or spoon it into drinks, salsas and fruit salads.",
    keep: "Ripe when the skin is bright yellow-orange. It keeps well at room temperature for a week or more — no need to refrigerate.",
    about: `## About kiwano
Kiwano (Cucumis metuliferus) is a melon relative from Africa, grown commercially in New Zealand and other warm regions. It's about the size of a large egg to a small mango, with a tough orange rind covered in short horns.

Because the rind is so sturdy and it keeps for weeks, kiwano is popular with grocers and caterers as a display fruit and with bartenders for garnishes. At home, kids love scooping out the green jelly.

**When you ask for a price, tell us:** how many pieces or cases you need, what they're for (eating, display, garnish) and your delivery ZIP or postal code.` },
  { slug: "feijoa", name: "Feijoa (pineapple guava)", cat: "exotic-fruit", img: "art/feijoa.svg", pack: "By the pound or by the case — quoted on request", origin: "New Zealand, Colombia or California (by season)", season: "Short seasons: New Zealand spring imports, California fall",
    aka: "pineapple guava, guavasteen",
    seoTitle: "Feijoa (Pineapple Guava) — Buy Online, US & Canada",
    seoDesc: "Order feijoa, the fragrant pineapple guava, sourced to order in its short seasons and packed cold in Ohio for homes and businesses in the US and Canada.",
    blurb: "A small green, egg-shaped fruit with a heady pineapple-guava perfume.",
    taste: "Sweet-tart and very aromatic, like pineapple, guava and a hint of mint, with a slightly gritty, jelly-centered flesh.",
    eat: "Cut in half and scoop out the flesh with a teaspoon. Great in smoothies, chutney, crumbles and cocktails.",
    keep: "Ripe when it gives slightly and smells fragrant. Eat within a few days; refrigerate ripe fruit and use quickly — feijoa doesn't keep long.",
    about: `## About feijoa
Feijoa (Acca sellowiana), also called **pineapple guava**, comes from southern Brazil, Uruguay and Argentina. It is a big favorite in New Zealand and is also grown in Colombia and California. The fruit is green even when ripe, about the size of a large egg.

Feijoa has short seasons and a short shelf life, which is why it's hard to find in North American stores. Fans from New Zealand, chefs and cocktail bars are the usual buyers.

**When you ask for a price, tell us:** how many pounds or cases you need, any preferred origin, and your delivery ZIP or postal code. We'll tell you when the next season's fruit is available.` },
  { slug: "buddhas-hand", name: "Buddha's hand citron", cat: "exotic-fruit", img: "art/buddhas-hand.svg", pack: "By the piece or by the case — quoted on request", origin: "California (main US supply) or imported", season: "Late fall and winter",
    aka: "fingered citron, Buddha's hand fruit",
    seoTitle: "Buddha's Hand Citron — Buy Online, US & Canada",
    seoDesc: "Order Buddha's hand, the fragrant fingered citron for zest, candied peel and holiday displays, sourced to order and packed cold in Ohio for the US and Canada.",
    blurb: "A fingered, bright yellow citron with an intense lemon-violet perfume.",
    taste: "Almost all rind and pith with no juice or pulp. The zest is floral and lemony; the white pith is mild, not bitter.",
    eat: "Snap off a finger, zest it over desserts and fish, slice it thinly into salads, candy the peel or infuse it in vodka, sugar or honey.",
    keep: "Keep at room temperature for about a week as a fragrant centerpiece, or refrigerate for up to two weeks.",
    about: `## About Buddha's hand
Buddha's hand (Citrus medica var. sarcodactylis) is a citron whose fruit splits into finger-like sections. It comes mostly from California in the US and is in season from late fall through winter, just in time for the holidays.

It is used for zest, candied peel and infusions by pastry chefs and bartenders, and as a symbolic and fragrant fruit for Lunar New Year and Tết offerings — see our [Lunar New Year fruit gifts guide](/guides/lunar-new-year-fruit-gifts).

**When you ask for a price, tell us:** how many pieces you need, any size preference (open "hand" or closed "fist"), the date you need them by and your delivery ZIP or postal code.` },
  { slug: "finger-limes", name: "Finger limes (citrus caviar)", cat: "exotic-fruit", img: "art/finger-limes.svg", pack: "By the clamshell or by the pound — quoted on request", origin: "California or Australia (by season)", season: "Mainly late summer to winter",
    aka: "citrus caviar, caviar lime, Australian finger lime",
    seoTitle: "Finger Limes (Citrus Caviar) — Buy Online, US & Canada",
    seoDesc: "Order finger limes, the Australian citrus caviar loved by chefs and bartenders, sourced to order and packed cold in Ohio for the US and Canada. Ask for a price.",
    blurb: "Finger-shaped limes filled with tiny, popping citrus pearls.",
    taste: "Bright and tart like lime, with a hint of grapefruit or herbs depending on the variety. The pearls burst on the tongue.",
    eat: "Cut a finger lime in half across the middle and squeeze gently — the pearls slide out. Spoon them over oysters, sushi, ceviche, salads and cocktails.",
    keep: "Refrigerate in a closed container and use within two to three weeks. The pearls also freeze well.",
    about: `## About finger limes
Finger limes (Citrus australasica) are a native Australian citrus, now also grown in California. Each fruit is about the length of a finger, with green, purple, red or brown skin, and the vesicles inside — "citrus caviar" — can be green, pink, red or pale yellow.

Restaurants, sushi bars, oyster bars and cocktail bars are the main buyers; home cooks buy them for special dinners and the holidays. They are usually sold in small clamshells or by the pound.

**When you ask for a price, tell us:** how much you need (clamshells or pounds), any color preference, how often you'd like them and your delivery ZIP or postal code.` },
  { slug: "yellow-dragon-fruit", name: "Yellow dragon fruit (yellow pitahaya)", cat: "exotic-fruit", img: "art/yellow-dragon-fruit.svg", pack: "By the piece or by the case — quoted on request", origin: "Ecuador or Colombia", season: "Most of the year",
    aka: "yellow pitaya, pitahaya amarilla, Selenicereus megalanthus",
    seoTitle: "Yellow Dragon Fruit (Pitahaya) — Buy Online, US & Canada",
    seoDesc: "Order yellow dragon fruit (pitahaya amarilla) from Ecuador and Colombia, the sweetest pitaya, sourced to order and packed cold in Ohio for the US and Canada.",
    blurb: "Golden-skinned dragon fruit with extra-sweet white flesh.",
    taste: "Noticeably sweeter than red dragon fruit, with juicy, translucent white flesh and crunchy black seeds — like a honeyed pear and kiwi.",
    eat: "Cut in half lengthwise and scoop out the flesh with a spoon, or cut into wedges. Chill it first for the best flavor.",
    keep: "Ripe when the skin is an even deep yellow with no green and gives slightly to a gentle press. Refrigerate ripe fruit and eat within 4–5 days.",
    about: `## About yellow dragon fruit
Yellow dragon fruit, or **pitahaya amarilla** (Selenicereus megalanthus), is a different species from the pink-skinned dragon fruit. It's smaller, with bumpy golden skin (the spines are removed before export) and white flesh with larger black seeds. Most fruit in North America comes from Ecuador and Colombia.

Its sweetness makes it a favorite for eating fresh, for fruit platters and for premium gift boxes. Read [how to tell if a yellow dragon fruit is ripe](/guides/how-to-tell-if-dragon-fruit-is-ripe), or try our regular [red dragon fruit](/fruit/dragon-fruit).

**When you ask for a price, tell us:** how many fruits or cases you need, whether it's for home or a business, and your delivery ZIP or postal code.` },
  // ---------- everyday ----------
  { slug: "ataulfo-mangoes", name: "Ataulfo (honey) mangoes", cat: "everyday-fruit", img: "mango", photoPending: true, pack: "4 mangoes", price: 8.99, origin: "Mexico or Ecuador", season: "Spring and summer; Ecuador in winter",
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
  { slug: "cantaloupe", name: "Cantaloupe", cat: "everyday-fruit", img: "cantaloupe", photoPending: true, pack: "2 melons", price: 7.99, origin: "Guatemala, Honduras or the US", season: "All year",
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
  { slug: "tropical-discovery-box-small", name: "Tropical discovery box — small", cat: "fruit-boxes", img: "market", photoPending: true, pack: "6–8 varieties, about 6 lb", price: 49.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "A first taste of the tropics — a seasonal mix of our favorite exotic fruit.",
    taste: "A seasonal mix such as mangosteen, rambutan, dragon fruit, passion fruit, guava and honey mangoes.",
    eat: "Our fruit guides (on this site) explain how to tell when each fruit is ripe and how to open it.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer.",
    seoTitle: "Exotic Fruit Box, Small (6–8 Varieties) — US & Canada" },
  { slug: "tropical-discovery-box-medium", name: "Tropical discovery box — medium", cat: "fruit-boxes", img: "market", photoPending: true, pack: "10–12 varieties, about 10 lb", price: 79.0, origin: "Mixed origins", season: "Contents change with the season", badge: "Best value",
    blurb: "Our mid-size box — enough to share with the family.",
    taste: "Everything in the small box plus seasonal specials such as lychee, longan, star fruit, soursop or papaya.",
    eat: "Our fruit guides (on this site) explain how to open and enjoy every fruit.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer.",
    seoTitle: "Exotic Fruit Box, Medium (10–12 Varieties) — US & Canada" },
  { slug: "tropical-discovery-box-large", name: "Tropical discovery box — large", cat: "fruit-boxes", img: "market", photoPending: true, pack: "14–16 varieties, about 16 lb", price: 129.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "The full tour of the tropics for parties, offices and fruit lovers.",
    taste: "Our widest seasonal mix, including rarer fruits when available.",
    eat: "Our fruit guides (on this site) explain how to open and enjoy every fruit.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer.",
    seoTitle: "Exotic Fruit Box, Large (14–16 Varieties) — US & Canada" },
  { slug: "exotic-fruit-gift-basket", name: "Exotic fruit gift basket", cat: "fruit-boxes", img: "basket", photoPending: true, pack: "10–14 fruits in a reusable basket", price: 69.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "A hand-packed basket of colorful exotic fruit with your gift message.",
    taste: "A colorful mix of seasonal exotic and everyday fruit.",
    eat: "Add your gift message at checkout. Our fruit guides (on this site) explain how to open every fruit.",
    keep: "Eat the softest fruit first." },
  { slug: "exotic-fruit-gift-basket-large", name: "Exotic fruit gift basket — large", cat: "fruit-boxes", img: "basket", photoPending: true, pack: "20–30 fruits in a large basket", price: 109.0, origin: "Mixed origins", season: "Contents change with the season",
    blurb: "A generous showpiece basket for birthdays, thank-yous and the holidays.",
    taste: "A wide mix of seasonal exotic and everyday fruit.",
    eat: "Add your gift message at checkout. Our fruit guides (on this site) explain how to open every fruit.",
    keep: "Eat the softest fruit first." },
  { slug: "deluxe-exotic-collection", name: "Deluxe exotic collection", cat: "fruit-boxes", img: "market", photoPending: true, pack: "25+ varieties", price: 299.0, origin: "Mixed origins", season: "Contents change with the season", badge: "Gift",
    blurb: "Our most generous box: 25 or more varieties, including premium fruit.",
    taste: "A wide seasonal selection, including higher-priced fruits such as durian or jackfruit when available.",
    eat: "Add your gift message at checkout. Our fruit guides (on this site) explain how to open every fruit.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer.",
    seoTitle: "Deluxe Exotic Fruit Box (25+ Varieties) — US & Canada" },
  // ---------- boxes, price on request ----------
  { slug: "mangosteen-box", name: "Mangosteen box (bulk)", cat: "fruit-boxes", img: "mangosteen-2", img2: "mangosteen", pack: "Full box of mangosteen — weight confirmed with your quote", origin: "Thailand, Mexico or Puerto Rico (by season)", season: "Best supply spring to fall",
    aka: "mangostien box, mongosteen box",
    seoTitle: "Mangosteen Box — Buy Mangosteen in Bulk, US & Canada",
    seoDesc: "Order a full box of fresh mangosteen for your family, a party or a gift — sourced to order and packed cold in Ohio for the US and Canada. Ask for a box price.",
    blurb: "A whole box of the \"queen of fruits\" for families, parties and true fans.",
    taste: "Sweet and lightly tangy, with notes of peach, lychee and vanilla — the same fruit as our 1 lb pack, by the box.",
    eat: "Press the shell gently with both thumbs or score around the middle, twist off the top and lift out the white segments. See our mangosteen guide for tips.",
    keep: "Eat within 3–4 days of arrival. Keep at room temperature for a day or two, or refrigerate to slow ripening.",
    about: `## A full box of mangosteen
Our [1 lb mangosteen pack](/fruit/mangosteen) is perfect for a first taste. When you want more — for a big family, a party, a gift or to share with neighbors — ask for a full box instead. Box weights vary by origin and season, so we confirm the exact weight, fruit count and price with your quote.

Supply moves through the year: Thai fruit dominates the spring and summer, with Mexican and Puerto Rican fruit at other times. New to mangosteen? Read [what mangosteen tastes like and how to eat it](/guides/what-is-mangosteen-and-how-to-eat-it).

**When you ask for a price, tell us:** how many boxes, whether it's a gift (we'll add your message) and your delivery ZIP or postal code. Stores and restaurants buying by the case can use the [wholesale form](/wholesale).` },
  { slug: "dragon-fruit-box", name: "Dragon fruit box — red, white or yellow (bulk)", cat: "fruit-boxes", img: "dragon-fruit-2", img2: "dragon-fruit", pack: "Full box of dragon fruit — count confirmed with your quote", origin: "Ecuador, Colombia, Vietnam or Mexico (by variety)", season: "All year",
    aka: "pitaya box, pitahaya box",
    seoTitle: "Dragon Fruit Box — Bulk Pitaya Delivered, US & Canada",
    seoDesc: "Order a box of dragon fruit: white-flesh, red-flesh or yellow pitaya, or a mix, sourced to order and packed cold in Ohio for the US and Canada. Ask for a price.",
    blurb: "A box of dragon fruit in the variety you choose — or a colorful mix.",
    taste: "White-flesh pitaya is mild and refreshing; red-flesh is a little sweeter and berry-like; yellow pitahaya is the sweetest of all.",
    eat: "Halve lengthwise and scoop, or peel and cube for smoothie bowls, fruit platters and drinks.",
    keep: "Ripe fruit gives slightly to a gentle press. Refrigerate ripe fruit and eat within 3–5 days.",
    about: `## A box of dragon fruit, your way
Dragon fruit comes in three main types: pink skin with white flesh, pink skin with red or magenta flesh, and [yellow dragon fruit](/fruit/yellow-dragon-fruit) with white flesh. A full box is the best way to buy for smoothie bowls, parties and big households — or as a striking gift.

Tell us whether you'd like one type or a mix; availability of red-flesh and yellow fruit depends on the season, so we confirm what we can pack with your quote. Our [dragon fruit ripeness guide](/guides/how-to-tell-if-dragon-fruit-is-ripe) explains what to look for. For a smaller order, buy [dragon fruit by the pair](/fruit/dragon-fruit).

**When you ask for a price, tell us:** which type(s), how many boxes and your delivery ZIP or postal code. Juice bars and cafés can also order by the case on the [wholesale page](/wholesale).` },
  { slug: "holiday-exotic-fruit-gift-box", name: "Holiday exotic fruit gift box (custom)", cat: "fruit-boxes", img: "basket", img2: "market", pack: "Built to order — size and contents agreed with you", origin: "Mixed origins", season: "Christmas, New Year, Lunar New Year, Diwali and other holidays",
    seoTitle: "Holiday Exotic Fruit Gift Box — Custom Christmas Fruit Gift",
    seoDesc: "A custom holiday exotic fruit gift box for Christmas, Lunar New Year or Diwali: you choose the budget and fruit, we pack it cold in Ohio for the US and Canada.",
    blurb: "A custom holiday fruit gift — you set the budget, we fill it with the best of the season.",
    taste: "Seasonal exotic fruit such as mangosteen, dragon fruit, passion fruit, seasonal citrus, Buddha's hand or pomelo when available, plus your favorites.",
    eat: "Every box comes with your gift message. Our fruit guides (on this site) explain how to open and enjoy each fruit.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer.",
    about: `## A holiday fruit gift built for one person
Our [gift baskets](/fruit/exotic-fruit-gift-basket) and [deluxe collection](/fruit/deluxe-exotic-collection) are ready to order. If you want something more personal for the holidays — a particular fruit the recipient loves, a set budget, a red-and-gold box for Lunar New Year, or several gifts to different addresses — ask us for a custom holiday box.

Winter is a good season for exotic fruit gifts: dragon fruit, passion fruit and Buddha's hand travel well in the cold. Read our [exotic fruit gift box guide](/guides/exotic-fruit-gift-box-holiday-guide) and [Lunar New Year fruit gifts](/guides/lunar-new-year-fruit-gifts) for ideas.

**When you ask for a price, tell us:** your budget per box, any fruit to include or avoid, the occasion and date, the number of recipients and their ZIP or postal codes, and your gift message.` },
  { slug: "corporate-fruit-gift-boxes", name: "Corporate exotic fruit gift boxes", cat: "fruit-boxes", img: "market", img2: "basket", pack: "From a few boxes to hundreds — priced by quote", origin: "Mixed origins", season: "All year; book early for the holidays",
    seoTitle: "Corporate Fruit Gift Boxes — Exotic Fruit for Clients & Staff",
    seoDesc: "Corporate exotic fruit gift boxes for clients and staff: one order, many addresses across the US and Canada, your message on every card. Ask for a quote today.",
    blurb: "Exotic fruit gifts for clients, staff and events — one order, many addresses.",
    taste: "A seasonal mix of exotic and everyday fruit at the budget per box you choose, the same quality as our retail boxes.",
    eat: "Each box carries your company's message. Recipients get a card pointing to our free fruit guides.",
    keep: "Eat the softest fruit first; firmer fruit keeps a few days longer.",
    about: `## Fruit gifts for your clients and team
A box of exotic fruit is a memorable, shareable thank-you for clients, employees, partners and event guests. Send us one list of recipients and one budget per box, and we quote the fruit, packing and shipping for every address in the lower 48 US states, Washington DC and Canada.

We pack every box cold in our warehouse in Perrysburg, Ohio. Ask about a mixed tropical box, a single-fruit box such as [mangosteen](/fruit/mangosteen-box), or office fruit for a meeting or event. Read [office fruit delivery and corporate fruit gifts](/guides/office-fruit-delivery-and-corporate-fruit-gifts) for planning tips.

**When you ask for a price, tell us:** the number of boxes, budget per box, the date they should arrive around, whether recipients are in the US, Canada or both, and your card message. You can also send the request through the [wholesale form](/wholesale).` },
  // ---------- frozen, price on request ----------
  { slug: "frozen-durian-pulp", name: "Frozen durian pulp (seedless)", cat: "frozen-fruit", img: "art/frozen-durian-pulp.svg", pack: "Frozen packs or food-service cases — size confirmed with your quote", origin: "Thailand, Malaysia or Vietnam (by brand)", season: "All year (frozen)",
    aka: "frozen durian flesh, durian paste",
    seoTitle: "Frozen Durian Pulp (Seedless) — Buy Online, US & Canada",
    seoDesc: "Order frozen seedless durian pulp for desserts, smoothies and bakeries, sourced to order from Thailand, Malaysia or Vietnam for the US and Canada.",
    blurb: "Ripe durian flesh, seeds removed and frozen — ready for desserts and drinks.",
    taste: "Rich, creamy and sweet with caramel and almond notes, and the famous durian aroma (milder when frozen).",
    eat: "Thaw in the fridge, still sealed. Eat half-frozen like ice cream, or blend into smoothies, cakes, crepes, ice cream and sticky rice.",
    keep: "Keep frozen until needed. Once thawed, keep sealed in the fridge and use within a day or two — don't refreeze.",
    about: `## About frozen durian pulp
Frozen durian pulp is ripe durian flesh with the seeds removed, packed and frozen soon after opening. Monthong (Thai) is the most common variety; Malaysian varieties such as Musang King are also sold frozen. It saves opening a whole spiky fruit and is easy to portion.

Bakeries, dessert shops, bubble-tea and smoothie bars use it all year; home buyers use it when fresh durian is out of season. For the whole fruit, see [durian](/fruit/durian) and our guide [what does durian taste like](/guides/what-does-durian-taste-like).

**When you ask for a price, tell us:** the quantity, any variety or brand preference, whether it's for a business or home, and your delivery ZIP or postal code — we'll confirm how we can ship it frozen.` },
  { slug: "frozen-soursop-pulp", name: "Frozen soursop (guanábana) pulp", cat: "frozen-fruit", img: "art/frozen-soursop-pulp.svg", pack: "Frozen retail packs (often 14 oz) or food-service cases — confirmed with your quote", origin: "Colombia, Ecuador, Mexico or the Caribbean (by brand)", season: "All year (frozen)",
    aka: "guanábana pulp, graviola pulp, pulpa de guanábana",
    seoTitle: "Frozen Soursop (Guanábana) Pulp — Buy Online, US & Canada",
    seoDesc: "Order frozen soursop (guanábana) pulp for juices, batidos, smoothies and ice cream, sourced to order for homes and businesses in the US and Canada. Ask a price.",
    blurb: "Seedless guanábana pulp, frozen for juices, batidos and ice cream all year.",
    taste: "Creamy and tangy — pineapple, strawberry and citrus with a custard-like body, just like the fresh fruit.",
    eat: "Thaw slightly and blend with water or milk, sugar and ice for jugo or batido de guanábana, or churn into ice cream and popsicles.",
    keep: "Keep frozen. Thaw only what you need; use thawed pulp within 24 hours and don't refreeze.",
    about: `## About frozen soursop pulp
Soursop — **guanábana** in Spanish, **graviola** in Portuguese — has a short shelf life when fresh, so most of the soursop sold in North America is frozen pulp. It's made from ripe fruit with the seeds and skin removed, and is widely sold in retail packs (14 oz is a common size) and larger food-service packs.

Juice bars, Latin and Caribbean restaurants, ice cream makers and home cooks are the usual buyers. For the whole fruit, see [fresh soursop](/fruit/soursop) and [how to eat soursop](/guides/how-to-eat-soursop).

**When you ask for a price, tell us:** the quantity (packs or cases), whether you want unsweetened pulp, any brand preference and your delivery ZIP or postal code.` },
  { slug: "frozen-acai-pulp", name: "Frozen açaí pulp (unsweetened)", cat: "frozen-fruit", img: "art/frozen-acai-pulp.svg", pack: "Frozen smoothie packs or food-service tubs — confirmed with your quote", origin: "Brazil (Amazon region)", season: "All year (frozen)",
    aka: "acai, assaí, açaí berry pulp",
    seoTitle: "Frozen Açaí Pulp (Unsweetened) — Buy Online, US & Canada",
    seoDesc: "Order frozen unsweetened açaí pulp for açaí bowls and smoothies — packs or food-service tubs, sourced to order for the US and Canada. Ask us for a price today.",
    blurb: "Frozen açaí berry pulp for thick, purple açaí bowls and smoothies.",
    taste: "Earthy and rich, like blackberry and dark chocolate, with very little sweetness when unsweetened — add banana, berries or honey to taste.",
    eat: "Run the sealed pack under warm water for a few seconds, break it up and blend with a little liquid and frozen banana until thick. Top with granola and fruit.",
    keep: "Keep frozen until use. Don't thaw and refreeze — blend straight from frozen.",
    about: `## About frozen açaí pulp
Açaí is the small purple fruit of the açaí palm, harvested in the Brazilian Amazon. The berries spoil quickly after picking, so outside Brazil açaí is sold as frozen pulp: unsweetened, sweetened or blended with guaraná, in single-serve smoothie packs or larger tubs and blocks for food service.

Açaí bowl shops, juice bars, cafés and gyms are the main buyers; home cooks buy smoothie packs. We source it alongside our fresh [dragon fruit](/fruit/dragon-fruit) and [passion fruit](/fruit/passion-fruit) — see our guide to [wholesale fruit for juice bars and smoothie shops](/guides/wholesale-fruit-for-juice-bars-and-smoothie-shops).

**When you ask for a price, tell us:** pack type (smoothie packs, tubs or blocks), unsweetened or sweetened, quantity per order, how often, and your delivery ZIP or postal code.` },
  { slug: "frozen-jackfruit", name: "Frozen jackfruit — ripe bulbs or young green", cat: "frozen-fruit", img: "art/frozen-jackfruit.svg", pack: "Frozen packs or food-service cases — confirmed with your quote", origin: "Thailand, Vietnam, India or Mexico (by brand)", season: "All year (frozen)",
    aka: "frozen jack fruit, frozen young jackfruit, frozen jackfruit pods",
    seoTitle: "Frozen Jackfruit — Ripe Bulbs or Young Green, US & Canada",
    seoDesc: "Order frozen jackfruit: sweet ripe bulbs for desserts, or young green jackfruit for plant-based cooking. Sourced to order for the US and Canada. Ask a price.",
    blurb: "Jackfruit without the sticky work — sweet ripe bulbs or young green for cooking.",
    taste: "Ripe bulbs taste like banana, pineapple and mango; young green jackfruit is neutral and shreds like pulled meat when cooked.",
    eat: "Thaw ripe bulbs in the fridge and eat chilled or blend into desserts. Cook young green jackfruit from frozen or thawed in curries, tacos and barbecue.",
    keep: "Keep frozen until needed. Once thawed, refrigerate and use within 2 days — don't refreeze.",
    about: `## About frozen jackfruit
A whole [jackfruit](/fruit/jackfruit) can weigh 12–18 lb and takes time (and oiled hands) to cut. Frozen jackfruit skips all that. There are two very different products: **ripe jackfruit bulbs**, deseeded and sweet, for desserts, smoothies and snacking; and **young green jackfruit**, picked unripe and cut into chunks, used as a plant-based meat substitute.

Restaurants, vegan kitchens, caterers and grocers buy it by the case; home cooks buy packs. Our guide [how to cut jackfruit](/guides/how-to-cut-jackfruit) explains ripe vs young jackfruit in more detail.

**When you ask for a price, tell us:** ripe or young green, the quantity, any pack size or brand preference, and your delivery ZIP or postal code.` },
];
export const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));
/** Image URL: a bare name is a photo (public/img/<name>.webp); a name with an extension (e.g. "art/cherimoya.svg") is used as is. */
export const img = (name: string) => (name.includes(".") ? `/img/${name}` : `/img/${name}.webp`);
/** True for our own drawn illustration cards (public/img/art/*.svg), used where we have no free-licence photo. */
export const isArt = (name: string) => name.endsWith(".svg");
/** Descriptive alt text for a photo in public/img, from its file name. */
export const imgAlt = (name: string) => {
  const special: Record<string, string> = { hero: "Fresh exotic fruit", market: "Fresh fruit at a market", basket: "Basket of fresh fruit" };
  if (isArt(name)) return `Illustration: ${name.replace(/^.*\//, "").replace(/\.svg$/, "").replace(/-/g, " ")}`;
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
