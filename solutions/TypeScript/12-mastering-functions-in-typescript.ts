/**
 * Case Study 12: Mastering Functions in TypeScript
 *
 * Challenge:
 * 1. Call `displayMember` for two members: one with email, one without.
 * 2. Use `calculateFines` to sum fines: 5, 10, 2.5.
 * 3. Compute a membership fee for $100 with default discount, then with 20%.
 * 4. Greet visitors "Alice" and "Bob" using both `vipGreet` and `consoleGreet`.
 * 5. Compute `factorial(5)`.
 * 6. Generate a text report and a JSON report for an array of sample objects.
 */

// ===== Helper types =====
type VisitorFormatter = (name: string) => void;

// ===== 1. Display Member =====
function displayMember(id: number, name: string, email?: string): void {
  console.log(`ID: ${id}, Name: ${name}`);
  if (email) console.log(`Email: ${email}`);
}

// ===== 2. Calculate Fines =====
function calculateFines(...fines: number[]): number {
  let total = 0;
  for (const fine of fines) total += fine;
  return total;
}

// ===== 3. Membership Fee =====
function membershipFee(price: number, discountRate: number = 0.1): number {
  return price - price * discountRate;
}

// ===== 4. Greet Visitors =====
function greetVisitor(visitor: string, formatter: VisitorFormatter): void {
  formatter(visitor);
}
const vipGreet = (name: string) => console.log(`Welcome VIP ${name}!`);
const consoleGreet: VisitorFormatter = (n) => console.log(`Hello, ${n}!`);

// ===== 5. Recursion: Factorial =====
function factorial(n: number): number {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// ===== 6. Function Overloads for Report Generation =====
function generateReport(data: object[]): string;
function generateReport(data: object[], format: "json"): string;
function generateReport(data: any[], format?: string): string {
  if (format === "json") {
    return JSON.stringify(data, null, 2);
  }
  return data.map((item) => item.toString()).join("\n");
}

// ===== Execute All Challenges =====
console.log("=== Challenge 1: Display Members ===\n");
displayMember(101, "Alice Johnson", "alice@example.com");
displayMember(102, "Bob Smith");

console.log("\n=== Challenge 2: Calculate Fines ===\n");
const totalFines = calculateFines(5, 10, 2.5);
console.log(`Total fines: $${totalFines}`);

console.log("\n=== Challenge 3: Membership Fee ===\n");
console.log(`$100 with default discount (10%): $${membershipFee(100).toFixed(2)}`);
console.log(`$100 with 20% discount: $${membershipFee(100, 0.2).toFixed(2)}`);

console.log("\n=== Challenge 4: Greet Visitors ===\n");
greetVisitor("Alice", vipGreet);
greetVisitor("Bob", consoleGreet);

console.log("\n=== Challenge 5: Factorial ===\n");
console.log(`factorial(5) = ${factorial(5)}`);

console.log("\n=== Challenge 6: Reports ===\n");
const sampleData = [{ title: "1984" }, { title: "Brave New World" }, { title: "Fahrenheit 451" }];

console.log("--- Text Report ---");
console.log(generateReport(sampleData));

console.log("\n--- JSON Report ---");
console.log(generateReport(sampleData, "json"));

export {};
