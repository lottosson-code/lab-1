import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

// Ask for a whole number (0 or more). Keeps asking until the answer is valid.
export async function askNumber(question: string): Promise<number> {
  while (true) {
    const answer = await rl.question(question);
    const n = Number(answer);
    if (Number.isInteger(n) && n >= 0) {
      return n;
    }
    console.log("Please enter a whole number (0 or more).");
  }
}

export function closeInput(): void {
  rl.close();
}