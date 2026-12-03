import type { Supplies } from "./lemonadeStand";

// Normal price of one unit of each supply, in dollars
const BASE_PRICES: Supplies = { cups: 0.05, lemons: 0.1, sugar: 0.05, ice: 0.01 };

// Change a price randomly by up to 20% up or down, rounded to the cent
function vary(price: number): number {
  const factor = 0.8 + Math.random() * 0.4;
  return Math.round(price * factor * 100) / 100;
}

// Today's price for each supply
export function todaysPrices(): Supplies {
  return {
    cups: vary(BASE_PRICES.cups),
    lemons: vary(BASE_PRICES.lemons),
    sugar: vary(BASE_PRICES.sugar),
    ice: vary(BASE_PRICES.ice),
  };
}