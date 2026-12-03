import { LemonadeStand, Recipe, type Supplies } from "./lemonadeStand";
import { Weather } from "./weather";
import { todaysPrices } from "./market";
import { askNumber, closeInput } from "./input";

const DAYS = 7;
const STARTING_CASH = 5;

async function main() {
  const stand = new LemonadeStand(STARTING_CASH, new Recipe(1, 1, 3), 0.5);
  const items: (keyof Supplies)[] = ["cups", "lemons", "sugar", "ice"];

  console.log(`Welcome to Lemonade Stand! You have $${STARTING_CASH.toFixed(2)} and ${DAYS} days.`);
  console.log("Each cup of lemonade uses 1 cup, 1 lemon, 1 sugar, and 3 ice, and sells for $0.50.");

  for (let day = 1; day <= DAYS; day++) {
    const weather = Weather.random();
    const prices = todaysPrices();

    // Tell the player about today
    console.log(`\n===== Day ${day} of ${DAYS} =====`);
    console.log(`Weather: ${weather.describe()}`);
    console.log(`Cash: $${stand.getCash().toFixed(2)}`);
    console.log("Inventory:", stand.getInventory());

    // Ask how much of each supply to buy
    for (const item of items) {
      let bought = false;
      while (!bought) {
        const amount = await askNumber(`Buy how many ${item} at $${prices[item].toFixed(2)} each? `);
        bought = stand.buy(item, amount, prices[item]);
        if (!bought) {
          console.log("  You can't afford that many. Try fewer.");
        }
      }
    }

    // Sell for the day and report
    console.log(`You have enough supplies for ${stand.cupsWeCanMake()} cups.`);
    const sold = stand.runDay(weather);
    console.log(`\nYou sold ${sold} cups!`);
    console.log("Supplies left:", stand.getInventory());
    console.log(`Cash: $${stand.getCash().toFixed(2)}`);
  }

  console.log(`\nGame over! You started with $${STARTING_CASH.toFixed(2)} and finished with $${stand.getCash().toFixed(2)}.`);
  closeInput();
}

main();