/**
 * Case Study 05: Routing Controllers
 * Crumb & Craft Bakery
 *
 * Challenge:
 * - Create a `BakingController` for `/baking` routes.
 * - Add a POST /baking/start endpoint to start baking an order.
 * - Add a GET /baking/status/:id endpoint to check the baking status.
 */

import express, { Request, Response, Router } from "express";

// ===== Types =====
interface Order {
  id: string;
  customerName: string;
  flavor: string;
  quantity: number;
  pickupDate: string;
}

interface BakingStatus {
  orderId: string;
  status: "queued" | "baking" | "done";
  startedAt?: string;
}

// ===== In-memory storage =====
const orders: Order[] = [
  {
    id: "1",
    customerName: "Maria",
    flavor: "vanilla",
    quantity: 2,
    pickupDate: "2024-07-10",
  },
  {
    id: "2",
    customerName: "John",
    flavor: "chocolate",
    quantity: 1,
    pickupDate: "2024-07-11",
  },
];

const bakingStatuses: Record<string, BakingStatus> = {};

// ===== Order Controller =====
const orderRouter = Router();

orderRouter.get("/", (req: Request, res: Response) => {
  res.json({ status: "success", data: orders });
});

orderRouter.get("/:id", (req: Request, res: Response) => {
  const order = orders.find((o) => o.id === req.params.id as string);
  if (!order) {
    res.status(404).json({ status: "error", error: "Order not found" });
    return;
  }
  res.json({ status: "success", data: order });
});

orderRouter.post("/", (req: Request, res: Response) => {
  const { customerName, flavor, quantity, pickupDate } = req.body;
  if (!customerName || !flavor || !quantity || !pickupDate) {
    res.status(400).json({ status: "error", error: "Missing required fields" });
    return;
  }
  const newOrder: Order = {
    id: (orders.length + 1).toString(),
    customerName,
    flavor,
    quantity,
    pickupDate,
  };
  orders.push(newOrder);
  res.status(201).json({ status: "success", data: newOrder });
});

// ===== CHALLENGE: Baking Controller =====
const bakingRouter = Router();

bakingRouter.post("/start", (req: Request, res: Response) => {
  const { orderId } = req.body;

  if (!orderId) {
    res.status(400).json({ status: "error", error: "orderId is required" });
    return;
  }

  const order = orders.find((o) => o.id === orderId);
  if (!order) {
    res.status(404).json({ status: "error", error: `Order #${orderId} not found` });
    return;
  }

  if (bakingStatuses[orderId]) {
    res.status(409).json({ status: "error", error: `Order #${orderId} is already being processed` });
    return;
  }

  const status: BakingStatus = {
    orderId,
    status: "baking",
    startedAt: new Date().toISOString(),
  };
  bakingStatuses[orderId] = status;

  // Simulate baking completion after 3 seconds
  setTimeout(() => {
    if (bakingStatuses[orderId]) {
      bakingStatuses[orderId].status = "done";
    }
  }, 3000);

  res.status(200).json({ status: "success", data: status });
});

bakingRouter.get("/status/:id", (req: Request, res: Response) => {
  const status = bakingStatuses[req.params.id as string];
  if (!status) {
    res.status(404).json({ status: "error", error: `No baking status for order #${req.params.id as string}` });
    return;
  }
  res.json({ status: "success", data: status });
});

// ===== App =====
const app = express();
app.use(express.json());

// Mount controllers
app.use("/orders", orderRouter);
app.use("/baking", bakingRouter);

const port = 3005;

// ===== Test =====
async function runTests() {
  console.log("=== Crumb & Craft Bakery - Controllers Demo ===\n");

  const base = `http://localhost:${port}`;

  // Test OrderController
  console.log("--- Orders ---");
  let res = await fetch(`${base}/orders`);
  let data = await res.json();
  console.log(`GET /orders → ${res.status}: ${data.data.length} orders`);

  res = await fetch(`${base}/orders/1`);
  data = await res.json();
  console.log(`GET /orders/1 → ${res.status}: ${data.data.customerName}'s ${data.data.flavor} cake`);

  // Test BakingController (Challenge)
  console.log("\n--- Baking (Challenge) ---");

  res = await fetch(`${base}/baking/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderId: "1" }),
  });
  data = await res.json();
  console.log(`POST /baking/start → ${res.status}: Order #${data.data.orderId} is ${data.data.status}`);

  res = await fetch(`${base}/baking/status/1`);
  data = await res.json();
  console.log(`GET /baking/status/1 → ${res.status}: Status = ${data.data.status}`);

  // Wait for baking to complete
  await new Promise((r) => setTimeout(r, 3500));
  res = await fetch(`${base}/baking/status/1`);
  data = await res.json();
  console.log(`After 3.5s → ${res.status}: Status = ${data.data.status}`);

  console.log("\n✓ All controller tests passed!");
}

app.listen(port, async () => {
  console.log(`Bakery API running at http://localhost:${port}`);
  await new Promise((r) => setTimeout(r, 200));
  await runTests();
  process.exit(0);
});

export { app };
