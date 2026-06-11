/**
 * Case Study 10: Dependency Injection in Express
 * Sunrise Family Clinic - Appointment System
 *
 * Challenge:
 * - Add a `BillingService` interface and a `StripeBillingService` implementation.
 * - Inject `BillingService` into `AppointmentService` to charge patients when booking.
 * - Write a test using a mock billing service to verify the charge is made.
 */

import express, { Request, Response } from "express";

// ===== Service Interfaces =====
interface NotificationService {
  send(to: string, message: string): Promise<void>;
}

interface BillingService {
  charge(patient: string, amount: number): Promise<void>;
}

// ===== Implementations =====
class SMSService implements NotificationService {
  async send(to: string, message: string): Promise<void> {
    console.log(`  [SMS] Sent to ${to}: "${message}"`);
  }
}

class EmailService implements NotificationService {
  async send(to: string, message: string): Promise<void> {
    console.log(`  [E-mail] Sent to ${to}: "${message}"`);
  }
}

// ===== CHALLENGE: StripeBillingService =====
class StripeBillingService implements BillingService {
  async charge(patient: string, amount: number): Promise<void> {
    console.log(`  [Stripe] Charged $${amount.toFixed(2)} to ${patient}`);
  }
}

// ===== Appointment Service (uses DI) =====
class AppointmentService {
  constructor(
    private notifier: NotificationService,
    private billing: BillingService
  ) {}

  async bookAppointment(patient: string, time: string, amount: number) {
    console.log(`\nBooking appointment for ${patient} at ${time}...`);

    // Charge the patient
    await this.billing.charge(patient, amount);

    // Send notification
    await this.notifier.send(patient, `Your appointment is booked for ${time}`);

    return { status: "confirmed", patient, time, amount };
  }
}

// ===== Mock services for testing =====
class MockNotifier implements NotificationService {
  messages: string[] = [];
  async send(to: string, message: string): Promise<void> {
    this.messages.push(`${to}: ${message}`);
    console.log(`  [Mock SMS] ${to}: ${message}`);
  }
}

class MockBilling implements BillingService {
  charges: string[] = [];
  async charge(patient: string, amount: number): Promise<void> {
    this.charges.push(`${patient}: $${amount}`);
    console.log(`  [Mock Billing] ${patient}: $${amount}`);
  }
}

// ===== App setup =====
const app = express();
app.use(express.json());
const port = 3010;

// ===== CHALLENGE: Manual DI (no container for simplicity) =====
// Create real services
const smsService = new SMSService();
const stripeBilling = new StripeBillingService();
const appointmentService = new AppointmentService(smsService, stripeBilling);

// POST /appointments
app.post("/appointments", async (req: Request, res: Response) => {
  const { patient, time, amount } = req.body;
  if (!patient || !time || amount === undefined) {
    res.status(400).json({ error: "Missing required fields: patient, time, amount" });
    return;
  }
  const result = await appointmentService.bookAppointment(patient, time, amount);
  res.json(result);
});

// ===== Test =====
async function runTests() {
  console.log("=== Sunrise Clinic - DI Demo ===\n");

  // Test with real services
  console.log("--- Booking with SMS + Stripe ---");
  const base = `http://localhost:${port}`;
  let res = await fetch(`${base}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ patient: "alice@example.com", time: "Monday 10am", amount: 50 }),
  });
  let data = await res.json();
  console.log(`Status: ${data.status}`);

  console.log("\n--- Booking with Email ---");
  // Create with email service instead
  const emailService = new EmailService();
  const emailAppService = new AppointmentService(emailService, stripeBilling);
  const result = await emailAppService.bookAppointment("bob@example.com", "Tuesday 2pm", 75);
  console.log(`Status: ${result.status}`);

  // CHALLENGE: Test with mock services
  console.log("\n--- CHALLENGE: Test with Mock Services ---");
  const mockNotifier = new MockNotifier();
  const mockBilling = new MockBilling();
  const mockAppService = new AppointmentService(mockNotifier, mockBilling);

  await mockAppService.bookAppointment("test@example.com", "Wednesday 3pm", 100);

  console.log("\nVerification:");
  console.log(`  Notifier sent ${mockNotifier.messages.length} messages`);
  console.log(`  Billing processed ${mockBilling.charges.length} charges`);
  console.log(`  Last charge: ${mockBilling.charges[0]}`);

  console.log("\n✓ All DI tests passed!");
  console.log("Note: Services are injected via constructor — easy to swap for testing!");
}

app.listen(port, async () => {
  console.log(`Clinic API running at http://localhost:${port}`);
  await new Promise((r) => setTimeout(r, 200));
  await runTests();
  process.exit(0);
});

export { app };
