import type { Region } from "../locations";

// US states, batch 1 (largest markets). Each body is written for that state — keep it that way.
const D = "2026-12-10";
export const US_REGIONS: Region[] = [
  {
    code: "OH", slug: "ohio", name: "Ohio", country: "US", published: D, img: "market",
    cities: ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Akron", "Dayton", "Perrysburg", "Youngstown", "Canton", "Dublin"],
    near: ["michigan", "pennsylvania", "indiana", "kentucky", "west-virginia"],
    lead: "Our home state: exotic and fresh fruit packed cold in Perrysburg and delivered across Ohio, from Toledo to Cincinnati.",
    description: "Exotic fruit delivery in Ohio from our Perrysburg warehouse: mangosteen, rambutan, dragon fruit and gift boxes for Columbus, Cleveland, Cincinnati and Toledo.",
    body: `
Exotic Fresh Fruits is an Ohio company. Every order is packed at our warehouse at 3298 Sterlingwood Ln in Perrysburg, just south of Toledo, so Ohio deliveries have the shortest trip of anywhere we ship.

## Exotic fruit in Ohio
Ohio grows wonderful apples, peaches, strawberries and sweet corn, but tropical fruit has to come from far away. Columbus, Cleveland and Cincinnati each have Asian, Latin American, Somali, Nepali-Bhutanese and Indian communities and the international markets that serve them — yet fresh [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan) are still hard to find, and in smaller cities like Lima, Mansfield or Zanesville, nearly impossible.

## Popular orders around Ohio
- **Columbus:** a young, international city with Ohio State students and families from all over the world — [discovery boxes](/shop/fruit-boxes) and [dragon fruit](/fruit/dragon-fruit) are favorites.
- **Cleveland and Akron:** [soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya) for Puerto Rican and Caribbean cooking on the near west side.
- **Cincinnati and Dayton:** [gift baskets](/fruit/exotic-fruit-gift-basket) for clients and family over the holidays.
- **Toledo and Northwest Ohio:** our home turf, with the freshest possible fruit.

## Weather in Ohio
Ohio winters swing between thaw and hard freeze, and lake-effect snow is common near Lake Erie. Summers are hot and humid. In either season, bring the box inside as soon as it arrives and unpack the fruit the same day.

## Wholesale fruit in Ohio
We supply grocery stores, restaurants, juice bars, caterers and offices across Ohio by the case or pallet, from a $1,000 minimum. Case prices for bananas, berries, citrus, melons, apples, mangoes and kiwifruit are on our [wholesale page](/wholesale); exotic fruit is quoted on request.`,
  },
  {
    code: "CA", slug: "california", name: "California", country: "US", published: D, img: "dragon-fruit",
    cities: ["Los Angeles", "San Diego", "San Jose", "San Francisco", "Fresno", "Sacramento", "Oakland", "Irvine", "Long Beach", "Westminster"],
    near: ["oregon", "nevada", "arizona"],
    lead: "Mangosteen, rambutan, longan, durian and more, delivered to homes and businesses across California.",
    description: "Exotic fruit delivery in California: mangosteen, rambutan, longan, durian, soursop and gift boxes delivered to Los Angeles, San Diego, the Bay Area and beyond.",
    body: `
California is the one state where some tropical fruit grows commercially. Dragon fruit farms dot San Diego County and the Inland Empire, and avocados, citrus and cherimoya grow in the south. But many favorites — mangosteen, rambutan, longan, durian, fresh lychee out of season — still have to be imported, and they're often only sold in specialty markets.

## Exotic fruit in California
Southern California's Asian communities — Vietnamese in Westminster and Garden Grove, Chinese in the San Gabriel Valley, Filipino in Daly City, Carson and National City, Thai in East Hollywood — mean that many Californians grew up with these fruits. If you live near those neighborhoods, you know the markets. If you're in the Central Valley, the Inland Empire, the Sierra foothills or the North Coast, ordering online is often the easiest way to get [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan), [longan](/fruit/longan) or [durian](/fruit/durian).

## What Californians order
- **[Mangosteen](/fruit/mangosteen):** sourced from Thailand, Mexico or Puerto Rico depending on season.
- **[Soursop](/fruit/soursop) and [guava](/fruit/guava):** for Mexican and Central American agua fresca and desserts.
- **[Durian](/fruit/durian) and [jackfruit](/fruit/jackfruit):** fresh in season, durian frozen the rest of the year.
- **Gift boxes:** a [tropical discovery box](/shop/fruit-boxes) for someone who has tried everything at the farmers market.

## Heat and delivery
Inland California summers are very hot — Fresno, Bakersfield, Riverside and Palm Springs regularly pass 100 °F. Our boxes are insulated with cold packs, but fruit shouldn't sit on a sunny doorstep. Choose an address where someone can bring it in.

## Wholesale in California
Juice bars, smoothie shops, boba tea shops, Asian and Latin grocers and restaurants can order by the case or pallet, from a $1,000 minimum. See the [wholesale price list](/wholesale).`,
  },
  {
    code: "TX", slug: "texas", name: "Texas", country: "US", published: D, img: "soursop",
    cities: ["Houston", "Dallas", "San Antonio", "Austin", "Fort Worth", "El Paso", "Arlington", "Plano", "McAllen", "Sugar Land"],
    near: ["oklahoma", "louisiana", "new-mexico", "arkansas"],
    lead: "Exotic fruit delivered to Houston, Dallas, San Antonio, Austin and every corner of Texas.",
    description: "Exotic fruit delivery in Texas: soursop, mangosteen, rambutan, guava, dragon fruit and gift boxes delivered to Houston, Dallas, San Antonio, Austin and all of Texas.",
    body: `
Texas is big, and so is its appetite for tropical fruit. We deliver exotic and fresh fruit to homes and businesses from the Panhandle to the Rio Grande Valley.

## Exotic fruit in Texas
The Rio Grande Valley grows citrus — famously Ruby Red grapefruit — and some backyard mango and guava, but tropical fruit such as mangosteen, rambutan and longan comes from abroad. Houston has one of the largest Vietnamese communities in the US, along with large Chinese, Filipino, Nigerian, Indian and Central American communities; Bellaire Boulevard's markets are well known for Asian fruit. Dallas–Fort Worth, Austin and San Antonio have their own Asian and Latin markets. Outside the big metros, though, a [mangosteen](/fruit/mangosteen) or a fresh [soursop](/fruit/soursop) is a rare sight.

## Texas favorites
- **[Soursop (guanábana)](/fruit/soursop):** for aguas frescas, licuados and paletas.
- **[Pink guava](/fruit/guava):** for agua de guayaba and holiday ponche.
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes)** and **[papaya](/fruit/papaya):** everyday staples in many Texas kitchens.
- **[Rambutan](/fruit/rambutan), [longan](/fruit/longan) and [durian](/fruit/durian):** for Vietnamese, Chinese and Filipino families, especially at Tết and Lunar New Year.

In Central Texas? See [fresh fruit delivery in Austin](/exotic-fruit-delivery/texas/austin) for everyday and exotic fruit in one order.

## Texas heat
Summer temperatures across most of Texas sit in the high 90s °F or above for weeks. Boxes are insulated and chilled, but bring them inside quickly and refrigerate delicate fruit like [lychee](/fruit/lychee) and berries right away.

## Wholesale in Texas
Juice bars, raspados and paleta shops, taquerías, Asian and Latin grocers and caterers across Texas can order by the case or pallet. Minimum order $1,000 — see [wholesale](/wholesale).`,
  },
  {
    code: "FL", slug: "florida", name: "Florida", country: "US", published: D, img: "star-fruit",
    cities: ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale", "St. Petersburg", "Hialeah", "Tallahassee", "West Palm Beach", "Gainesville"],
    near: ["georgia", "alabama"],
    lead: "Exotic fruit delivered across Florida — the fruit that doesn't grow in your backyard, from mangosteen to durian.",
    description: "Exotic fruit delivery in Florida: mangosteen, rambutan, durian, longan and gift boxes delivered to Miami, Orlando, Tampa, Jacksonville and the rest of Florida.",
    body: `
Florida is the only part of the lower 48 where many tropical fruits grow outdoors. South Florida's Redland area near Homestead grows mango, lychee, longan, star fruit, sapodilla and jackfruit, and Floridians know a good mango when they see one. So why order exotic fruit here? Because the fruit that doesn't grow well in Florida — and the fruit that's out of local season — still has to come from somewhere.

## Exotic fruit in Florida
- **Mangosteen** grows poorly in Florida's soil and climate, so ours comes from Thailand, Mexico or Puerto Rico. See [how to eat mangosteen](/guides/what-is-mangosteen-and-how-to-eat-it).
- **[Rambutan](/fruit/rambutan)** needs a wetter, warmer climate than South Florida offers; ours is from Central America.
- **[Durian](/fruit/durian)** is imported fresh in season and frozen the rest of the year.
- **Lychee and longan** have a short Florida season in early summer; outside it, we source imports.

North and Central Florida — Jacksonville, Tallahassee, Gainesville, Ocala — get frost most winters, so even Florida-grown tropical fruit is a South Florida specialty.

## Who orders in Florida
Miami's Cuban, Haitian, Colombian, Venezuelan and Jamaican families buy [soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya); Orlando's Puerto Rican community does too. Retirees from the Northeast send [gift baskets](/fruit/exotic-fruit-gift-basket) back home — and we deliver those to every lower-48 state.

## Heat and storms
Florida summers are hot, humid and stormy. Bring the box in as soon as it arrives. During hurricane warnings, we may hold your order until carriers resume normal service.

## Wholesale in Florida
Juice bars, smoothie shops, hotels, restaurants and Caribbean and Latin grocers can order by the case or pallet, from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    code: "NY", slug: "new-york", name: "New York", country: "US", published: D, img: "mangosteen",
    cities: ["New York City", "Buffalo", "Rochester", "Yonkers", "Syracuse", "Albany", "Flushing", "Long Island", "White Plains", "Ithaca"],
    near: ["new-jersey", "pennsylvania", "connecticut", "vermont", "massachusetts", "ontario"],
    lead: "Exotic fruit delivered to New York City, Long Island, Upstate New York and everywhere in between.",
    description: "Exotic fruit delivery in New York: mangosteen, rambutan, durian, soursop and gift boxes delivered to NYC, Long Island, Buffalo, Rochester, Albany and all of New York.",
    body: `
New York City may have the best exotic fruit shopping in North America: the fruit stands of Flushing, Manhattan's Chinatown and Sunset Park in Brooklyn, and Caribbean markets in Flatbush and the Bronx. Upstate, though, the picture is very different — in Binghamton, Plattsburgh or the Finger Lakes, a fresh rambutan is a rare find.

## Exotic fruit in New York
- **For New York City:** order a [gift basket](/fruit/exotic-fruit-gift-basket) or [deluxe exotic collection](/fruit/deluxe-exotic-collection) delivered to an apartment or office, without carrying a heavy box home on the subway.
- **For Long Island and Westchester:** [discovery boxes](/shop/fruit-boxes) for family gatherings, Diwali, Lunar New Year and Christmas.
- **For Upstate New York:** [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan), [longan](/fruit/longan) and [durian](/fruit/durian) delivered to cities and towns where Asian markets are few.
- **For Caribbean cooking:** [soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya) for Jamaican, Haitian, Dominican, Puerto Rican and Trinidadian dishes.

## Apartment and office deliveries
In New York City, most deliveries go to buildings. Put your apartment number in the address, and let your doorman or front desk know that a perishable box is coming. For office deliveries, check that someone will be there to receive it.

## Upstate winters
Buffalo, Rochester, Syracuse and the North Country get heavy lake-effect snow and long freezes. Fruit should come inside as soon as it arrives.

## Wholesale in New York
Bodegas, juice bars, restaurants, hotels, caterers and specialty grocers can buy by the case or pallet, delivered by refrigerated freight, from a $1,000 minimum. See [wholesale prices](/wholesale).`,
  },
  {
    code: "IL", slug: "illinois", name: "Illinois", country: "US", published: D, img: "longan",
    cities: ["Chicago", "Aurora", "Naperville", "Joliet", "Rockford", "Springfield", "Peoria", "Champaign", "Evanston", "Schaumburg"],
    near: ["indiana", "wisconsin", "iowa", "missouri", "kentucky", "michigan"],
    lead: "Exotic fruit delivered to Chicago, the suburbs and downstate Illinois — packed cold in neighboring Ohio.",
    description: "Exotic fruit delivery in Illinois: mangosteen, rambutan, longan, guava and gift boxes delivered to Chicago, Naperville, Aurora, Rockford, Springfield and all of Illinois.",
    body: `
Illinois is close to our Ohio warehouse, which makes it one of our most practical delivery areas in the Midwest. We deliver exotic and fresh fruit to Chicago, the collar counties and downstate towns alike.

## Exotic fruit in Illinois
Chicago's food neighborhoods are a big part of its identity: Argyle Street's Vietnamese markets, Chinatown on the South Side, Devon Avenue's South Asian groceries, and the Mexican and Puerto Rican markets of Pilsen, Little Village and Humboldt Park. If you live near them, you can usually find some tropical fruit in season. In the suburbs and downstate — Peoria, Champaign, Springfield, the Quad Cities — the choice is far smaller.

## Illinois favorites
- **[Longan](/fruit/longan) and [lychee](/fruit/lychee):** for Vietnamese and Chinese families, especially around Lunar New Year.
- **[Guava](/fruit/guava), [papaya](/fruit/papaya) and [soursop](/fruit/soursop):** for Mexican and Puerto Rican cooking.
- **[Ataulfo mangoes](/fruit/ataulfo-mangoes):** the honey mango many Chicagoans prefer.
- **[Discovery boxes](/shop/fruit-boxes):** for University of Illinois students, families in the suburbs and anyone who wants to try something new.

## Chicago winters
Chicago winters bring wind chills well below zero °F. Fruit can freeze if it sits outside, so choose an address where someone is home, or a building with a front desk.

## Wholesale in Illinois
Juice bars, paleterías, restaurants, caterers and Asian and Latin grocers can buy by the case or pallet, from a $1,000 minimum, delivered by refrigerated freight. See [wholesale prices](/wholesale).`,
  },
  {
    code: "PA", slug: "pennsylvania", name: "Pennsylvania", country: "US", published: D, img: "lychee",
    cities: ["Philadelphia", "Pittsburgh", "Allentown", "Erie", "Reading", "Scranton", "Harrisburg", "Lancaster", "Bethlehem", "State College"],
    near: ["ohio", "new-york", "new-jersey", "maryland", "delaware", "west-virginia"],
    lead: "Exotic fruit delivered to Philadelphia, Pittsburgh and every town in between, from our warehouse in neighboring Ohio.",
    description: "Exotic fruit delivery in Pennsylvania: lychee, mangosteen, rambutan, soursop and gift boxes delivered to Philadelphia, Pittsburgh, Allentown, Erie and all of PA.",
    body: `
Pennsylvania borders Ohio, so our fruit has a short trip to Pittsburgh and Erie, and a manageable one to Philadelphia and the Lehigh Valley.

## Exotic fruit in Pennsylvania
Philadelphia's Chinatown and the Vietnamese and Cambodian markets of South Philly carry tropical fruit in season, as do Puerto Rican and Dominican markets in North Philadelphia, Reading, Allentown and Lancaster. Pittsburgh has a smaller Asian market scene in the Strip District and Squirrel Hill. Elsewhere — the Poconos, central PA, the northern tier — exotic fruit is scarce.

## Pennsylvania favorites
- **[Lychee](/fruit/lychee), [longan](/fruit/longan) and [rambutan](/fruit/rambutan):** compare them in our guide to [rambutan vs lychee vs longan](/guides/rambutan-vs-lychee-vs-longan).
- **[Soursop](/fruit/soursop), [guava](/fruit/guava) and [papaya](/fruit/papaya):** for Puerto Rican and Dominican kitchens in Reading, Allentown and Philadelphia.
- **[Mangosteen](/fruit/mangosteen):** read [how to eat mangosteen](/guides/what-is-mangosteen-and-how-to-eat-it).
- **Gift baskets:** popular with Pittsburgh and Philadelphia businesses for client thank-yous.

## Weather
Pennsylvania winters are cold and snowy, especially in the mountains and around Erie. Bring the box inside promptly and unpack it the same day.

## Wholesale in Pennsylvania
Restaurants, juice bars, caterers, universities, grocers and corner stores can buy by the case or pallet. Minimum order $1,000 — see [wholesale](/wholesale).`,
  },
  {
    code: "GA", slug: "georgia", name: "Georgia", country: "US", published: D, img: "passion-fruit",
    cities: ["Atlanta", "Augusta", "Columbus", "Savannah", "Athens", "Macon", "Duluth", "Marietta", "Alpharetta", "Lawrenceville"],
    near: ["florida", "south-carolina", "north-carolina", "tennessee", "alabama"],
    lead: "Exotic fruit delivered to Atlanta, Savannah, Augusta and every corner of Georgia.",
    description: "Exotic fruit delivery in Georgia: passion fruit, mangosteen, rambutan, soursop and gift boxes delivered to Atlanta, Savannah, Augusta, Athens and all of Georgia.",
    body: `
Georgia is the Peach State, and its summer peaches, Vidalia onions and pecans are famous. Tropical fruit is another matter — it has to be imported, and outside metro Atlanta it can be very hard to find.

## Exotic fruit in Georgia
Metro Atlanta's Buford Highway is one of the best-known international food corridors in the South, lined with Vietnamese, Korean, Chinese and Mexican markets. Gwinnett County — Duluth, Lawrenceville, Norcross — has large Korean, Vietnamese, Indian and Latin American communities, and Atlanta has a large Caribbean and West African population too. Beyond the perimeter, in Macon, Valdosta or the North Georgia mountains, exotic fruit is a rare find.

## Georgia favorites
- **[Passion fruit](/fruit/passion-fruit) and [guava](/fruit/guava):** for Caribbean and Latin desserts and drinks.
- **[Soursop](/fruit/soursop):** a favorite with Jamaican, Nigerian and Ghanaian families.
- **[Rambutan](/fruit/rambutan), [mangosteen](/fruit/mangosteen) and [longan](/fruit/longan):** for Korean, Vietnamese and Chinese families and anyone curious.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for Atlanta's corporate clients and holiday thank-yous.

## Georgia heat
Georgia summers are long, hot and humid. Our boxes are insulated and chilled, but fruit shouldn't wait on a sunny porch — bring it in and refrigerate delicate fruit straight away.

## Wholesale in Georgia
Juice bars, smoothie shops, caterers, restaurants and international grocers across Georgia can order by the case or pallet, from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    code: "NC", slug: "north-carolina", name: "North Carolina", short: "in NC", country: "US", published: D, img: "papaya",
    cities: ["Charlotte", "Raleigh", "Greensboro", "Durham", "Winston-Salem", "Fayetteville", "Cary", "Wilmington", "Asheville", "Chapel Hill"],
    near: ["south-carolina", "virginia", "tennessee", "georgia"],
    lead: "Exotic fruit delivered to Charlotte, the Triangle, the Triad and from the mountains to the coast in North Carolina.",
    description: "Exotic fruit delivery in North Carolina: papaya, mangosteen, rambutan, dragon fruit and gift boxes delivered to Charlotte, Raleigh, Durham, Greensboro and more.",
    body: `
North Carolina grows sweet potatoes, blueberries, muscadine grapes and apples in the mountains — but no tropical fruit. We deliver exotic and fresh fruit everywhere from Asheville to the Outer Banks.

## Exotic fruit in North Carolina
Charlotte and the Research Triangle have grown fast, drawing families from India, China, Vietnam, Korea, Mexico and Central America, and the international markets have followed. Fayetteville, home to Fort Bragg, has a diverse military community that has often lived overseas and misses the fruit of Asia and the Pacific. In rural North Carolina, though, a fresh mangosteen or a soursop is hard to come by.

## North Carolina favorites
- **[Papaya](/fruit/papaya), [Ataulfo mangoes](/fruit/ataulfo-mangoes) and [guava](/fruit/guava):** everyday fruit for many Latin American families.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for military families who served in Asia, and for anyone curious.
- **[Dragon fruit](/fruit/dragon-fruit):** easy to love — see [how to tell if dragon fruit is ripe](/guides/how-to-tell-if-dragon-fruit-is-ripe).
- **[Discovery boxes](/shop/fruit-boxes):** care packages for students at UNC, Duke, NC State and App State.

## Weather
Summers in North Carolina are hot and humid, and hurricane season affects the coast. Bring your box in as soon as it arrives, and unpack the fruit the same day.

## Wholesale in North Carolina
Restaurants, juice bars, caterers, universities and international grocers can buy by the case or pallet, from a $1,000 minimum. See the [wholesale price list](/wholesale).`,
  },
  {
    code: "MI", slug: "michigan", name: "Michigan", country: "US", published: D, img: "rambutan",
    cities: ["Detroit", "Grand Rapids", "Ann Arbor", "Lansing", "Troy", "Dearborn", "Warren", "Sterling Heights", "Kalamazoo", "Flint"],
    near: ["ohio", "indiana", "wisconsin", "illinois", "ontario"],
    lead: "Exotic fruit delivered across Michigan from just over the state line in Perrysburg, Ohio.",
    description: "Exotic fruit delivery in Michigan: rambutan, mangosteen, guava, dragon fruit and gift boxes delivered to Detroit, Ann Arbor, Grand Rapids, Lansing and all of Michigan.",
    body: `
Our warehouse in Perrysburg, Ohio is a short drive from the Michigan line, so Detroit, Ann Arbor and Southeast Michigan are among our closest delivery areas.

## Exotic fruit in Michigan
Michigan grows cherries, apples, blueberries and peaches, but nothing tropical. Metro Detroit is home to one of the largest Arab American communities in the US — centered on Dearborn — and to large Chaldean, Bangladeshi, Indian, Chinese and Mexican communities in Hamtramck, Troy, Madison Heights and Southwest Detroit. Grand Rapids and Lansing have growing Vietnamese, Burmese and Congolese communities. In northern Michigan and the Upper Peninsula, exotic fruit is very hard to buy.

## Michigan favorites
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** for families from Southeast Asia and South Asia.
- **[Guava](/fruit/guava) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for South Asian, Middle Eastern and Mexican kitchens.
- **[Dragon fruit](/fruit/dragon-fruit) and [passion fruit](/fruit/passion-fruit):** colorful additions to a fruit platter.
- **Gift boxes:** for University of Michigan and Michigan State students, and for cabin weekends up north.

## Michigan winters
Lake-effect snow and long freezes are normal from December to March. Fruit should come inside the moment it arrives.

## Wholesale in Michigan
Grocers, restaurants, juice bars, hookah lounges, caterers and offices can order by the case or pallet. Our Ohio location makes Michigan freight simple. Minimum order $1,000 — see [wholesale](/wholesale).`,
  },
  {
    code: "NJ", slug: "new-jersey", name: "New Jersey", country: "US", published: D, img: "guava",
    cities: ["Newark", "Jersey City", "Paterson", "Edison", "Elizabeth", "Trenton", "Fort Lee", "Hoboken", "Toms River", "Cherry Hill"],
    near: ["new-york", "pennsylvania", "delaware"],
    lead: "Exotic fruit delivered to North Jersey, the Shore and South Jersey — homes, offices and businesses.",
    description: "Exotic fruit delivery in New Jersey: guava, mangosteen, rambutan, soursop and gift boxes delivered to Newark, Jersey City, Edison, Fort Lee, Trenton and all of NJ.",
    body: `
New Jersey is the Garden State, famous for its tomatoes, blueberries and cranberries. It is also one of the most diverse states in the country, and its food reflects that.

## Exotic fruit in New Jersey
Edison and Iselin's Oak Tree Road has one of the largest Indian shopping districts in the US. Fort Lee, Palisades Park and Ridgefield have big Korean communities. Jersey City and Bergenfield have large Filipino populations, and Newark, Elizabeth, Paterson and Union City have deep Portuguese, Brazilian, Dominican, Peruvian, Colombian and Cuban roots. Many families grew up with [guava](/fruit/guava), [mango](/fruit/ataulfo-mangoes), [jackfruit](/fruit/jackfruit) and [soursop](/fruit/soursop). In South Jersey and at the Shore, exotic fruit is harder to find.

## New Jersey favorites
- **[Guava](/fruit/guava) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for Indian, Latin and Filipino kitchens.
- **[Jackfruit](/fruit/jackfruit):** a whole fruit for a family gathering.
- **[Mangosteen](/fruit/mangosteen) and [rambutan](/fruit/rambutan):** for Korean, Filipino and Southeast Asian families.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for New Jersey's many corporate offices and holiday parties.

## Deliveries to apartments and offices
Many New Jersey deliveries go to apartment buildings along the Hudson or to corporate parks. Include your apartment or suite number, and make sure someone can receive a perishable box.

## Wholesale in New Jersey
Grocers, bodegas, juice bars, restaurants and caterers can buy by the case or pallet, from a $1,000 minimum. See [wholesale prices](/wholesale).`,
  },
  {
    code: "VA", slug: "virginia", name: "Virginia", country: "US", published: D, img: "jackfruit",
    cities: ["Virginia Beach", "Richmond", "Arlington", "Alexandria", "Norfolk", "Chesapeake", "Fairfax", "Annandale", "Roanoke", "Charlottesville"],
    near: ["washington-dc", "maryland", "north-carolina", "west-virginia", "tennessee", "kentucky"],
    lead: "Exotic fruit delivered to Northern Virginia, Richmond, Hampton Roads and the Blue Ridge.",
    description: "Exotic fruit delivery in Virginia: jackfruit, mangosteen, rambutan, durian and gift boxes delivered to Northern Virginia, Richmond, Virginia Beach, Roanoke and more.",
    body: `
Virginia grows apples in the Shenandoah Valley and peanuts in the Tidewater, but its tropical fruit is all imported. We deliver exotic and fresh fruit throughout the Commonwealth.

## Exotic fruit in Virginia
Northern Virginia is one of the most international areas in the country: Annandale's Koreatown, Falls Church's Eden Center (the best-known Vietnamese shopping center on the East Coast), and large Indian, Salvadoran, Ethiopian and Afghan communities in Fairfax, Loudoun and Prince William counties. Hampton Roads has a large Filipino community, many with ties to the Navy. Further south and west, exotic fruit is hard to find.

## Virginia favorites
- **[Jackfruit](/fruit/jackfruit) and [mangosteen](/fruit/mangosteen):** for Filipino and Southeast Asian families in Hampton Roads and Northern Virginia.
- **[Durian](/fruit/durian):** fresh in season, frozen the rest of the year.
- **[Papaya](/fruit/papaya), [guava](/fruit/guava) and [Ataulfo mangoes](/fruit/ataulfo-mangoes):** for Central American and South Asian kitchens.
- **[Discovery boxes](/shop/fruit-boxes):** for students at UVA, Virginia Tech and VCU.

## Weather
Virginia summers are hot and humid; winters are mild near the coast and cold in the mountains. Bring your box in quickly in any season.

## Wholesale in Virginia
Restaurants, caterers, juice bars, international grocers and government-contractor offices can buy by the case or pallet, from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    code: "WA", slug: "washington", name: "Washington", short: "in Washington State", country: "US", published: D, img: "kiwi",
    cities: ["Seattle", "Spokane", "Tacoma", "Vancouver", "Bellevue", "Kent", "Everett", "Renton", "Federal Way", "Yakima"],
    near: ["oregon", "idaho", "british-columbia"],
    lead: "Exotic fruit delivered to Seattle, Spokane, Tacoma and communities across Washington State.",
    description: "Exotic fruit delivery in Washington State: mangosteen, rambutan, durian, dragon fruit and gift boxes delivered to Seattle, Bellevue, Tacoma, Spokane and more.",
    body: `
Washington State grows more apples than any other state, along with cherries, pears and berries. Our [Red Delicious apples](/fruit/red-delicious-apples) come from Washington. Tropical fruit, on the other hand, can't grow here, and it all travels a long way.

## Exotic fruit in Washington
Seattle's International District, and Asian markets in Bellevue, Kent, Renton and Lynnwood, serve large Chinese, Filipino, Vietnamese, Korean, Japanese and Cambodian communities. Tacoma and Lakewood have Pacific Islander and Korean communities linked to Joint Base Lewis-McChord. East of the Cascades — Spokane, Yakima, the Tri-Cities, Wenatchee — the choice of exotic fruit is much smaller.

## Washington favorites
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [durian](/fruit/durian):** for Southeast Asian and Chinese families.
- **[Dragon fruit](/fruit/dragon-fruit):** grown in Vietnam, Ecuador and Mexico and a hit with kids.
- **[Papaya](/fruit/papaya), [jackfruit](/fruit/jackfruit) and [passion fruit](/fruit/passion-fruit):** for Filipino and Pacific Islander cooking.
- **Gift boxes:** for tech offices in Seattle and Bellevue.

## Rain and cold
Western Washington's winters are wet and grey; Eastern Washington's are cold and snowy. Keep the box out of the rain and bring it inside as soon as it arrives.

## Wholesale in Washington
Boba tea shops, smoothie bars, Asian grocers, restaurants and caterers can order by the case or pallet, from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
  {
    code: "MA", slug: "massachusetts", name: "Massachusetts", country: "US", published: D, img: "blueberry",
    cities: ["Boston", "Worcester", "Springfield", "Cambridge", "Lowell", "Brockton", "Quincy", "Lynn", "New Bedford", "Lawrence"],
    near: ["rhode-island", "connecticut", "new-hampshire", "vermont", "new-york"],
    lead: "Exotic fruit delivered to Boston, Worcester, Cape Cod and the Berkshires.",
    description: "Exotic fruit delivery in Massachusetts: mangosteen, rambutan, soursop, guava and gift boxes delivered to Boston, Cambridge, Worcester, Springfield and all of Massachusetts.",
    body: `
Massachusetts is known for cranberries from the bogs of Plymouth County and apples from orchards west of Boston. Tropical fruit, though, is imported — and outside Boston it can be hard to find.

## Exotic fruit in Massachusetts
Boston's Chinatown, Dorchester's Vietnamese shops around Fields Corner, and Quincy's Asian supermarkets carry tropical fruit in season. Lowell has one of the largest Cambodian communities in the US. Lawrence, Holyoke and Springfield have large Dominican and Puerto Rican populations, and Dorchester, Mattapan and Brockton have large Haitian and Cape Verdean communities. Students at the region's many universities come from every corner of the world.

## Massachusetts favorites
- **[Soursop](/fruit/soursop) and [guava](/fruit/guava):** for Haitian, Dominican, Puerto Rican and Cape Verdean kitchens.
- **[Mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) and [longan](/fruit/longan):** for Cambodian, Vietnamese and Chinese families, and for students far from home.
- **[Discovery boxes](/shop/fruit-boxes):** care packages for students in Boston, Cambridge, Amherst and Worcester.
- **[Gift baskets](/fruit/exotic-fruit-gift-basket):** for biotech and university offices.

## Winter delivery
Nor'easters and deep freezes are part of a New England winter. Bring the box inside as soon as it arrives. For dorms and apartments, check that someone can receive it.

## Wholesale in Massachusetts
Restaurants, juice bars, caterers, universities and grocers can buy by the case or pallet, from a $1,000 minimum. See [wholesale prices](/wholesale).`,
  },
  {
    code: "DC", slug: "washington-dc", name: "Washington DC", country: "US", published: D, img: "basket",
    cities: ["Capitol Hill", "Georgetown", "Dupont Circle", "Columbia Heights", "Navy Yard", "Adams Morgan", "Petworth", "Anacostia", "Foggy Bottom", "Brookland"],
    near: ["maryland", "virginia"],
    lead: "Exotic fruit and fruit gift baskets delivered to homes, embassies and offices across Washington DC.",
    description: "Exotic fruit delivery in Washington DC: mangosteen, rambutan, soursop and fruit gift baskets delivered to homes and offices from Capitol Hill to Georgetown.",
    body: `
Washington DC is one of the most international cities in the US, with embassies, international organizations and residents from nearly every country. We deliver exotic and fresh fruit to homes and offices across all eight wards.

## Exotic fruit in DC
The District itself has few large Asian or Latin supermarkets; most are across the line in Maryland and Northern Virginia. Columbia Heights and Mount Pleasant have Salvadoran and Central American shops, and DC has a large Ethiopian community. But for fruit like [mangosteen](/fruit/mangosteen), [rambutan](/fruit/rambutan) or [durian](/fruit/durian), most residents have to drive to the suburbs. Delivery saves the trip.

## DC favorites
- **[Gift baskets](/fruit/exotic-fruit-gift-basket) and the [deluxe exotic collection](/fruit/deluxe-exotic-collection):** for client thank-yous, embassy receptions and colleagues.
- **[Soursop](/fruit/soursop), [papaya](/fruit/papaya) and [guava](/fruit/guava):** for Central American and Caribbean kitchens.
- **[Mangosteen](/fruit/mangosteen), [lychee](/fruit/lychee) and [rambutan](/fruit/rambutan):** for anyone who has lived or traveled in Asia.

## Deliveries to apartments and offices
Most DC deliveries go to apartment buildings or offices with a front desk or mailroom. Include your unit or suite number, and make sure someone can bring a perishable box inside promptly. Some federal buildings screen or restrict deliveries, so a home address is often the better choice.

## Wholesale in DC
Restaurants, caterers, juice bars, hotels and offices can order by the case or pallet, from a $1,000 minimum. See [wholesale](/wholesale).`,
  },
];
