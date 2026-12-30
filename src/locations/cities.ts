import type { City } from "../locations";

// Metro city pages. Only cities with real local substance get a page (doorway-page risk).
// `region` = region slug; `slug` must equal slugify(name) so the region page links it.
const D = "2026-12-10";
export const CITY_PAGES: City[] = [
  // ---------- United States ----------
  {
    slug: "new-york-city", name: "New York City", region: "new-york", published: D, img: "mangosteen",
    areas: ["Manhattan", "Brooklyn", "Queens"],
    lead: "Exotic fruit and fruit gift baskets delivered to apartments and offices in all five boroughs.",
    description: "Exotic fruit delivery in New York City: mangosteen, rambutan, durian, soursop and gift baskets delivered to Manhattan, Brooklyn, Queens, the Bronx and Staten Island.",
    body: `
New York has more places to buy tropical fruit than almost any city in North America — the sidewalk stands of Flushing and Manhattan's Chinatown, Sunset Park's Eighth Avenue, the Caribbean markets of Flatbush and Crown Heights, and Dominican fruterías in Washington Heights and the Bronx. So why order online? Because carrying a 10-pound box of fruit home on the subway isn't fun, because not every neighborhood is close to those markets, and because a gift basket has to reach someone else's door.

## What New Yorkers order
- **Gifts to apartments and offices:** a [gift basket](/fruit/exotic-fruit-gift-basket) or the [deluxe exotic collection](/fruit/deluxe-exotic-collection) for a client in Midtown or a friend in Park Slope.
- **Caribbean favorites:** [soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya) for Jamaican, Haitian, Trinidadian and Dominican cooking.
- **Southeast Asian favorites:** [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan), [longan](/fruit/longan) and [durian](/fruit/durian), especially around Lunar New Year.
- **Staten Island and the outer edges of Queens:** [discovery boxes](/shop/fruit-boxes) for families farther from the big markets.

## Delivering to a New York building
Almost every NYC delivery goes to a building. Include your apartment number and buzzer name. If there's a doorman, package room or front desk, let them know a perishable box is coming so it goes into a cool spot, not a sunny lobby or a radiator corner. In walk-ups, make sure someone is home. For office deliveries, include the company name and floor.

## Wholesale in New York City
Bodegas, juice bars, restaurants, hotels, caterers and specialty grocers can order by the case or pallet, delivered by refrigerated freight. The minimum is $1,000; tell us about loading-dock hours or street-delivery rules in the [quote form](/wholesale).`,
  },
  {
    slug: "los-angeles", name: "Los Angeles", region: "california", published: D, img: "dragon-fruit",
    areas: ["Long Beach", "Pasadena", "the San Gabriel Valley"],
    lead: "Exotic fruit delivered to homes, studios and offices across Los Angeles County.",
    description: "Exotic fruit delivery in Los Angeles: mangosteen, rambutan, durian, dragon fruit and gift boxes delivered across LA, from the Westside to the San Gabriel Valley.",
    body: `
Los Angeles is spoiled for fruit. The San Gabriel Valley's Asian supermarkets, Koreatown, Thai Town in East Hollywood, Historic Filipinotown, and Mexican and Central American fruit carts on nearly every corner make it one of the best cities in the country for tropical fruit. But LA is also huge, and the drive across town for a bag of mangosteens can take longer than the fruit lasts.

## What Angelenos order
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** delivered to the Westside, the Valley or the South Bay, without a trip to Alhambra.
- **[Dragon fruit](/fruit/dragon-fruit) and [passion fruit](/fruit/passion-fruit):** for smoothie bowls and acai-style breakfasts.
- **[Soursop](/fruit/soursop) and [guava](/fruit/guava):** for Mexican, Salvadoran and Guatemalan aguas frescas.
- **Gift boxes:** [discovery boxes](/shop/fruit-boxes) and [gift baskets](/fruit/exotic-fruit-gift-basket) for studios, agencies and wrap parties.

## Delivery tips for LA
In summer and during Santa Ana winds, temperatures in the Valley and inland areas climb well past 90 °F. Choose an address where someone can bring the box in quickly, and avoid leaving it on a sunny step. For gated communities and studio lots, add gate codes or the security desk to your order notes.

## Wholesale in Los Angeles
Juice bars, smoothie shops, boba tea shops, restaurants, caterers and grocers can buy by the case or pallet from a $1,000 minimum, delivered by refrigerated freight. See [wholesale](/wholesale).`,
  },
  {
    slug: "san-francisco", name: "San Francisco", region: "california", published: D, img: "lychee",
    areas: ["Oakland", "San Jose", "the Peninsula"],
    lead: "Exotic fruit delivered across San Francisco and the Bay Area — city apartments, tech offices and suburbs.",
    description: "Exotic fruit delivery in San Francisco and the Bay Area: lychee, mangosteen, durian, rambutan and gift boxes for SF, Oakland, San Jose and the Peninsula.",
    body: `
The Bay Area has deep roots in Asian food. San Francisco's Chinatown and the Richmond and Sunset districts, Oakland's Chinatown and the Fruitvale, Daly City's large Filipino community and the Vietnamese neighborhoods of San Jose all sell tropical fruit in season. Ordering online helps when you're in a part of the Bay without those markets, or when you're sending a gift.

## What the Bay Area orders
- **[Lychee](/fruit/lychee), [longan](/fruit/longan) and [rambutan](/fruit/rambutan):** compare them in [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan).
- **[Durian](/fruit/durian) and [jackfruit](/fruit/jackfruit):** for Filipino, Vietnamese and Malaysian families.
- **[Mangosteen](/fruit/mangosteen):** see [how to eat mangosteen](/guides/what-is-mangosteen-and-how-to-eat-it).
- **Office fruit and gifts:** [discovery boxes](/shop/fruit-boxes) and [gift baskets](/fruit/exotic-fruit-gift-basket) for tech offices on the Peninsula and in the South Bay.

## Delivery tips for the Bay Area
San Francisco is cool and foggy, so fruit is safe for a short wait — but in San Jose, the East Bay and the Tri-Valley, summer afternoons are hot. Many deliveries go to apartment buildings: add your unit number and any entry code. For offices, name the reception desk or mailroom.

## Wholesale in the Bay Area
Restaurants, boba shops, juice bars, office caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "san-diego", name: "San Diego", region: "california", published: D, img: "dragon-fruit-2",
    areas: ["Chula Vista", "National City", "Oceanside"],
    lead: "Exotic fruit delivered to San Diego, North County and the South Bay.",
    description: "Exotic fruit delivery in San Diego: mangosteen, rambutan, soursop, longan and gift boxes delivered to San Diego, Chula Vista, National City, Oceanside and Escondido.",
    body: `
San Diego County grows avocados, citrus and even dragon fruit on farms inland. Mangosteen, rambutan, durian and longan don't grow commercially here and still have to be imported.

## Exotic fruit in San Diego
San Diego's Convoy Street area in Kearny Mesa is the city's Asian food hub, and National City and Mira Mesa have large Filipino communities. Vietnamese families live in City Heights and Linda Vista, and the city's Mexican communities stretch to the border. Navy and Marine families — at Naval Base San Diego, Coronado and Camp Pendleton — have often lived in Japan, Guam, the Philippines or Hawaii.

## What San Diego orders
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [jackfruit](/fruit/jackfruit):** for Filipino and military families who miss them.
- **[Soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya):** for Mexican and Central American kitchens.
- **[Passion fruit](/fruit/passion-fruit):** for craft cocktails and desserts.

## Delivery tips
Coastal San Diego is mild, but inland areas like El Cajon, Escondido and Ramona get hot. For base housing, include the full address and any gate instructions; access rules on military installations can affect delivery.

## Wholesale in San Diego
Juice bars, poke and smoothie shops, restaurants, hotels and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "houston", name: "Houston", region: "texas", published: D, img: "longan",
    areas: ["Sugar Land", "Katy", "Pearland"],
    lead: "Exotic fruit delivered across Greater Houston, from Bellaire to Katy, Sugar Land and The Woodlands.",
    description: "Exotic fruit delivery in Houston: longan, rambutan, mangosteen, soursop and gift boxes delivered to Houston, Sugar Land, Katy, Pearland and The Woodlands.",
    body: `
Houston is one of the most diverse cities in the US. Bellaire Boulevard's Asiatown and the Vietnamese neighborhoods of Alief, the South Asian shops of the Mahatma Gandhi District on Hillcroft, and the Mexican, Salvadoran, Honduran and Nigerian communities across the city all shop for tropical fruit. Even so, Greater Houston is enormous, and many suburbs are a long drive from the best markets.

## What Houston orders
- **[Longan](/fruit/longan), [rambutan](/fruit/rambutan) and [durian](/fruit/durian):** for Vietnamese and Chinese families, especially at Tết.
- **[Soursop (guanábana)](/fruit/soursop) and [guava](/fruit/guava):** for licuados, aguas frescas and Nigerian fruit platters.
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes) and [papaya](/fruit/papaya):** everyday fruit.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for energy-industry and Medical Center offices.

## Delivery tips for Houston
Houston's heat and humidity are hard on fruit. From May to October, choose an address where someone can bring the box straight inside, and refrigerate delicate fruit like [lychee](/fruit/lychee) and berries at once. During hurricane warnings we may hold your order until carriers resume service.

## Wholesale in Houston
Juice bars, boba and smoothie shops, raspa stands, restaurants, caterers and international grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "dallas", name: "Dallas", region: "texas", published: D, img: "guava",
    areas: ["Fort Worth", "Plano", "Richardson"],
    lead: "Exotic fruit delivered across Dallas–Fort Worth: Dallas, Plano, Richardson, Irving, Arlington and Fort Worth.",
    description: "Exotic fruit delivery in Dallas–Fort Worth: guava, mangosteen, rambutan, dragon fruit and gift boxes for Dallas, Plano, Richardson, Irving, Arlington and Fort Worth.",
    body: `
Dallas–Fort Worth is one of the fastest-growing metros in the US, and its food scene has grown with it. Richardson and Plano have large Chinese, Taiwanese and Indian communities; Carrollton has a busy Koreatown; Garland and Arlington have big Vietnamese populations; and Oak Cliff and much of Fort Worth have deep Mexican roots. Irving's Las Colinas has drawn families from India and around the world.

## What DFW orders
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [soursop](/fruit/soursop):** for Mexican and Central American kitchens.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Asian families and the curious.
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes) and [jackfruit](/fruit/jackfruit):** for South Asian families in Irving, Frisco and Plano.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for DFW's corporate headquarters and client gifts.

## Delivery tips for DFW
North Texas summers are long and hot, and spring brings severe storms. Bring the box inside quickly. For gated apartment complexes, add the gate code to your order notes.

## Wholesale in Dallas–Fort Worth
Juice bars, restaurants, caterers, corporate cafeterias and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "austin", name: "Austin", region: "texas", published: D, img: "passion-fruit",
    areas: ["Round Rock", "Cedar Park", "Pflugerville"],
    title: "Fresh & Exotic Fruit Delivery in Austin, TX",
    lead: "Fresh fruit delivery for Austin, Round Rock, Cedar Park and the Hill Country, from everyday berries and citrus to mangosteen and passion fruit.",
    faq: [
      ["Do you deliver fresh everyday fruit in Austin too?", "Yes. Besides exotic fruit, you can order berries, citrus, mangoes, kiwifruit, melons, bananas and apples from the [everyday fruit](/shop/everyday-fruit) aisle and mix them with exotic fruit in one order."],
      ["Can my Austin office order fruit?", "Yes. Order boxes from the shop for a small team, or use the [wholesale quote form](/wholesale) for fruit by the case (minimum order $1,000). Add the suite number and a contact who can bring the box inside."],
    ],
    description: "Exotic fruit delivery in Austin: passion fruit, dragon fruit, mangosteen, soursop and gift boxes delivered to Austin, Round Rock, Cedar Park and Pflugerville.",
    body: `
Austin loves food trends, and exotic fruit fits right in — in açaí-style bowls, craft cocktails and food-truck desserts. North Austin's Asian markets and East Austin's Mexican groceries carry some tropical fruit, but much of it is hard to find on a regular basis.

## Fresh fruit delivery in Austin
One order can cover the whole fruit bowl. Add [strawberries](/fruit/strawberries), [blueberries](/fruit/blueberries), [Valencia oranges](/fruit/valencia-oranges), [limes](/fruit/limes) and [honey mangoes](/fruit/ataulfo-mangoes) from the [everyday fruit](/shop/everyday-fruit) aisle to the exotic fruit you came for. Everything is packed cold together at our Ohio warehouse, and your emailed total shows shipping to your Austin address before you pay.

## What Austin orders
- **[Passion fruit](/fruit/passion-fruit) and [dragon fruit](/fruit/dragon-fruit):** for smoothie bowls, margaritas and mocktails.
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** for tech workers who've traveled in Asia — and their curious colleagues.
- **[Soursop](/fruit/soursop) and [guava](/fruit/guava):** for aguas frescas and paletas.
- **[Discovery boxes](/shop/fruit-boxes):** care packages for UT students.

## Delivery tips for Austin
Austin summers are hot, often over 100 °F. Choose an address where someone can bring the box inside promptly, or a workplace with a reception desk.

## Wholesale in Austin
Juice bars, coffee shops, food trucks, cocktail bars, restaurants and caterers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "san-antonio", name: "San Antonio", region: "texas", published: D, img: "soursop",
    areas: ["New Braunfels", "Schertz", "Converse"],
    lead: "Exotic fruit delivered to San Antonio, the military bases and nearby Hill Country towns.",
    description: "Exotic fruit delivery in San Antonio: soursop, guava, papaya, mangosteen and gift boxes delivered to San Antonio, New Braunfels, Schertz and Joint Base San Antonio homes.",
    body: `
San Antonio's food culture is rooted in Mexican and Tejano traditions, and fruit is part of daily life — fruit cups with chile and lime, aguas frescas and raspas. The city is also home to Joint Base San Antonio (Lackland, Randolph and Fort Sam Houston), and military families bring tastes from postings across Asia and the Pacific.

## What San Antonio orders
- **[Soursop (guanábana)](/fruit/soursop):** for aguas frescas and nieves.
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** everyday staples.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for military families who miss them from overseas.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Fiesta season and the holidays.

## Delivery tips
San Antonio summers are hot and long. Bring the box inside quickly. Deliveries to on-base housing need the full address; base access rules can affect delivery.

## Wholesale in San Antonio
Raspa stands, fruterías, restaurants, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "chicago", name: "Chicago", region: "illinois", published: D, img: "longan-2",
    areas: ["Evanston", "Skokie", "Oak Park"],
    lead: "Exotic fruit delivered to every Chicago neighborhood and the suburbs, packed cold in nearby Ohio.",
    description: "Exotic fruit delivery in Chicago: longan, mangosteen, rambutan, guava and gift boxes delivered to Chicago neighborhoods and suburbs like Evanston, Skokie and Oak Park.",
    body: `
Chicago is a city of neighborhoods, and several have great fruit shopping: Argyle Street's Vietnamese markets in Uptown, Chinatown on the South Side, Devon Avenue's Indian and Pakistani groceries, and the Mexican fruterías of Pilsen and Little Village. But if you live in Lincoln Park, the Loop, Hyde Park or the suburbs, those markets can be a long trip, especially in winter.

## What Chicago orders
- **[Longan](/fruit/longan), [lychee](/fruit/lychee) and [rambutan](/fruit/rambutan):** for Vietnamese and Chinese families, especially at Lunar New Year.
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [soursop](/fruit/soursop):** for Mexican and Puerto Rican cooking in Pilsen and Humboldt Park.
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes):** for South Asian families on Devon and in the northwest suburbs.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Loop offices and client gifts.

## Delivery tips for Chicago
Chicago winters bring wind chills below zero °F; a box left in a vestibule or on a back porch can freeze. Most Chicago deliveries go to buildings, so add your unit number, and let your doorman or front desk know. In three-flats and two-flats, make sure someone is home.

## Wholesale in Chicago
Juice bars, paleterías, restaurants, caterers and grocers can buy by the case or pallet from a $1,000 minimum. Chicago is a short freight run from our Ohio warehouse. See [wholesale](/wholesale).`,
  },
  {
    slug: "miami", name: "Miami", region: "florida", published: D, img: "mangosteen-2",
    areas: ["Miami Beach", "Hialeah", "Coral Gables"],
    lead: "Exotic fruit delivered across Miami-Dade — the fruit that South Florida's backyards don't grow.",
    description: "Exotic fruit delivery in Miami: mangosteen, rambutan, durian, passion fruit and gift boxes delivered to Miami, Miami Beach, Hialeah, Coral Gables and Kendall.",
    body: `
Miami is a tropical fruit city. Backyards in Kendall and the Redland grow mango, avocado, lychee, longan, star fruit and sapodilla, and fruit stands sell them in season. So what do Miamians order? The fruit that doesn't grow well in South Florida — and fruit outside the short local season.

## What Miami orders
- **[Mangosteen](/fruit/mangosteen):** it rarely fruits in South Florida's alkaline soil, so ours comes from Thailand, Mexico or Puerto Rico.
- **[Rambutan](/fruit/rambutan):** needs a wetter climate than Miami's; ours comes from Central America.
- **[Durian](/fruit/durian):** imported fresh in season and frozen the rest of the year.
- **[Lychee](/fruit/lychee) and [longan](/fruit/longan) out of season:** Florida's crop is mainly early summer.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** sent from Miami to family up north — we deliver to every lower-48 state.

## Delivery tips for Miami
It's hot and humid most of the year. Bring the box inside as soon as it arrives. For high-rise condos in Brickell, Downtown and Miami Beach, add your unit number and let the concierge know a perishable box is coming. During hurricane warnings we may hold orders until carriers resume service.

## Wholesale in Miami
Juice bars, hotels, cafeterías, restaurants, cocktail bars and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "orlando", name: "Orlando", region: "florida", published: D, img: "papaya",
    areas: ["Kissimmee", "Winter Park", "Sanford"],
    lead: "Exotic fruit delivered to Orlando, Kissimmee and Central Florida — homes, rentals and offices.",
    description: "Exotic fruit delivery in Orlando: papaya, soursop, mangosteen, rambutan and gift boxes delivered to Orlando, Kissimmee, Winter Park, Sanford and Central Florida.",
    body: `
Central Florida gets frost in some winters, so most tropical fruit trees grow farther south. Orlando's fruit-loving communities — a large Puerto Rican population around Kissimmee and Buenaventura Lakes, Brazilian and Venezuelan families, and Vietnamese shops in the Mills 50 district — often look for fruit that's hard to find in big-box supermarkets.

## What Orlando orders
- **[Papaya](/fruit/papaya), [guava](/fruit/guava) and [soursop (guanábana)](/fruit/soursop):** for Puerto Rican and Latin American kitchens.
- **[Passion fruit (maracujá)](/fruit/passion-fruit):** for Brazilian mousse and juices.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Vietnamese families in Mills 50 and anyone curious.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** a welcome gift for family staying in a vacation rental.

## Delivery tips
Orlando is hot and humid with daily summer storms. Bring the box inside promptly. For vacation rentals and resorts, put the guest's name and booking details in the order notes.

## Wholesale in Orlando
Resorts, hotels, restaurants, juice bars and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "tampa", name: "Tampa", region: "florida", published: D, img: "star-fruit",
    areas: ["St. Petersburg", "Clearwater", "Brandon"],
    lead: "Exotic fruit delivered across Tampa Bay: Tampa, St. Petersburg, Clearwater and Brandon.",
    description: "Exotic fruit delivery in Tampa Bay: star fruit, guava, mangosteen, rambutan and gift boxes delivered to Tampa, St. Petersburg, Clearwater, Brandon and Wesley Chapel.",
    body: `
Tampa has a long Cuban, Spanish and Italian history — Ybor City's cafés still serve guava pastries — and a fast-growing population from all over the US. Backyard citrus is common, but winters are too cool for most tropical fruit trees to fruit reliably.

## What Tampa Bay orders
- **[Guava](/fruit/guava) and [papaya](/fruit/papaya):** for Cuban and Puerto Rican cooking.
- **[Star fruit](/fruit/star-fruit) and [passion fruit](/fruit/passion-fruit):** for waterfront cocktails and desserts.
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** fruit you won't find at the local supermarket.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for snowbirds and visiting family.

## Delivery tips
Tampa Bay summers are hot and stormy, and hurricane season runs June to November. Bring the box inside as soon as it arrives; during storm warnings we may hold orders.

## Wholesale in Tampa Bay
Restaurants, hotels, juice bars and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "atlanta", name: "Atlanta", region: "georgia", published: D, img: "passion-fruit",
    areas: ["Duluth", "Decatur", "Marietta"],
    lead: "Exotic fruit delivered across metro Atlanta, inside and outside the Perimeter.",
    description: "Exotic fruit delivery in Atlanta: passion fruit, soursop, mangosteen, rambutan and gift boxes delivered to Atlanta, Decatur, Duluth, Marietta and the suburbs.",
    body: `
Buford Highway is Atlanta's famous international corridor, with Vietnamese, Korean, Chinese and Mexican markets stretching from Chamblee to Doraville. Gwinnett County — Duluth, Suwanee, Lawrenceville — has one of the largest Korean communities in the Southeast, and metro Atlanta has big Jamaican, Nigerian, Ghanaian, Ethiopian and Indian communities. If you live in Midtown, the Westside or the southern suburbs, though, those markets can be a long drive in Atlanta traffic.

## What Atlanta orders
- **[Soursop](/fruit/soursop):** a favorite with Caribbean and West African families.
- **[Passion fruit](/fruit/passion-fruit) and [guava](/fruit/guava):** for Caribbean and Latin drinks and desserts.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Korean, Vietnamese and Chinese families.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Atlanta's corporate headquarters and client gifts.

## Delivery tips for Atlanta
Atlanta summers are hot and humid. Bring the box in quickly. For apartment complexes, add the gate code and building number.

## Wholesale in Atlanta
Juice bars, restaurants, caterers, film-set caterers and international grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "boston", name: "Boston", region: "massachusetts", published: D, img: "rambutan",
    areas: ["Cambridge", "Quincy", "Somerville"],
    lead: "Exotic fruit delivered to Boston, Cambridge, Somerville, Quincy and the suburbs.",
    description: "Exotic fruit delivery in Boston: rambutan, mangosteen, soursop, guava and gift boxes delivered to Boston, Cambridge, Somerville, Quincy and Greater Boston.",
    body: `
Boston's Chinatown, the Vietnamese shops around Fields Corner in Dorchester, and Quincy's Asian supermarkets carry some tropical fruit, as do the Caribbean and Latin markets of Dorchester, Mattapan, Jamaica Plain and East Boston. With more than 50 colleges and universities in the area, Boston is also full of students from across Asia, Africa and Latin America.

## What Boston orders
- **[Rambutan](/fruit/rambutan), [mangosteen](/fruit/mangosteen) and [longan](/fruit/longan):** for students and families from Asia.
- **[Soursop](/fruit/soursop) and [guava](/fruit/guava):** for Haitian, Cape Verdean, Dominican and Puerto Rican kitchens.
- **[Discovery boxes](/shop/fruit-boxes):** care packages for students — finals week is a popular time.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for hospital, biotech and university offices.

## Delivery tips for Boston
Winters are cold and snowy. Most Boston deliveries go to triple-deckers, apartment buildings or dorms: add your unit or dorm room, and check that someone can receive a perishable box. Many dorm mailrooms hold packages, so ask before sending fruit.

## Wholesale in Boston
Restaurants, juice bars, university dining, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "philadelphia", name: "Philadelphia", region: "pennsylvania", published: D, img: "lychee",
    areas: ["Cherry Hill", "Upper Darby", "King of Prussia"],
    lead: "Exotic fruit delivered to every Philadelphia neighborhood and the surrounding suburbs.",
    description: "Exotic fruit delivery in Philadelphia: lychee, mangosteen, soursop, guava and gift boxes delivered to Philadelphia, Upper Darby, King of Prussia and the suburbs.",
    body: `
Philadelphia's Chinatown, the Vietnamese and Cambodian shops along Washington Avenue and in South Philly, the Puerto Rican and Dominican markets of North Philadelphia, and the West African and Caribbean shops of West and Southwest Philly all sell tropical fruit. Upper Darby, just over the city line, has large South Asian and Asian communities. In the Main Line suburbs and Bucks County, though, it's harder to find.

## What Philadelphia orders
- **[Lychee](/fruit/lychee), [longan](/fruit/longan) and [rambutan](/fruit/rambutan):** for Chinese, Vietnamese and Cambodian families.
- **[Soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya):** for Puerto Rican, Dominican, Liberian and Jamaican kitchens.
- **[Mangosteen](/fruit/mangosteen):** see [how to eat mangosteen](/guides/what-is-mangosteen-and-how-to-eat-it).
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for law firms, hospitals and universities.

## Delivery tips for Philadelphia
Many Philly deliveries go to rowhouses with no porch, so a box may sit on the step. Make sure someone is home, especially in summer heat or winter cold. For apartments, add your unit number.

## Wholesale in Philadelphia
Restaurants, juice bars, corner stores, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "seattle", name: "Seattle", region: "washington", published: D, img: "durian",
    areas: ["Bellevue", "Tacoma", "Renton"],
    lead: "Exotic fruit delivered to Seattle, Bellevue, Tacoma and the Puget Sound area.",
    description: "Exotic fruit delivery in Seattle: durian, mangosteen, rambutan, dragon fruit and gift boxes delivered to Seattle, Bellevue, Redmond, Renton and Tacoma.",
    body: `
Seattle's Chinatown–International District, with its Chinese, Japanese, Vietnamese and Filipino markets, is the heart of Asian fruit shopping in the Pacific Northwest. Bellevue, Renton and Lynnwood have big Asian supermarkets too, and South Seattle and Tukwila have East African and Southeast Asian groceries. Still, mangosteen and rambutan are seasonal and sell out fast.

## What Seattle orders
- **[Durian](/fruit/durian):** fresh in season, frozen the rest of the year.
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** for Southeast Asian and Chinese families.
- **[Dragon fruit](/fruit/dragon-fruit) and [passion fruit](/fruit/passion-fruit):** a bright spot in a grey winter.
- **Office gifts:** [discovery boxes](/shop/fruit-boxes) and [gift baskets](/fruit/exotic-fruit-gift-basket) for tech teams in South Lake Union, Bellevue and Redmond.

## Delivery tips for Seattle
Seattle's winters are wet. Keep the box out of the rain and bring it inside as soon as it arrives. For apartments, add your unit number and any building entry details.

## Wholesale in Seattle
Boba shops, juice bars, restaurants, office caterers and Asian grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "detroit", name: "Detroit", region: "michigan", published: D, img: "rambutan-2",
    areas: ["Dearborn", "Troy", "Hamtramck"],
    lead: "Exotic fruit delivered across Metro Detroit — just up I-75 from our Ohio warehouse.",
    description: "Exotic fruit delivery in Detroit: rambutan, mangosteen, guava, dragon fruit and gift boxes delivered to Detroit, Dearborn, Troy, Hamtramck and Metro Detroit.",
    body: `
Metro Detroit is one of our closest delivery areas: our warehouse in Perrysburg, Ohio is about an hour's drive south on I-75. That means a short trip and fruit in great shape.

## Exotic fruit in Metro Detroit
Dearborn has one of the largest Arab American communities in the US, and its produce markets are famous. Hamtramck has large Bangladeshi and Yemeni communities, Troy and Madison Heights have Chinese, Indian and Chaldean families, and Southwest Detroit's Mexicantown has its own fruterías. Eastern Market is a Saturday institution. Even so, fruit like [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [durian](/fruit/durian) is seasonal and hard to find.

## What Detroit orders
- **[Rambutan](/fruit/rambutan), [mangosteen](/fruit/mangosteen) and [longan](/fruit/longan):** for Bangladeshi and Asian families.
- **[Guava](/fruit/guava) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for Middle Eastern, South Asian and Mexican kitchens.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for auto-industry offices and client gifts.

## Delivery tips
Detroit winters are cold and snowy; bring your box inside quickly. For flats and apartments, add your unit number.

## Wholesale in Detroit
Grocers, restaurants, juice bars, hookah lounges and caterers can buy by the case or pallet from a $1,000 minimum — Detroit is a short freight run from Ohio. See [wholesale](/wholesale).`,
  },
  {
    slug: "columbus", name: "Columbus", region: "ohio", published: D, img: "market",
    areas: ["Dublin", "Westerville", "Hilliard"],
    lead: "Exotic fruit delivered across Columbus and Central Ohio, packed in our Ohio warehouse.",
    description: "Exotic fruit delivery in Columbus, Ohio: mangosteen, rambutan, dragon fruit, papaya and gift boxes delivered to Columbus, Dublin, Westerville, Hilliard and Central Ohio.",
    body: `
Columbus is Ohio's biggest city and its fastest-growing one, and our fruit comes from just up the road in Perrysburg. Central Ohio has one of the largest Somali communities in the US, a large Nepali-Bhutanese community in the northeast of the city, and Indian, Chinese, Mexican and West African families across the suburbs. Ohio State brings students from around the world.

## What Columbus orders
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** rarely found in Central Ohio supermarkets.
- **[Papaya](/fruit/papaya), [guava](/fruit/guava) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for Somali, Nepali, Indian and Mexican kitchens.
- **[Dragon fruit](/fruit/dragon-fruit):** a hit at tailgates and potlucks.
- **[Discovery boxes](/shop/fruit-boxes):** care packages for Ohio State students.

## Delivery tips
Columbus winters bring freezing nights, and summers are humid. Bring the box inside as soon as it arrives. For campus apartments, add your unit number.

## Wholesale in Columbus
Grocers, restaurants, juice bars, caterers and offices can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "cleveland", name: "Cleveland", region: "ohio", published: D, img: "soursop",
    areas: ["Lakewood", "Parma", "Euclid"],
    lead: "Exotic fruit delivered to Cleveland, Lakewood, Parma and Northeast Ohio from our Perrysburg warehouse.",
    description: "Exotic fruit delivery in Cleveland: soursop, guava, mangosteen, rambutan and gift boxes delivered to Cleveland, Lakewood, Parma, Euclid and Northeast Ohio.",
    body: `
Cleveland is a short trip along I-80 from our warehouse in Perrysburg. The West Side Market has sold fruit and produce since 1912, and Cleveland's AsiaTown on the east side and the Puerto Rican neighborhoods of Clark-Fulton and the near west side carry some tropical fruit. Still, many favorites are seasonal and hard to find.

## What Cleveland orders
- **[Soursop (guanábana)](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya):** for Puerto Rican cooking.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Chinese, Vietnamese and Korean families in AsiaTown and the suburbs.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Cleveland Clinic and University Hospitals staff, patients' families and clients.

## Delivery tips
Lake-effect snow and long winter freezes are normal in Cleveland. Bring the box inside promptly. For apartments, add your unit number.

## Wholesale in Cleveland
Grocers, restaurants, hospital cafeterias, caterers and juice bars can buy by the case or pallet from a $1,000 minimum, with a short freight run from our warehouse. See [wholesale](/wholesale).`,
  },
  {
    slug: "cincinnati", name: "Cincinnati", region: "ohio", published: D, img: "mango",
    areas: ["Covington", "Mason", "West Chester"],
    lead: "Exotic fruit delivered to Cincinnati, Northern Kentucky and the suburbs from our Ohio warehouse.",
    description: "Exotic fruit delivery in Cincinnati: mangoes, mangosteen, rambutan, dragon fruit and gift boxes delivered to Cincinnati, Mason, West Chester and Northern Kentucky.",
    body: `
Cincinnati's Findlay Market is Ohio's oldest continuously operated public market, and the city has a strong food culture. Fairfield and West Chester have Asian supermarkets, and the suburbs have growing Indian, Chinese, Guatemalan and West African communities. We deliver across the metro, including Northern Kentucky.

## What Cincinnati orders
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes) and [guava](/fruit/guava):** for South Asian and Latin American kitchens.
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** see [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan).
- **[Dragon fruit](/fruit/dragon-fruit):** a colorful addition to Bengals game-day platters.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Cincinnati's corporate headquarters and client gifts.

## Delivery tips
Cincinnati summers are humid and winters have icy spells. Bring your box in promptly. For Northern Kentucky addresses, use the full Kentucky address.

## Wholesale in Cincinnati
Grocers, restaurants, caterers, corporate cafeterias and juice bars can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "toledo", name: "Toledo", region: "ohio", published: D, img: "hero",
    areas: ["Perrysburg", "Sylvania", "Maumee"],
    lead: "Exotic and fresh fruit from our warehouse in Perrysburg, delivered across Toledo and Northwest Ohio.",
    description: "Exotic fruit delivery in Toledo: fruit packed in our Perrysburg warehouse and delivered to Toledo, Perrysburg, Sylvania, Maumee, Oregon and Northwest Ohio.",
    body: `
Toledo is our home market. Exotic Fresh Fruits packs every order at 3298 Sterlingwood Ln in Perrysburg, just across the Maumee River from Toledo, so Northwest Ohio deliveries have the shortest trip of all.

## Exotic fruit in Toledo
Toledo has a large Lebanese and Arab American community, a long-established Mexican American community in the Old South End, and growing Indian, Chinese and Filipino communities in Sylvania and the suburbs. The University of Toledo and Bowling Green State bring international students. Most local supermarkets carry only the basics when it comes to tropical fruit.

## What Toledo orders
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [lychee](/fruit/lychee):** fruit you rarely see in Northwest Ohio stores.
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for Lebanese, Mexican and South Asian kitchens.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for family, clients and the holidays.

## Delivery tips
Lake Erie winters are cold and snowy. Bring the box inside as soon as it arrives.

## Wholesale in Toledo
Restaurants, grocers, juice bars, caterers and offices across Northwest Ohio can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "minneapolis", name: "Minneapolis", region: "minnesota", published: D, img: "longan",
    areas: ["St. Paul", "Bloomington", "Brooklyn Park"],
    lead: "Exotic fruit delivered to Minneapolis, St. Paul and the Twin Cities suburbs, packed for Minnesota winters.",
    description: "Exotic fruit delivery in Minneapolis–St. Paul: longan, rambutan, papaya, mangosteen and gift boxes delivered to Minneapolis, St. Paul and the Twin Cities suburbs.",
    body: `
The Twin Cities have some of the most interesting fruit shopping in the Midwest: St. Paul's Hmong markets, the Vietnamese and Asian shops along University Avenue, Somali malls in Minneapolis, and Mexican and Ecuadorian groceries on Lake Street. But winters are long, and many neighborhoods and suburbs are a long way from those markets.

## What the Twin Cities order
- **[Longan](/fruit/longan), [rambutan](/fruit/rambutan) and [lychee](/fruit/lychee):** for Hmong, Karen, Lao and Vietnamese families, especially around Hmong New Year.
- **[Papaya](/fruit/papaya):** for papaya salad.
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes) and [guava](/fruit/guava):** for Somali, Oromo and Latino kitchens.
- **[Discovery boxes](/shop/fruit-boxes):** a burst of color in January.

## Delivery tips
Twin Cities winters regularly drop below zero °F. Fruit must come inside right away. For apartments and skyway-connected buildings downtown, add your unit and ask the front desk to hold the box indoors.

## Wholesale in the Twin Cities
Asian and African grocers, restaurants, caterers, hospitals and juice bars can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "denver", name: "Denver", region: "colorado", published: D, img: "passion-fruit",
    areas: ["Aurora", "Lakewood", "Littleton"],
    lead: "Exotic fruit delivered to Denver, Aurora, Lakewood and the Front Range suburbs.",
    description: "Exotic fruit delivery in Denver: passion fruit, mangosteen, rambutan, dragon fruit and gift boxes delivered to Denver, Aurora, Lakewood, Littleton and the suburbs.",
    body: `
Denver's Federal Boulevard, especially around Little Saigon, is the place for Vietnamese and Asian fruit, and Aurora's Havana Street has Korean, Ethiopian and Mexican markets. Outside those corridors, exotic fruit is harder to find, and the mountain towns have little at all.

## What Denver orders
- **[Passion fruit](/fruit/passion-fruit) and [dragon fruit](/fruit/dragon-fruit):** for smoothie bowls and craft cocktails.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Vietnamese families and the curious.
- **[Papaya](/fruit/papaya) and [guava](/fruit/guava):** for Mexican and Ethiopian kitchens.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for ski-house weekends — we deliver to mountain addresses too.

## Delivery tips
Denver's sunshine is strong at altitude, even in winter, and cold snaps can be sudden. Bring the box inside as soon as it's delivered.

## Wholesale in Denver
Juice bars, restaurants, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "las-vegas", name: "Las Vegas", region: "nevada", published: D, img: "dragon-fruit",
    areas: ["Henderson", "North Las Vegas", "Summerlin"],
    lead: "Exotic fruit delivered to Las Vegas, Henderson and Summerlin — homes, hotels and restaurants.",
    description: "Exotic fruit delivery in Las Vegas: dragon fruit, mangosteen, rambutan, durian and gift boxes delivered to Las Vegas, Henderson, Summerlin and North Las Vegas.",
    body: `
Las Vegas Chinatown along Spring Mountain Road has Asian supermarkets and restaurants, and the city has one of the largest Filipino communities in the US. The Strip's hotels, buffets, bars and pool clubs go through tropical fruit every day.

## What Las Vegas orders
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [jackfruit](/fruit/jackfruit):** for Filipino and Southeast Asian families.
- **[Durian](/fruit/durian):** fresh in season, frozen otherwise.
- **[Dragon fruit](/fruit/dragon-fruit), [passion fruit](/fruit/passion-fruit) and [star fruit](/fruit/star-fruit):** for pool parties and cocktails.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for hotel suites and conventions — put the guest name and reservation in the notes.

## Desert heat
Summer temperatures pass 110 °F. Never let a fruit box sit in the sun — choose an address where someone can bring it straight inside. Hotel deliveries go to the bell desk, so check the hotel's package policy first.

## Wholesale in Las Vegas
Hotels, casinos, bars, restaurants, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "phoenix", name: "Phoenix", region: "arizona", published: D, img: "dragon-fruit-2",
    areas: ["Mesa", "Chandler", "Scottsdale"],
    lead: "Exotic fruit delivered across the Valley of the Sun: Phoenix, Mesa, Chandler, Scottsdale and Glendale.",
    description: "Exotic fruit delivery in Phoenix: dragon fruit, mangosteen, rambutan, guava and gift boxes delivered to Phoenix, Mesa, Chandler, Scottsdale, Tempe and Glendale.",
    body: `
Phoenix grows citrus and dates, and some backyard gardeners grow dragon fruit. But mangosteen, rambutan, longan and soursop all have to be imported. Mesa's and Chandler's Asian supermarkets serve the Valley's Chinese, Vietnamese, Filipino and Indian families, and Phoenix's Mexican markets carry some tropical fruit.

## What the Valley orders
- **[Dragon fruit](/fruit/dragon-fruit) and [passion fruit](/fruit/passion-fruit):** for smoothie bowls and poolside drinks.
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [soursop](/fruit/soursop):** for Sonoran-style aguas frescas.
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** for families from Asia and for snowbirds who discovered them in Florida or abroad.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Scottsdale resorts and golf weekends.

## Extreme heat
From May to September, Phoenix regularly passes 110 °F. A box left on a doorstep heats up fast, so choose an address where someone can bring it straight inside.

## Wholesale in Phoenix
Juice bars, resorts, restaurants, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "nashville", name: "Nashville", region: "tennessee", published: D, img: "passion-fruit",
    areas: ["Franklin", "Murfreesboro", "Brentwood"],
    lead: "Exotic fruit delivered to Nashville, Franklin, Brentwood and Murfreesboro.",
    description: "Exotic fruit delivery in Nashville: passion fruit, guava, mangosteen, rambutan and gift boxes delivered to Nashville, Franklin, Brentwood and Murfreesboro.",
    body: `
Nashville is home to the largest Kurdish community in the US, and Nolensville Pike is its international food street, lined with Kurdish, Somali, Mexican, Vietnamese, Ethiopian and Egyptian shops. Murfreesboro and Antioch have growing Asian and Latino communities, and Nashville's restaurant and cocktail scene is always looking for new flavors.

## What Nashville orders
- **[Passion fruit](/fruit/passion-fruit), [star fruit](/fruit/star-fruit) and [dragon fruit](/fruit/dragon-fruit):** for bachelorette brunches and cocktail bars.
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for Mexican, Kurdish and Somali kitchens.
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** for Vietnamese families and the curious.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for music-industry and healthcare offices.

## Delivery tips
Nashville summers are hot and humid, and spring brings storms. Bring your box inside quickly.

## Wholesale in Nashville
Bars, restaurants, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "portland", name: "Portland", region: "oregon", published: D, img: "blackberry",
    areas: ["Beaverton", "Hillsboro", "Gresham"],
    lead: "Exotic fruit delivered to Portland, Beaverton, Hillsboro and Gresham.",
    description: "Exotic fruit delivery in Portland, Oregon: mangosteen, rambutan, passion fruit, dragon fruit and gift boxes delivered to Portland, Beaverton, Hillsboro and Gresham.",
    body: `
Portland's Jade District along SE 82nd Avenue is its Asian food hub, with Vietnamese and Chinese markets, and Beaverton and Hillsboro have large Asian and Indian communities. Portland's chefs and bartenders are always hunting for unusual fruit.

## What Portland orders
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Vietnamese and Chinese families.
- **[Passion fruit](/fruit/passion-fruit) and [star fruit](/fruit/star-fruit):** for pastry chefs and cocktail bars.
- **[Dragon fruit](/fruit/dragon-fruit):** a bright spot in the grey season.
- **Office gifts:** [discovery boxes](/shop/fruit-boxes) for tech teams in Hillsboro and Beaverton.

## Delivery tips
Portland's winters are long and wet. Keep the box out of the rain and bring it inside promptly.

## Wholesale in Portland
Restaurants, bars, juice bars, caterers and grocers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  // ---------- Canada ----------
  {
    slug: "toronto", name: "Toronto", region: "ontario", published: D, img: "mangosteen",
    areas: ["Scarborough", "North York", "Etobicoke"],
    lead: "Exotic fruit delivered across Toronto and the GTA, from our warehouse an hour from the Windsor border.",
    description: "Exotic fruit delivery in Toronto: mangosteen, rambutan, durian, soursop and gift boxes delivered to Toronto, Scarborough, North York, Markham and the GTA.",
    body: `
Toronto is one of the most diverse cities in the world, and its fruit shopping shows it: Spadina's Chinatown, the Asian malls of Scarborough, Markham and Richmond Hill, Gerrard Street's Little India, the Caribbean shops of Eglinton West, and Filipino groceries on Bathurst. But the GTA is huge, and the drive to the right market can take an hour.

## What Toronto orders
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Chinese, Vietnamese, Filipino and Sri Lankan families.
- **[Durian](/fruit/durian):** fresh in season, frozen the rest of the year.
- **[Soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya):** for Jamaican, Trinidadian, Guyanese and Latin American kitchens.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Lunar New Year, Diwali and Christmas, and for Bay Street clients.

## Delivery tips for Toronto
Most Toronto deliveries go to condos. Add your unit number, and let the concierge know a perishable box is coming so it isn't left in a cold parcel room. In winter, make sure someone can bring the box inside quickly.

## Prices and import
Prices are in US dollars, with an approximate Canadian-dollar price shown. Your quote covers shipping and the paperwork for bringing fresh fruit into Canada — see [ordering from Canada](/canada).

## Wholesale in Toronto
Bubble tea shops, smoothie bars, grocers, restaurants and caterers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "ottawa", name: "Ottawa", region: "ontario", published: D, img: "lychee",
    areas: ["Kanata", "Orléans", "Nepean"],
    lead: "Exotic fruit delivered to Ottawa, Kanata, Orléans and Nepean — homes, embassies and offices.",
    description: "Exotic fruit delivery in Ottawa: lychee, mangosteen, rambutan, soursop and gift boxes delivered to Ottawa, Kanata, Orléans, Nepean and Barrhaven.",
    body: `
Ottawa is a government town with embassies, international staff and a large community of newcomers from China, Vietnam, the Middle East, Somalia and the Caribbean. Somerset Street's Chinatown and Vietnamese shops are the go-to for Asian fruit, but suburbs like Kanata, Orléans and Barrhaven are a long way from them.

## What Ottawa orders
- **[Lychee](/fruit/lychee), [longan](/fruit/longan) and [rambutan](/fruit/rambutan):** for Chinese and Vietnamese families.
- **[Mangosteen](/fruit/mangosteen):** see [how to eat mangosteen](/guides/what-is-mangosteen-and-how-to-eat-it).
- **[Soursop](/fruit/soursop) and [guava](/fruit/guava):** for Caribbean and Somali kitchens.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for embassy receptions and office thank-yous.

## Winter delivery
Ottawa winters are among the coldest of any national capital. Bring the box inside the moment it arrives; for condos, let the concierge know.

## Prices and import
Prices are charged in US dollars with an approximate CAD price shown. Your quote covers shipping and import paperwork — see [ordering from Canada](/canada).

## Wholesale in Ottawa
Restaurants, caterers, grocers and offices can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "montreal", name: "Montreal", region: "quebec", published: D, img: "soursop",
    areas: ["Laval", "Longueuil", "Brossard"],
    lead: "Exotic fruit delivered to Montreal, Laval, Longueuil and Brossard.",
    description: "Exotic fruit delivery in Montreal: soursop (corossol), lychee, mangosteen, rambutan and gift boxes delivered to Montreal, Laval, Longueuil and Brossard.",
    body: `
Montreal's Jean-Talon and Atwater markets are famous, and its Chinatown, the Vietnamese shops of Côte-des-Neiges and the Haitian groceries of Saint-Michel and Montréal-Nord sell tropical fruit in season. Brossard on the South Shore has a large Chinese community. Montreal's Haitian community is one of the largest in North America, and corossol, papaya and mango are part of everyday life.

## What Montreal orders
- **[Corossol (soursop)](/fruit/soursop), [papaya](/fruit/papaya) and [guava](/fruit/guava):** for Haitian and Latin American kitchens.
- **[Lychee](/fruit/lychee), [longan](/fruit/longan) and [rambutan](/fruit/rambutan):** for Vietnamese and Chinese families.
- **[Mangosteen](/fruit/mangosteen):** a treat for anyone who's traveled in Southeast Asia.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for the holidays and the Fêtes.

## Delivery tips
Montreal winters are long and cold, and many homes are walk-ups with outdoor staircases. Make sure someone can bring the box inside right away. We're happy to reply to emails in French as best we can.

## Prices and import
Prices are in US dollars with an approximate CAD price shown. Your quote covers shipping and import paperwork — see [ordering from Canada](/canada).

## Wholesale in Montreal
Épiceries, fruiteries, restaurants, juice bars and caterers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "vancouver", name: "Vancouver", region: "british-columbia", published: D, img: "durian",
    areas: ["Richmond", "Burnaby", "Surrey"],
    lead: "Exotic fruit delivered to Vancouver, Richmond, Burnaby, Surrey and the Lower Mainland.",
    description: "Exotic fruit delivery in Vancouver: durian, mangosteen, rambutan, longan and gift boxes delivered to Vancouver, Richmond, Burnaby, Surrey and the Lower Mainland.",
    body: `
Metro Vancouver has some of the strongest demand for Asian tropical fruit in North America. Richmond's Asian malls, Burnaby's Metrotown, Vancouver's Chinatown and the Filipino and South Asian groceries of Surrey and Fraser Street sell durian, mangosteen and longan in season. Fruit is more limited on the North Shore, in the Tri-Cities and in the Fraser Valley.

## What Vancouver orders
- **[Durian](/fruit/durian):** fresh in season and frozen the rest of the year.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Chinese, Filipino and Vietnamese families.
- **[Jackfruit](/fruit/jackfruit) and [guava](/fruit/guava):** for Filipino and South Asian kitchens.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Lunar New Year and Vaisakhi.

## Delivery tips
Vancouver is mild but wet. Keep the box out of the rain and bring it inside quickly. Most deliveries go to condos, so add your unit number and buzzer code.

## Prices and import
Prices are in US dollars with an approximate CAD price shown. Vancouver is our longest Canadian route from Ohio, and your quote plans it — see [ordering from Canada](/canada).

## Wholesale in Vancouver
Bubble tea shops, smoothie bars, Asian grocers and restaurants can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "calgary", name: "Calgary", region: "alberta", published: D, img: "dragon-fruit",
    areas: ["Airdrie", "Cochrane", "Chestermere"],
    lead: "Exotic fruit delivered to Calgary, Airdrie, Cochrane and Chestermere.",
    description: "Exotic fruit delivery in Calgary: dragon fruit, mangosteen, rambutan, papaya and gift boxes delivered to Calgary, Airdrie, Cochrane and Chestermere.",
    body: `
Calgary's Chinatown and the Asian groceries of the northeast — Forest Lawn's International Avenue in particular — serve the city's Filipino, Vietnamese, Chinese and South Asian communities. Still, fresh mangosteen, rambutan and soursop are seasonal and often hard to get.

## What Calgary orders
- **[Dragon fruit](/fruit/dragon-fruit) and [passion fruit](/fruit/passion-fruit):** sturdy travelers for a long trip west.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Filipino, Vietnamese and Chinese families.
- **[Papaya](/fruit/papaya) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** shipped firm, ripen on the counter.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for energy-sector offices and Stampede hospitality.

## Chinooks and cold snaps
Calgary can go from mild Chinook weather to -30 °C within days. Bring the box inside the moment it's delivered.

## Prices and import
Prices are charged in US dollars with an approximate CAD price shown. See [ordering from Canada](/canada).

## Wholesale in Calgary
Grocers, restaurants, caterers and offices can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "edmonton", name: "Edmonton", region: "alberta", published: D, img: "rambutan",
    areas: ["St. Albert", "Sherwood Park", "Spruce Grove"],
    lead: "Exotic fruit delivered to Edmonton, St. Albert, Sherwood Park and Spruce Grove.",
    description: "Exotic fruit delivery in Edmonton: rambutan, mangosteen, jackfruit, papaya and gift boxes delivered to Edmonton, St. Albert, Sherwood Park and Spruce Grove.",
    body: `
Edmonton has a large Filipino community and growing Vietnamese, Chinese, South Asian, Somali and Ethiopian communities, and Chinatown and the 97 Street area have Asian groceries. Northern Alberta is a long way from where tropical fruit grows, and in winter, choice can be thin.

## What Edmonton orders
- **[Rambutan](/fruit/rambutan), [jackfruit](/fruit/jackfruit) and [mangosteen](/fruit/mangosteen):** for Filipino and Southeast Asian families.
- **[Papaya](/fruit/papaya) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for Filipino, South Asian and East African kitchens.
- **[Discovery boxes](/shop/fruit-boxes):** a bright spot in the long winter.

## Winter delivery
Edmonton winters are long and cold. Fruit must come inside right away. For apartments, add your unit and buzzer number.

## Prices and import
Prices are in US dollars with an approximate CAD price shown. See [ordering from Canada](/canada).

## Wholesale in Edmonton
Grocers, restaurants, camp caterers and offices can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "winnipeg", name: "Winnipeg", region: "manitoba", published: D, img: "jackfruit",
    areas: ["St. Boniface", "Transcona", "St. Vital"],
    lead: "Exotic fruit delivered to every Winnipeg neighborhood, packed for Prairie winters.",
    description: "Exotic fruit delivery in Winnipeg: jackfruit, rambutan, mangosteen, papaya and gift boxes delivered to homes and businesses across Winnipeg, Manitoba.",
    body: `
Winnipeg has one of the largest Filipino communities in Canada, centred in the West End and the North End, along with Chinese, Vietnamese, Punjabi, Ethiopian and Latin American families. Filipino groceries on Sargent Avenue and Asian supermarkets carry some tropical fruit, but fresh rambutan, mangosteen and jackfruit come and go.

## What Winnipeg orders
- **[Jackfruit](/fruit/jackfruit) (langka) and [papaya](/fruit/papaya):** Filipino favorites.
- **[Rambutan](/fruit/rambutan), [mangosteen](/fruit/mangosteen) and [longan](/fruit/longan):** fruit that tastes of home for many families.
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes):** sweet and smooth.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Christmas and family gatherings.

## Winter delivery
Winnipeg winters are famously cold. Fruit must never wait outside — choose an address where someone is home and unpack the box right away.

## Prices and import
Prices are in US dollars with an approximate CAD price shown. See [ordering from Canada](/canada).

## Wholesale in Winnipeg
Filipino and Asian grocers, restaurants and caterers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    slug: "halifax", name: "Halifax", region: "nova-scotia", published: D, img: "passion-fruit",
    areas: ["Dartmouth", "Bedford", "Sackville"],
    lead: "Exotic fruit delivered to Halifax, Dartmouth, Bedford and the rest of HRM.",
    description: "Exotic fruit delivery in Halifax: passion fruit, mangosteen, rambutan, guava and gift boxes delivered to Halifax, Dartmouth, Bedford and Sackville.",
    body: `
Halifax has grown fast, with newcomers from the Philippines, India, China, Syria, Nigeria and beyond, and with international students at Dalhousie, Saint Mary's and Mount Saint Vincent. Its Asian and international groceries are fewer than in larger cities, and tropical fruit has a long trip to reach the East Coast.

## What Halifax orders
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for students and families from Asia.
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [soursop](/fruit/soursop):** for South Asian, African and Caribbean kitchens.
- **[Passion fruit](/fruit/passion-fruit):** for bakers and bartenders downtown.
- **[Discovery boxes](/shop/fruit-boxes):** student care packages.

## Delivery tips
Halifax weather is wet and windy. Keep the box out of the rain and snow, and bring it inside quickly.

## Prices and import
Prices are in US dollars with an approximate CAD price shown. See [ordering from Canada](/canada).

## Wholesale in Halifax
Restaurants, cafés, grocers and caterers can buy by the case or pallet from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
];
