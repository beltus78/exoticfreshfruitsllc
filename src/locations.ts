// Delivery-area pages — served at /exotic-fruit-delivery, /exotic-fruit-delivery/<country>,
// /exotic-fruit-delivery/<region> and /exotic-fruit-delivery/<region>/<city>.
// RULES (same as guides): every region/city body must be unique, useful local content — never a
// find-and-replace copy of another page. No shipping fees (US shop orders ship free), delivery times, health claims, invented
// statistics, invented company facts or prices in text. Description 110–160 chars. American English.
// Region bodies live in src/locations/*.ts; add a city page only when it has real local substance.
import { CA_REGIONS } from "./locations/canada";
import { US_REGIONS } from "./locations/us";
import { US_REGIONS_2 } from "./locations/us2";
import { CITY_PAGES } from "./locations/cities";

export type Region = {
  code: string; slug: string; name: string; short?: string; country: "US" | "CA";
  cities: string[]; lead: string; description: string; body: string; published: string;
  img?: string; near?: string[];
};
export type City = { slug: string; name: string; region: string; areas?: string[]; lead: string; description: string; body: string; published: string; img?: string; /** optional custom title/H1 */ title?: string; /** optional extra questions, shown first */ faq?: [string, string][] };

export const LOCATIONS_UPDATED = "2026-12-10";
export { CITY_GIFTS } from "./locations/gifts";
export const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const COUNTRIES = [
  {
    code: "US" as const, slug: "united-states", name: "United States",
    title: "Exotic Fruit Delivery USA — Lower 48 States & DC",
    h1: "Exotic fruit delivery across the United States",
    description: "Exotic and fresh fruit delivered to homes and businesses in all lower-48 US states and Washington DC, packed cold in Ohio. Find your state and how ordering works.",
    body: `
We deliver exotic and fresh fruit to street addresses in every one of the lower 48 states and Washington DC. Orders are packed cold at our warehouse in Perrysburg, Ohio, just outside Toledo, and shipped with the carrier service that suits the distance to you.

## Why buy exotic fruit online in the US?
Most supermarkets carry a handful of tropical fruit — bananas, pineapple, the odd mango. Fruit such as [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan), [longan](/fruit/longan), [soursop](/fruit/soursop) and [durian](/fruit/durian) is usually found only in Asian, Latin or Caribbean markets in large cities, and only in season. Ordering online brings the same fruit to a small town in Montana or a suburb of Atlanta.

## What we can't deliver to
- Alaska and Hawaii (Hawaii also has its own strict rules on fruit moving in and out of the state).
- P.O. boxes, freight forwarders and parcel lockers — fresh fruit needs a street address where someone can bring the box inside.

## Shipping cost and timing
Shipping is free on shop orders to all of the lower 48 states and Washington DC. The total at checkout is what you pay, and we email the payment details after you order. See [how to order and pay](/how-to-order).

## Wholesale anywhere in the US
Stores, restaurants, juice bars and caterers can buy by the case or pallet, delivered by refrigerated freight. The minimum order is $1,000 — see [wholesale](/wholesale).`,
  },
  {
    code: "CA" as const, slug: "canada", name: "Canada",
    title: "Exotic Fruit Delivery Canada — Every Province",
    h1: "Exotic fruit delivery across Canada",
    description: "Exotic and fresh fruit from Ohio delivered to every Canadian province and territory, for homes and businesses. Prices in USD with CAD shown; import paperwork included.",
    body: `
Exotic Fresh Fruits delivers to homes and businesses in every Canadian province and territory. Fruit is packed cold at our warehouse in Perrysburg, Ohio — close to the Detroit–Windsor crossing — and your emailed quote covers shipping and the paperwork for bringing fresh fruit into Canada.

## How Canadian orders work
- Shop as usual. Prices are charged in US dollars; an approximate Canadian-dollar price is shown next to every item.
- Within one business day we email your total, including shipping to your address and any customs fees or taxes.
- Pay by Zelle, Chime, Apple Pay, Cash App or bank transfer, and we pack and ship your order.

Some fruit can be restricted for import into Canada at certain times. If anything in your order can't cross the border, we tell you before you pay. Full details: [ordering from Canada](/canada).

## Winter deliveries
Canadian winters are hard on tropical fruit. Every box is insulated, but plan for someone to be home, and bring the box inside as soon as it arrives — fruit left on a porch at -20 °C can freeze through the packaging.

## Wholesale for Canadian businesses
Grocers, restaurants, bubble tea and juice shops and caterers can order by the case or pallet. Tell us in the [quote form](/wholesale) if you hold your own Safe Food for Canadians licence or use a customs broker.`,
  },
];

export const REGIONS: Region[] = [...US_REGIONS, ...US_REGIONS_2, ...CA_REGIONS];
export const REGION_BY = new Map(REGIONS.map((r) => [r.slug, r]));
export const CITIES: City[] = CITY_PAGES;
export const CITY_BY = new Map(CITIES.map((c) => [`${c.region}/${c.slug}`, c]));
