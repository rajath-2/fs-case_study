/**
 * Case Study 09: Type Aliases in TypeScript
 *
 * Challenge:
 * 1. Define a `CustomerID` alias for `string`.
 * 2. Create a `Customer` object alias with `id: CustomerID`, `name: string`,
 *    and optional `email?: string`.
 * 3. Implement a `processOrder` function type alias that accepts `orderId: number`
 *    and a callback `(status: OrderStatus) => void`.
 * 4. Use the `Container<T>` generic to wrap a `Customer` object.
 */

// ===== Challenge 1: CustomerID alias =====
type CustomerID = string;

// OrderStatus from the tutorial's example
type OrderStatus = "pending" | "shipped" | "returned";

// ===== Challenge 2: Customer object alias =====
type Customer = {
  id: CustomerID;
  name: string;
  email?: string;
};

// ===== Challenge 3: processOrder function type alias =====
type ProcessOrder = (orderId: number, callback: (status: OrderStatus) => void) => void;

// Implementation of processOrder
const processOrder: ProcessOrder = (orderId, callback) => {
  console.log(`Processing order #${orderId}...`);
  // Simulate processing
  const status: OrderStatus = "shipped";
  callback(status);
};

// ===== Challenge 4: Generic Container<T> =====
type Container<T> = {
  value: T;
  timestamp: Date;
};

// Test all the aliases
console.log("=== Type Aliases Demo ===\n");

// Using CustomerID and Customer
const customer1: Customer = {
  id: "CUST-001",
  name: "Alice Johnson",
  email: "alice@example.com",
};

const customer2: Customer = {
  id: "CUST-002",
  name: "Bob Smith",
  // email is optional
};

// Using Container<T> with Customer
const customerContainer: Container<Customer> = {
  value: customer1,
  timestamp: new Date(),
};

console.log("Customer Container:", JSON.stringify(customerContainer, null, 2));

// Using ProcessOrder
processOrder(12345, (status) => {
  console.log(`Order #12345 status: ${status}`);
});

// More Container examples
const idContainer: Container<CustomerID> = {
  value: "CUST-003",
  timestamp: new Date(),
};

console.log("\nID Container:", JSON.stringify(idContainer, null, 2));

export {};
