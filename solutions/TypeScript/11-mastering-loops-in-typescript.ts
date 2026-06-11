/**
 * Case Study 11: Mastering Loops in TypeScript
 *
 * Challenge:
 * 1. Add a counter for each transaction type using a `for` loop and an object.
 * 2. Use a `while(true)` infinite loop with a `break` condition.
 * 3. Modify the `do…while` loop to handle a dynamic queue.
 * 4. Use `for…in` to reset all inventory counts to zero.
 * 5. Display visitor names in reverse order using a `for` or `for…of` loop.
 */

// Transaction types from the tutorial
type TransactionType = "checkout" | "return" | "cancelled" | "priority";
type Transaction = { id: number; type: TransactionType };

const transactions: Transaction[] = [
  { id: 1, type: "checkout" },
  { id: 2, type: "cancelled" },
  { id: 3, type: "return" },
  { id: 4, type: "priority" },
  { id: 5, type: "checkout" },
  { id: 6, type: "return" },
  { id: 7, type: "cancelled" },
  { id: 8, type: "priority" },
];

const inventory: Record<string, number> = {
  "The Hobbit": 3,
  "1984": 5,
  "TypeScript Guide": 2,
  "Clean Code": 4,
};

const visitors: string[] = ["Alice", "Bob", "Carol", "Dave", "Eve"];

// ===== Challenge 1: Counter for each transaction type using for loop =====
console.log("=== Challenge 1: Transaction Counters ===");
const counters: Record<TransactionType, number> = {
  checkout: 0,
  return: 0,
  cancelled: 0,
  priority: 0,
};

for (let i = 0; i < transactions.length; i++) {
  counters[transactions[i].type]++;
}
console.log("Transaction Counts:", counters);

// ===== Challenge 2: while(true) with break =====
console.log("\n=== Challenge 2: while(true) with break ===");
const queue: Transaction[] = [...transactions];
let processed = 0;
while (true) {
  const tx = queue.shift();
  if (!tx) break; // exit when queue is empty
  if (tx.type === "priority") {
    console.log(`Priority transaction #${tx.id} encountered, breaking out.`);
    break;
  }
  console.log(`Processing transaction #${tx.id}: ${tx.type}`);
  processed++;
}
console.log(`Processed before break/empty: ${processed}`);

// ===== Challenge 3: Dynamic queue with do…while =====
console.log("\n=== Challenge 3: Dynamic Queue with do…while ===");
const dynamicQueue: Transaction[] = [
  { id: 10, type: "return" },
  { id: 11, type: "return" },
];
let idx = 0;
do {
  const tx = dynamicQueue[idx];
  if (tx) {
    console.log(`Handling return #${tx.id}`);
  }
  idx++;
} while (idx < dynamicQueue.length);

// Add more returns dynamically
dynamicQueue.push({ id: 12, type: "return" });
console.log(`Queue now has ${dynamicQueue.length} items.`);

// ===== Challenge 4: Reset inventory using for…in =====
console.log("\n=== Challenge 4: Reset Inventory ===");
console.log("Before reset:", { ...inventory });
for (const title in inventory) {
  inventory[title] = 0;
}
console.log("After reset: ", { ...inventory });

// Restore inventory
inventory["The Hobbit"] = 3;
inventory["1984"] = 5;
inventory["TypeScript Guide"] = 2;
inventory["Clean Code"] = 4;

// ===== Challenge 5: Display visitors in reverse order =====
console.log("\n=== Challenge 5: Visitors in Reverse Order ===");
for (let i = visitors.length - 1; i >= 0; i--) {
  console.log(`Visitor: ${visitors[i]}`);
}

// Also using for...of with reverse
console.log("\n--- Using for...of with reversed array ---");
for (const visitor of [...visitors].reverse()) {
  console.log(`Welcome, ${visitor}!`);
}

export {};
