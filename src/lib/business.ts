export const BUSINESS = {
  brand: "Sukoon",
  domain: "trysukoon.co",
  operator: "Priyanshu Barnwal",
  email: "priyanzcocompany@gmail.com",
  phone: "+91 70312 70249",
  address: "Near PHC, Station Road, Ukhra, Paschim Bardhaman, West Bengal",
  // WhatsApp-only support line (no calls).
  supportWhatsapp: "7031270249",
  updated: "2 November 2026",
};

export const COIN_PACKS = [
  { priceInr: 249, coins: 250 },
  { priceInr: 499, coins: 550 },
  { priceInr: 999, coins: 1150 },
  { priceInr: 2499, coins: 3000 },
];

/** Saathi payouts are settled this many days after they're earned. */
export const PAYOUT_DAYS = 3;

/** A Saathi's daily goal: stay online at least this many seconds. */
export const DAILY_ONLINE_TARGET_SECONDS = 2 * 60 * 60;

/** While true, every Saathi screen is replaced by a "app is down" notice and Saathis can't go online. */
export const SAATHI_APP_DOWN = false;
