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
}