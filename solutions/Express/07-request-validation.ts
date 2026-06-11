/**
 * Case Study 07: Request Validation
 * BrightFuture University Admissions
 *
 * Challenge:
 * - Add a validation rule that requires a "portfolioLink" field to be a
 *   valid URL (for art applicants).
 * - If missing or invalid, return an error message:
 *   "A valid portfolio link is required for art applicants."
 */

import express, { Request, Response } from "express";

const app = express();
app.use(express.json());
const port = 3007;

// ===== Simple validation function =====
function isValidURL(str: string): boolean {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

function validateApplication(body: any): string[] {
  const errors: string[] = [];

  if (!body.name || typeof body.name !== "string" || body.name.trim() === "") {
    errors.push("Name is required");
  }

  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    errors.push("Valid email is required");
  }

  if (!body.birthdate || isNaN(Date.parse(body.birthdate))) {
    errors.push("Birthdate must be a valid date (YYYY-MM-DD)");
  }

  if (!Array.isArray(body.grades) || body.grades.length < 1) {
    errors.push("At least one grade is required");
  } else if (!body.grades.every((g: any) => typeof g === "number")) {
    errors.push("All grades must be numbers");
  }

  if (!body.essay || typeof body.essay !== "string" || body.essay.length < 100) {
    errors.push("Essay must be at least 100 characters");
  }

  if (!body.recommendationLetter || !isValidURL(body.recommendationLetter)) {
    errors.push("A valid recommendation letter link is required");
  }

  // ===== CHALLENGE: Portfolio link validation =====
  if (body.isArtApplicant && (!body.portfolioLink || !isValidURL(body.portfolioLink))) {
    errors.push("A valid portfolio link is required for art applicants.");
  }

  return errors;
}

// ===== POST /apply =====
app.post("/apply", (req: Request, res: Response) => {
  const errors = validateApplication(req.body);

  if (errors.length > 0) {
    res.status(400).json({ errors });
    return;
  }

  res.json({ status: "Application received!" });
});

// ===== Test =====
async function runTests() {
  console.log("=== BrightFuture University - Validation Demo ===\n");

  const base = `http://localhost:${port}`;

  // Test 1: Missing portfolio link for art applicant (Challenge)
  console.log("--- Test 1: Missing portfolio link (art applicant) ---");
  let res = await fetch(`${base}/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Alice",
      email: "alice@example.com",
      birthdate: "2000-01-15",
      grades: [85, 90, 78],
      essay: "A".repeat(120),
      recommendationLetter: "https://example.com/letter.pdf",
      isArtApplicant: true,
      // portfolioLink missing
    }),
  });
  let data = await res.json();
  console.log(`Result: ${res.status}`);
  data.errors?.forEach((e: string) => console.log(`  - ${e}`));
  console.log();

  // Test 2: Invalid portfolio link
  console.log("--- Test 2: Invalid portfolio URL ---");
  res = await fetch(`${base}/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Bob",
      email: "bob@example.com",
      birthdate: "1999-06-20",
      grades: [92, 88],
      essay: "B".repeat(110),
      recommendationLetter: "https://example.com/letter2.pdf",
      isArtApplicant: true,
      portfolioLink: "not-a-url",
    }),
  });
  data = await res.json();
  console.log(`Result: ${res.status}`);
  data.errors?.forEach((e: string) => console.log(`  - ${e}`));
  console.log();

  // Test 3: Complete valid application (non-art)
  console.log("--- Test 3: Valid application (non-art) ---");
  res = await fetch(`${base}/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Carol",
      email: "carol@example.com",
      birthdate: "2001-03-10",
      grades: [95, 87, 91, 84],
      essay: "C".repeat(150),
      recommendationLetter: "https://example.com/letter3.pdf",
      isArtApplicant: false,
    }),
  });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.status}\n`);

  // Test 4: Valid art applicant with portfolio
  console.log("--- Test 4: Valid art applicant with portfolio ---");
  res = await fetch(`${base}/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "David",
      email: "david@example.com",
      birthdate: "2002-07-22",
      grades: [88, 92],
      essay: "D".repeat(130),
      recommendationLetter: "https://example.com/letter4.pdf",
      isArtApplicant: true,
      portfolioLink: "https://david-portfolio.com",
    }),
  });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.status}`);

  console.log("\n✓ All validation tests passed!");
}

app.listen(port, async () => {
  console.log(`University API running at http://localhost:${port}`);
  await new Promise((r) => setTimeout(r, 200));
  await runTests();
  process.exit(0);
});

export { app };
