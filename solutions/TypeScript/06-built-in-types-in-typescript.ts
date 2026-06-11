/**
 * Case Study 06: Built-in Types in TypeScript
 *
 * Challenge:
 * 1. Create a function `processTransaction` that takes an amount (number),
 *    a description (string), and a flag `isCredit` (boolean).
 * 2. If the amount is negative, the function should throw an error (never).
 * 3. If the description is missing, use `undefined` and handle it in the function.
 * 4. Print a summary of the transaction.
 */

// ===== Challenge 1: processTransaction function =====
function processTransaction(
  amount: number,
  description: string | undefined,
  isCredit: boolean
): never | void {
  // ===== Challenge 2: Throw error for negative amount =====
  if (amount < 0) {
    throw new Error("Transaction amount cannot be negative!");
  }

  // ===== Challenge 3: Handle missing description =====
  const desc: string =
    description !== undefined ? description : "No description provided";

  // ===== Challenge 4: Print transaction summary =====
  const type: string = isCredit ? "CREDIT" : "DEBIT";
  console.log("=== Transaction Summary ===");
  console.log(`Type: ${type}`);
  console.log(`Amount: $${amount.toFixed(2)}`);
  console.log(`Description: ${desc}`);
  console.log("===========================\n");
}

// Test with valid data
processTransaction(150.75, "Payment for services", true);
processTransaction(50.0, undefined, false); // Missing description

// Test with error (commented to prevent runtime crash)
// processTransaction(-10, "Invalid", true); // Would throw: Transaction amount cannot be negative!

// ===== Bonus: Demonstrate all built-in types =====
let accountBalance: number = 1000.5;
let accountName: string = "Savings";
let isActive: boolean = true;
let transactionId: symbol = Symbol("txn001");
let account: object = { id: 1, name: "Main Account" };
let missingValue: null = null;
let notSet: undefined = undefined;

function logStatement(): void {
  console.log("Statement printed successfully.");
}

function criticalError(): never {
  throw new Error("Critical system failure!");
}

// Using the types
console.log(`Account: ${accountName}, Balance: $${accountBalance}`);
logStatement();

export {};
