import { LemonadeStand, Recipe } from "./lemonadeStand";
import { Weather } from "./weather";

const stand = new LemonadeStand(20, new Recipe(1, 1, 3), 0.5);
stand.buy("cups", 50, 0.05);
stand.buy("lemons", 50, 0.1);
stand.buy("sugar", 50, 0.05);
stand.buy("ice", 150, 0.01);
console.log("Start:", stand.getInventory(), "cash:", stand.getCash().toFixed(2));

for (let day = 1; day <= 3; day++) {
  const weather = Weather.random();
  const sold = stand.runDay(weather);
  console.log(`Day ${day} (${weather.describe()}): sold ${sold} cups`);
  console.log("  Left:", stand.getInventory(), "cash:", stand.getCash().toFixed(2));
}