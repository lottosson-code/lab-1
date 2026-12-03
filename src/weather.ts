// The only three conditions the weather can have
export type Condition = "sunny" | "cloudy" | "rainy";

export class Weather {
  constructor(
    public readonly condition: Condition,
    public readonly temperature: number, // degrees Fahrenheit
  ) {}

  // Make a random day's weather
  static random(): Weather {
    const conditions: Condition[] = ["sunny", "cloudy", "rainy"];
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    const temperature = 55 + Math.floor(Math.random() * 46); // 55 to 100°F
    return new Weather(condition, temperature);
  }

  describe(): string {
    return `${this.condition}, ${this.temperature}°F`;
  }

    // How many people want lemonade today: more when it's hot and sunny
  customerCount(): number {
    const conditionFactor = { sunny: 1.0, cloudy: 0.7, rainy: 0.3 }[this.condition];
    const base = (this.temperature - 50) * 2; // 55°F gives 10 people, 100°F gives 100
    const randomness = 0.8 + Math.random() * 0.4; // up to 20% more or less
    return Math.round(base * conditionFactor * randomness);
  }
  
}