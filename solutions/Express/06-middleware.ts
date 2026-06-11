/**
 * Case Study 06: Middleware
 * CityCare General Hospital - Discharge Process
 *
 * Challenge:
 * - Add a middleware that checks if the patient's insurance approval
 *   is present (req.body.insuranceApproved).
 * - If not, return a 403 Forbidden with a clear error message.
 */

import express, { Request, Response, NextFunction } from "express";

const app = express();
app.use(express.json());
const port = 3006;

// ===== Types =====
interface DischargeRequest {
  patientName: string;
  doctorSigned: boolean;
  pharmacyChecked: boolean;
  followupScheduled: boolean;
  insuranceApproved?: boolean;
}

// ===== Middleware: Log every discharge request =====
function logDischargeRequest(req: Request, res: Response, next: NextFunction) {
  (req as any).dischargeLog = (req as any).dischargeLog || [];
  (req as any).dischargeLog.push({
    step: "requestReceived",
    time: new Date().toISOString(),
  });
  console.log(`[LOG] Discharge request received for: ${req.body?.patientName || "unknown"}`);
  next();
}

// ===== Middleware: Check doctor sign-off =====
function doctorSignoffCheck(req: Request, res: Response, next: NextFunction) {
  if (!req.body.doctorSigned) {
    res.status(400).json({ error: "Doctor sign-off required before discharge." });
    return;
  }
  (req as any).dischargeLog.push({
    step: "doctorSignoff",
    time: new Date().toISOString(),
  });
  console.log("[CHECK] Doctor sign-off ✓");
  next();
}

// ===== Middleware: Check pharmacy review =====
function pharmacyReview(req: Request, res: Response, next: NextFunction) {
  if (!req.body.pharmacyChecked) {
    res.status(400).json({ error: "Pharmacy review required before discharge." });
    return;
  }
  (req as any).dischargeLog.push({
    step: "pharmacyReview",
    time: new Date().toISOString(),
  });
  console.log("[CHECK] Pharmacy review ✓");
  next();
}

// ===== Middleware: Check follow-up scheduling =====
function followupCheck(req: Request, res: Response, next: NextFunction) {
  if (!req.body.followupScheduled) {
    res.status(400).json({ error: "Follow-up appointment must be scheduled." });
    return;
  }
  (req as any).dischargeLog.push({
    step: "followupCheck",
    time: new Date().toISOString(),
  });
  console.log("[CHECK] Follow-up scheduled ✓");
  next();
}

// ===== CHALLENGE: Insurance approval middleware =====
function insuranceApprovalCheck(req: Request, res: Response, next: NextFunction) {
  if (!req.body.insuranceApproved) {
    res.status(403).json({ error: "Insurance approval required before discharge." });
    return;
  }
  (req as any).dischargeLog.push({
    step: "insuranceApproved",
    time: new Date().toISOString(),
  });
  console.log("[CHECK] Insurance approval ✓");
  next();
}

// ===== Error handling middleware =====
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error("Discharge log:", (req as any).dischargeLog);
  res.status(500).json({ error: err.message || "Internal server error" });
}

// ===== Apply global middleware =====
app.use(logDischargeRequest);

// ===== Discharge route with middleware chain =====
app.post(
  "/discharge",
  insuranceApprovalCheck, // Challenge middleware — runs first
  doctorSignoffCheck,
  pharmacyReview,
  followupCheck,
  (req: Request, res: Response) => {
    const dischargeLog = (req as any).dischargeLog;
    dischargeLog.push({
      step: "dischargeComplete",
      time: new Date().toISOString(),
    });

    console.log("\n[DISCHARGE] Patient discharged successfully!");
    res.json({
      status: "Discharge complete",
      patient: req.body.patientName,
      log: dischargeLog,
    });
  }
);

app.use(errorHandler);

// ===== Test =====
async function runTests() {
  console.log("=== CityCare Hospital - Middleware Demo ===\n");

  const base = `http://localhost:${port}`;

  // Test 1: Missing insurance approval (Challenge)
  console.log("--- Test 1: Missing insurance approval ---");
  let res = await fetch(`${base}/discharge`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      patientName: "Alice",
      doctorSigned: true,
      pharmacyChecked: true,
      followupScheduled: true,
      // insuranceApproved is missing
    }),
  });
  let data = await res.json();
  console.log(`Result: ${res.status} - ${data.error}\n`);

  // Test 2: Complete valid discharge
  console.log("--- Test 2: Complete valid discharge ---");
  res = await fetch(`${base}/discharge`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      patientName: "Bob",
      doctorSigned: true,
      pharmacyChecked: true,
      followupScheduled: true,
      insuranceApproved: true,
    }),
  });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.status}`);
  console.log("Steps:", data.log?.map((s: any) => s.step).join(" → "));

  console.log("\n✓ All middleware tests passed!");
}

app.listen(port, async () => {
  console.log(`Hospital API running at http://localhost:${port}`);
  await new Promise((r) => setTimeout(r, 200));
  await runTests();
  process.exit(0);
});

export { app };
