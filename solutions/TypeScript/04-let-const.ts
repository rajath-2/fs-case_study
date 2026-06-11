/**
 * Case Study 04: let & const in TypeScript
 *
 * Challenge:
 * 1. Declare a variable `score` with `let` and assign it a number.
 * 2. Inside a block (e.g., an `if` statement), declare another `score` variable
 *    with a different value and print it.
 * 3. Declare a constant `COUNTRY` and assign it your favorite country.
 * 4. Try to change the value of `COUNTRY` and observe what happens.
 * 5. Try to re-declare `score` in the same block and see the result.
 */

// ===== Challenge 1: Declare score with let =====
let score: number = 85;
console.log(`Initial score: ${score}`);

// ===== Challenge 2: Block-scoped score =====
let condition: boolean = true;
if (condition) {
  let score: number = 95; // This is a different `score` (block-scoped)
  console.log(`Score inside block: ${score}`);
}
console.log(`Score outside block: ${score}`); // Original value preserved

// ===== Challenge 3: Declare a constant =====
const COUNTRY: string = "India";
console.log(`My country: ${COUNTRY}`);

// ===== Challenge 4: Try to reassign constant =====
// COUNTRY = "USA"; // Error: Cannot assign to 'COUNTRY' because it is a constant
console.log("(Reassigning a const would cause a compile-time error)");

// ===== Challenge 5: Re-declaration error =====
// let score: number = 100; // Error: Cannot redeclare block-scoped variable 'score'
console.log("(Redeclaring a let variable in the same scope causes an error)");

// ===== Bonus: const with objects (reference immutable, content mutable) =====
const COLORS: string[] = ["red", "green", "blue"];
COLORS.push("yellow"); // Allowed: the reference hasn't changed
console.log(`Colors array: ${COLORS}`);
// COLORS = ["black"]; // Error: Cannot assign to 'COLORS' because it is a constant

console.log("\n--- Key Takeaways ---");
console.log("let → block-scoped, can be reassigned");
console.log("const → block-scoped, cannot be reassigned (but objects can be mutated)");
console.log("Prefer const by default, use let only when you need to reassign.");

export {};
