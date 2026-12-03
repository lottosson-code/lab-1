import { askNumber, closeInput } from "./input";

async function main() {
  const cups = await askNumber("How many cups do you want to buy? ");
  console.log(`You asked for ${cups} cups.`);
  closeInput();
}

main();