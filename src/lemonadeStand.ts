import type { Weather } from "./weather";

// The four kinds of supplies, and how many of each we have
export interface Supplies {
  cups: number;
  lemons: number;
  sugar: number;
  ice: number;
}

// How much of each ingredient goes into one cup of lemonade
export class Recipe {
  constructor(
    public lemons: number,
    public sugar: number,
    public ice: number,
  ) {}
}

// The state of the lemonade stand
export class LemonadeStand {
  private cash: number;
  private inventory: Supplies = { cups: 0, lemons: 0, sugar: 0, ice: 0 };
  private recipe: Recipe;
  private pricePerCup: number;

  constructor(startingCash: number, recipe: Recipe, pricePerCup: number) {
    this.cash = startingCash;
    this.recipe = recipe;
    this.pricePerCup = pricePerCup;
  }

  getCash(): number {
    return this.cash;
  }

  getInventory(): Supplies {
    return { ...this.inventory }; // a copy, so nobody can change ours directly
  }

  // Buy some of one supply. Returns false if we can't afford it.
  buy(item: keyof Supplies, amount: number, price: number): boolean {
    const cost = amount * price;
    if (cost > this.cash) {
      return false;
    }
    this.cash -= cost;
    this.inventory[item] += amount;
    return true;
  }

  // Do we have enough supplies to make one more cup?
  canMakeCup(): boolean {
    return (
      this.inventory.cups >= 1 &&
      this.inventory.lemons >= this.recipe.lemons &&
      this.inventory.sugar >= this.recipe.sugar &&
      this.inventory.ice >= this.recipe.ice
    );
  }

  // Sell one cup: use up supplies according to the recipe and collect the money.
  sellCup(): boolean {
    if (!this.canMakeCup()) {
      return false;
    }
    this.inventory.cups -= 1;
    this.inventory.lemons -= this.recipe.lemons;
    this.inventory.sugar -= this.recipe.sugar;
    this.inventory.ice -= this.recipe.ice;
    this.cash += this.pricePerCup;
    return true;
  }

   // Simulate one day of selling. Returns how many cups were sold.
  runDay(weather: Weather): number {
    const customers = weather.customerCount();
    let sold = 0;
    for (let i = 0; i < customers; i++) {
      if (this.sellCup()) {
        sold++;
      } else {
        break; // out of supplies, can't sell any more today
      }
    }
    return sold;
  }

    // How many cups can we make with what's in the inventory?
  cupsWeCanMake(): number {
    return Math.min(
      this.inventory.cups,
      Math.floor(this.inventory.lemons / this.recipe.lemons),
      Math.floor(this.inventory.sugar / this.recipe.sugar),
      Math.floor(this.inventory.ice / this.recipe.ice),
    );
  }

}