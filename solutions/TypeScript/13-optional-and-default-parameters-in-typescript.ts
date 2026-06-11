/**
 * Case Study 13: Optional and Default Parameters in TypeScript
 *
 * Challenge:
 * 1. `describePerson`:
 *    - Required: `name: string`
 *    - Optional: `age?: number`
 *    - Print `"Name: <name>, Age: <age>"` or `"Name: <name>, Age: Unknown"`
 * 2. `calculatePrice`:
 *    - Required: `basePrice: number`
 *    - Default: `discount: number = 0.1`
 *    - Return price after discount.
 * 3. Test calls as specified.
 */

// ===== Challenge 1: describePerson with optional parameter =====
function describePerson(name: string, age?: number): void {
  if (age !== undefined) {
    console.log(`Name: ${name}, Age: ${age}`);
  } else {
    console.log(`Name: ${name}, Age: Unknown`);
  }
}

// ===== Challenge 2: calculatePrice with default parameter =====
function calculatePrice(basePrice: number, discount: number = 0.1): number {
  return basePrice - basePrice * discount;
}

// ===== Challenge 3: Test calls =====
console.log("=== describePerson ===");
describePerson("Eve");
describePerson("Frank", 28);

console.log("\n=== calculatePrice ===");
console.log(`calculatePrice(100): $${calculatePrice(100)}`); // 90
console.log(`calculatePrice(100, 0.2): $${calculatePrice(100, 0.2)}`); // 80

// ===== Bonus: Additional examples =====
console.log("\n=== Bonus Examples ===");

// greet with optional parameter
function greet(name: string, age?: number): void {
  if (typeof age === "number") {
    console.log(`Hello ${name}, you are ${age} years old.`);
  } else {
    console.log(`Hello ${name}`);
  }
}
greet("Alice");
greet("Bob", 30);

// greet with default parameter
function greetWithDefault(name: string, age: number = 25): void {
  console.log(`Hello ${name}, you are ${age} years old.`);
}
greetWithDefault("Charlie");
greetWithDefault("Diana", 40);

export {};
