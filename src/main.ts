import { LemonadeStand, Recipe } from "./lemonadeStand";

const stand = new LemonadeStand(10, new Recipe(1, 1, 3), 0.5);

stand.buy("cups", 5, 0.05);
stand.buy("lemons", 5, 0.1);
stand.buy("sugar", 5, 0.05);
stand.buy("ice", 15, 0.01);
console.log("After buying:", stand.getInventory(), "cash:", stand.getCash().toFixed(2));

stand.sellCup();
stand.sellCup();
console.log("After selling 2:", stand.getInventory(), "cash:", stand.getCash().toFixed(2));
