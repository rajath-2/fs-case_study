/**
 * Case Study 02: Basic Syntax in TypeScript
 *
 * Challenge:
 * 1. Create a variable for your favorite fruit and print it.
 * 2. Write a function that takes a number and prints double its value.
 * 3. Add a single-line and a multi-line comment to your code.
 * 4. Define a class called `Person` with a method `sayHello` that prints a greeting.
 */

// ===== Challenge 1: Variable for favorite fruit =====
let favoriteFruit: string = "Mango";
console.log(`My favorite fruit is: ${favoriteFruit}`);

// ===== Challenge 2: Function that doubles a number =====
function printDouble(num: number): void {
  console.log(`Double of ${num} is: ${num * 2}`);
}
printDouble(7);

// ===== Challenge 3: Single-line and multi-line comments =====
// This is a single-line comment explaining the next line
console.log("Comments help explain code!");

/*
  This is a multi-line comment.
  It can span multiple lines.
  Useful for documenting functions or sections.
*/

// ===== Challenge 4: Person class with sayHello method =====
class Person {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  sayHello(): void {
    console.log(`Hello! My name is ${this.name}.`);
  }
}

const person = new Person("Alice");
person.sayHello();

// ===== Bonus: Compiler flags example =====
console.log("\n--- Compilation Note ---");
console.log("Compile with: tsc --noImplicitAny --target ES2020 02-basic-syntax-in-typescript.ts");
console.log("Compiler flags like --noImplicitAny help enforce stricter type checking.");

export {};
