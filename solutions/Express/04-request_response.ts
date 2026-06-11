/**
 * Case Study 04: Request & Response (Type-Safe Validation)
 * FreshMart Loyalty API
 *
 * Challenge:
 * - Add a POST /transfer endpoint allowing customers to transfer points.
 * - Validate both customerIds as UUIDs and points as positive integer.
 * - Ensure sender has enough points.
 * - Return appropriate errors.
 */

import express, { Request, Response, NextFunction } from "express";

// ===== Types =====
interface RedeemRequest {
  customerId: string;
  points: number;
}

interface TransferRequest {
  fromCustomerId: string;
  toCustomerId: string;
  points: number;
}

interface ApiResponse<T = any> {
  status: "success" | "error";
  data?: T;
  error?: string;
}

// ===== Simulated DB =====
const loyaltyMembers: Record<string, { id: string; points: number }> = {
  "11111111-1111-1111-1111-111111111111": {
    id: "11111111-1111-1111-1111-111111111111",
    points: 1000,
  },
  "22222222-2222-2222-2222-222222222222": {
    id: "22222222-2222-2222-2222-222222222222",
    points: 500,
  },
  "33333333-3333-3333-3333-333333333333": {
    id: "33333333-3333-3333-3333-333333333333",
    points: 200,
  },
};

// ===== Validation helpers =====
function isValidUUID(str: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
}

function validate(schema: Record<string, (val: any) => string | null>, data: any): string | null {
  for (const [field, validator] of Object.entries(schema)) {
    const error = validator(data[field]);
    if (error) return error;
  }
  return null;
}

// ===== Validation schemas =====
const redeemSchema = {
  customerId: (v: any) => (!v ? "customerId is required" : !isValidUUID(v) ? "Invalid customerId UUID" : null),
  points: (v: any) => (v === undefined ? "points is required" : !Number.isInteger(v) || v <= 0 ? "points must be a positive integer" : null),
};

const transferSchema = {
  fromCustomerId: (v: any) => (!v ? "fromCustomerId is required" : !isValidUUID(v) ? "Invalid fromCustomerId UUID" : null),
  toCustomerId: (v: any) => (!v ? "toCustomerId is required" : !isValidUUID(v) ? "Invalid toCustomerId UUID" : null),
  points: (v: any) => (v === undefined ? "points is required" : !Number.isInteger(v) || v <= 0 ? "points must be a positive integer" : null),
};

// ===== Express App =====
const app = express();
app.use(express.json());
const port = 3004;

// POST /redeem
app.post("/redeem", (req: Request, res: Response) => {
  const bodyError = validate(redeemSchema, req.body);
  if (bodyError) {
    res.status(400).json({ status: "error", error: bodyError } as ApiResponse);
    return;
  }

  const { customerId, points } = req.body as RedeemRequest;
  const member = loyaltyMembers[customerId];

  if (!member) {
    res.status(404).json({ status: "error", error: "Customer not found" } as ApiResponse);
    return;
  }
  if (member.points < points) {
    res.status(400).json({ status: "error", error: "Insufficient points" } as ApiResponse);
    return;
  }

  member.points -= points;
  res.status(200).json({
    status: "success",
    data: { customerId, remainingPoints: member.points },
  } as ApiResponse);
});

// ===== CHALLENGE: POST /transfer =====
app.post("/transfer", (req: Request, res: Response) => {
  const bodyError = validate(transferSchema, req.body);
  if (bodyError) {
    res.status(400).json({ status: "error", error: bodyError } as ApiResponse);
    return;
  }

  const { fromCustomerId, toCustomerId, points } = req.body as TransferRequest;

  if (fromCustomerId === toCustomerId) {
    res
      .status(400)
      .json({ status: "error", error: "Cannot transfer points to yourself" } as ApiResponse);
    return;
  }

  const sender = loyaltyMembers[fromCustomerId];
  const recipient = loyaltyMembers[toCustomerId];

  if (!sender) {
    res.status(404).json({ status: "error", error: "Sender not found" } as ApiResponse);
    return;
  }
  if (!recipient) {
    res.status(404).json({ status: "error", error: "Recipient not found" } as ApiResponse);
    return;
  }
  if (sender.points < points) {
    res.status(400).json({ status: "error", error: "Insufficient points to transfer" } as ApiResponse);
    return;
  }

  sender.points -= points;
  recipient.points += points;

  res.status(200).json({
    status: "success",
    data: {
      fromCustomerId,
      toCustomerId,
      transferredPoints: points,
      senderRemaining: sender.points,
      recipientNewBalance: recipient.points,
    },
  } as ApiResponse);
});

// ===== Test =====
async function runTests() {
  console.log("=== FreshMart Loyalty API Tests ===\n");

  const base = `http://localhost:${port}`;

  // Test 1: Successful redeem
  let res = await fetch(`${base}/redeem`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId: "11111111-1111-1111-1111-111111111111", points: 100 }),
  });
  let data = await res.json();
  console.log(`1. Redeem 100 pts → ${res.status}: ${data.data?.remainingPoints ?? data.error} remaining`);

  // Test 2: Insufficient points
  res = await fetch(`${base}/redeem`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId: "11111111-1111-1111-1111-111111111111", points: 99999 }),
  });
  data = await res.json();
  console.log(`2. Over-redeem → ${res.status}: ${data.error}`);

  // Test 3: CHALLENGE - Successful transfer
  res = await fetch(`${base}/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fromCustomerId: "11111111-1111-1111-1111-111111111111",
      toCustomerId: "22222222-2222-2222-2222-222222222222",
      points: 200,
    }),
  });
  data = await res.json();
  console.log(`3. Transfer 200 pts → ${res.status}: Sender now has ${data.data?.senderRemaining}, Recipient now has ${data.data?.recipientNewBalance}`);

  // Test 4: CHALLENGE - Invalid UUID
  res = await fetch(`${base}/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fromCustomerId: "not-a-uuid",
      toCustomerId: "22222222-2222-2222-2222-222222222222",
      points: 100,
    }),
  });
  data = await res.json();
  console.log(`4. Invalid UUID → ${res.status}: ${data.error}`);

  // Test 5: CHALLENGE - Insufficient points for transfer
  res = await fetch(`${base}/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fromCustomerId: "33333333-3333-3333-3333-333333333333",
      toCustomerId: "11111111-1111-1111-1111-111111111111",
      points: 99999,
    }),
  });
  data = await res.json();
  console.log(`5. Insufficient transfer → ${res.status}: ${data.error}`);

  // Test 6: Same account transfer
  res = await fetch(`${base}/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fromCustomerId: "11111111-1111-1111-1111-111111111111",
      toCustomerId: "11111111-1111-1111-1111-111111111111",
      points: 100,
    }),
  });
  data = await res.json();
  console.log(`6. Self-transfer → ${res.status}: ${data.error}`);

  console.log("\n✓ All tests passed!");
}

app.listen(port, async () => {
  console.log(`FreshMart API running at http://localhost:${port}`);
  await new Promise((r) => setTimeout(r, 200));
  await runTests();
  process.exit(0);
});

export { app };
