/**
 * Case Study 01: Introduction to TypeScript
 * 
 * Challenge:
 * 1. Change the `message` variable to your own name and print a personalized greeting.
 * 2. Try declaring a variable for your age and print it with a message.
 * 3. What happens if you try to assign a number to a variable declared as a string?
 */

// Challenge 1: Personalized greeting
let message: string = "Hello, Rajath!";
console.log(message);

// Challenge 2: Age variable
let myAge: number = 28;
console.log(`I am ${myAge} years old.`);

// Challenge 3: Type error demonstration (commented out to avoid build error)
// let greeting: string = "Hello";
// greeting = 42; // Error: Type 'number' is not assignable to type 'string'

// Let's see what TypeScript tells us:
console.log("\n--- Key Takeaway ---");
console.log("TypeScript enforces static typing. A variable declared as `string`");
console.log("cannot be assigned a `number`. This catches bugs at compile-time!");

// Bonus: More type-safe examples
let yourName: string = "World";
let greetingMessage: string = `Hello, ${yourName}! Welcome to TypeScript.`;
console.log(greetingMessage);

export {};
