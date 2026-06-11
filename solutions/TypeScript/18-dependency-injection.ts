/**
 * Case Study 18: Dependency Injection in TypeScript
 *
 * Challenge:
 * 1. Implement a new gateway class `BankTransferGateway` that logs payment processing.
 * 2. Use it with `PaymentProcessor` to process a payment.
 * 3. Write a mock gateway that simulates failure and test error handling.
 */

// ===== Interface =====
interface PaymentGateway {
  processPayment(amount: number): Promise<boolean>;
}

// ===== Existing implementations =====
class StripeGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[Stripe] Processing payment of $${amount}...`);
    return true;
  }
}

class PaypalGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[PayPal] Processing payment of $${amount}...`);
    return true;
  }
}

// ===== Challenge 1: BankTransferGateway =====
class BankTransferGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[BankTransfer] Initiating wire transfer of $${amount}...`);
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 100));
    console.log(`[BankTransfer] Transfer of $${amount} completed successfully.`);
    return true;
  }
}

// ===== PaymentProcessor =====
class PaymentProcessor {
  constructor(private gateway: PaymentGateway) {}

  async pay(amount: number): Promise<void> {
    console.log(`\nPaymentProcessor: Processing $${amount}...`);
    try {
      const success = await this.gateway.processPayment(amount);
      if (success) {
        console.log("✓ Payment successful!");
      } else {
        console.log("✗ Payment failed.");
      }
    } catch (error) {
      console.log("✗ Payment error:", (error as Error).message);
    }
  }
}

// ===== Challenge 3: Mock gateway (failure simulation) =====
class MockFailingGateway implements PaymentGateway {
  async processPayment(_amount: number): Promise<boolean> {
    console.log(`[Mock] Simulating payment processing...`);
    return false; // Simulate failure
  }
}

// ===== Test =====
async function main() {
  console.log("=== Challenge 1 & 2: BankTransferGateway ===\n");

  const bankGateway = new BankTransferGateway();
  const processor = new PaymentProcessor(bankGateway);
  await processor.pay(500);

  console.log("\n=== Testing All Gateways ===\n");

  const stripe = new PaymentProcessor(new StripeGateway());
  const paypal = new PaymentProcessor(new PaypalGateway());
  const bank = new PaymentProcessor(new BankTransferGateway());

  await stripe.pay(100);
  await paypal.pay(200);
  await bank.pay(750);

  console.log("\n=== Challenge 3: Mock Gateway (Failure) ===\n");

  const failingProcessor = new PaymentProcessor(new MockFailingGateway());
  await failingProcessor.pay(300);

  console.log("\n=== Summary ===");
  console.log("Dependency Injection allows swapping gateways without changing");
  console.log("PaymentProcessor code. Great for testing and flexibility!");
}

main();

export {};
