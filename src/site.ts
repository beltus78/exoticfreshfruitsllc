// Business details and promises. Anything in [square brackets] is a placeholder:
// it is hidden on the public site until the real value is filled in (see README → "Before launch").
export const SITE = {
  name: "Exotic Fresh Fruits",
  url: "https://exoticfreshfruitsllc.com",
  company: "Exotic Fresh Fruits LLC",
  companyNote: "Ohio limited liability company · Charter no. 3870713",
  street: "3298 Sterlingwood Ln",
  city: "Perrysburg",
  region: "OH",
  postal: "43551",
  email: "sales@exoticfreshfruitsllc.com",
  phone: "[+1 000 000 0000]",
  whatsapp: "[+1 000 000 0000]",
  hours: "Monday–Friday, 8 AM–5 PM Eastern",
  indexNowKey: "49adc5740592dd40e3f2b626bf9da8cd",
};

/** Hides "[placeholder]" values on public pages. */
export const shown = (s: string) => (s.includes("[") ? "" : s);
export const addressLine = () => `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}`;

/** Promises shown on the site. Change them here only. */
export const PROMISES = {
  wholesaleMinUsd: 1000, // minimum wholesale order value
  shipsFrom: "Perrysburg, Ohio",
  shipping: "shipped with the carrier service that suits the distance",
  // Shipping (client decision 2026-12-30): shop orders ship free to the lower 48 + DC; Canada and wholesale freight are quoted. The Google listing is US only.
  replyHours: "one business day", // we reply to every order with payment details (and the shipping quote for Canada) within this time
  holdHours: 48, // an order is held this long while payment arrives
};

/** USD → CAD display rate. Prices are charged in USD; Canadian visitors also see an approximate CAD figure. */
export const CAD_RATE = 1.38;
export type Cur = "USD" | "CAD";
export const money = (usd: number, cur: Cur = "USD", cents = true) => {
  const v = cur === "CAD" ? usd * CAD_RATE : usd;
  const s = cents ? v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Math.round(v).toLocaleString("en-US");
  return cur === "CAD" ? `≈ CA$${s}` : `$${s}`;
};

/** Lower 48 + DC for home delivery (no Alaska, Hawaii or P.O. boxes). */
export const US_STATES = "AL AZ AR CA CO CT DE DC FL GA ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(" ");
export const CA_PROV = "AB BC MB NB NL NS NT NU ON PE QC SK YT".split(" ");

export const PAY = ["zelle", "chime", "applepay", "cashapp", "bank"] as const;
export type PayMethod = (typeof PAY)[number];
export const PAY_LABEL: Record<PayMethod, string> = {
  zelle: "Zelle",
  chime: "Chime",
  applepay: "Apple Pay",
  cashapp: "Cash App",
  bank: "Bank transfer (ACH / wire)",
};
