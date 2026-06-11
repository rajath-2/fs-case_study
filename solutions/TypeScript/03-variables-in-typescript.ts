/**
 * Case Study 03: Variables in TypeScript
 *
 * Challenge:
 * 1. Declare a variable called `city` and assign it your favorite city as a string.
 * 2. Declare a variable called `temperature` with type `number` and assign it a value.
 * 3. Create a variable called `isRaining` and let TypeScript infer its type.
 * 4. Write a function called `weatherReport` that takes city, temperature, and isRaining as parameters.
 *    Print a message like: "In <city>, it is <temperature>°C. Is it raining? <true/false>"
 * 5. Try calling the function with your variables.
 */

// ===== Challenge 1: city variable =====
var city: string = "Bangalore";

// ===== Challenge 2: temperature variable =====
var temperature: number = 27.5;

// ===== Challenge 3: isRaining with inferred type =====
var isRaining = false; // TypeScript infers this as boolean

// ===== Challenge 4: weatherReport function =====
function weatherReport(cityName: string, temp: number, raining: boolean): void {
  console.log(
    `In ${cityName}, it is ${temp}°C. Is it raining? ${raining}`
  );
}

// ===== Challenge 5: Call the function =====
weatherReport(city, temperature, isRaining);
weatherReport("Mumbai", 32, true);
weatherReport("Shimla", 15, false);

// ===== Bonus: Variable scope demonstration =====
var globalVar: string = "I am accessible everywhere";

class WeatherStation {
  stationName: string = "Central Station";
  static region: string = "South India";

  showLocal(): void {
    var localVar: string = "I only exist inside this function";
    console.log(localVar);
    console.log(this.stationName);
  }
}

console.log(`\nGlobal: ${globalVar}`);
console.log(`Static: ${WeatherStation.region}`);

export {};
