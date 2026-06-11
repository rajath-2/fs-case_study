/**
 * Case Study 03: HTTP Methods & Status Codes
 * Neighborhood Food Store Network
 *
 * Challenge:
 * - Add a PATCH endpoint `/products/:id/inStock` to update only the
 *   inStock status of a product.
 * - Return 400 if the new status is missing or not a boolean.
 */

import express, { Request, Response, Router } from "express";

// ===== Product interface and sample data =====
interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

let products: Product[] = [
  { id: "1", name: "Bananas", price: 1.5, inStock: true },
  { id: "2", name: "Apples", price: 2.0, inStock: false },
  { id: "3", name: "Milk", price: 3.5, inStock: true },
];

// ===== Router =====
const router = Router();

// GET all products
router.get("/", (req: Request, res: Response) => {
  res.status(200).json(products);
});

// GET product by ID
router.get("/:id", (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id as string);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.status(200).json(product);
});

// POST new product
router.post("/", (req: Request, res: Response) => {
  const { name, price, inStock } = req.body;
  if (!name || price === undefined || inStock === undefined) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }
  const newProduct: Product = {
    id: (products.length + 1).toString(),
    name,
    price,
    inStock,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update product
router.put("/:id", (req: Request, res: Response) => {
  const idx = products.findIndex((p) => p.id === req.params.id as string);
  if (idx === -1) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  const { name, price, inStock } = req.body;
  if (!name || price === undefined || inStock === undefined) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }
  products[idx] = { id: req.params.id as string, name, price, inStock };
  res.status(200).json(products[idx]);
});

// PATCH update product price
router.patch("/:id/price", (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id as string);
  const { price } = req.body;
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  if (typeof price !== "number" || price < 0) {
    res.status(400).json({ error: "Invalid price" });
    return;
  }
  product.price = price;
  res.status(200).json(product);
});

// ===== CHALLENGE: PATCH /products/:id/inStock =====
router.patch("/:id/inStock", (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id as string);
  const { inStock } = req.body;

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  if (typeof inStock !== "boolean") {
    res.status(400).json({ error: "inStock must be a boolean value" });
    return;
  }
  product.inStock = inStock;
  res.status(200).json(product);
});

// DELETE product
router.delete("/:id", (req: Request, res: Response) => {
  const idx = products.findIndex((p) => p.id === req.params.id as string);
  if (idx === -1) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  products.splice(idx, 1);
  res.sendStatus(204);
});

// ===== App setup =====
const app = express();
app.use(express.json());
app.use("/products", router);

const port = 3003;

// Test endpoints by hitting them programmatically
async function testEndpoints() {
  console.log("=== Testing HTTP Methods & Status Codes ===\n");

  const base = `http://localhost:${port}/products`;

  // Test GET all
  let res = await fetch(base);
  let data = await res.json();
  console.log(`GET /products → ${res.status}`);
  console.log(`  Products: ${data.length} items\n`);

  // Test GET by ID
  res = await fetch(`${base}/1`);
  data = await res.json();
  console.log(`GET /products/1 → ${res.status}`);
  console.log(`  Product: ${data.name}\n`);

  // Test POST
  res = await fetch(base, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Cheese", price: 5.99, inStock: true }),
  });
  data = await res.json();
  console.log(`POST /products → ${res.status}`);
  console.log(`  Created: ${data.name} (ID: ${data.id})\n`);

  // Test PATCH inStock (CHALLENGE)
  res = await fetch(`${base}/1/inStock`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ inStock: false }),
  });
  data = await res.json();
  console.log(`PATCH /products/1/inStock → ${res.status}`);
  console.log(`  Updated: ${data.name}, inStock: ${data.inStock}\n`);

  // Test PATCH inStock with invalid data
  res = await fetch(`${base}/2/inStock`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ inStock: "yes" }),
  });
  data = await res.json();
  console.log(`PATCH /products/2/inStock (invalid) → ${res.status}`);
  console.log(`  Error: ${data.error}\n`);

  // Test DELETE
  res = await fetch(`${base}/3`, { method: "DELETE" });
  console.log(`DELETE /products/3 → ${res.status}`);
  console.log(`  Product deleted (no content)\n`);

  // Verify final state
  res = await fetch(base);
  data = await res.json();
  console.log(`Final products count: ${data.length}`);
  console.log("✓ All HTTP methods and status codes working correctly!");
}

app.listen(port, async () => {
  console.log(`Food Store API running at http://localhost:${port}`);
  // Small delay to ensure server is ready
  await new Promise((r) => setTimeout(r, 200));
  await testEndpoints();
  process.exit(0);
});

export { app };
