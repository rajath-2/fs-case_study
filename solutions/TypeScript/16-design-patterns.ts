/**
 * Case Study 16: Design Patterns in TypeScript
 *
 * Challenge:
 * - Implement a `PromotionSystem` observer that announces special offers
 *   to customers when a drink is served.
 * - Add it to the `DrinkOrder` notification list and test it.
 */

// ===== Observer Pattern: Existing components =====
interface Observer {
  update(msg: string): void;
}

class Customer implements Observer {
  constructor(private name: string) {}
  update(msg: string): void {
    console.log(`Customer ${this.name}: ${msg}`);
  }
}

class Inventory implements Observer {
  update(msg: string): void {
    console.log(`Inventory: ${msg}`);
  }
}

// ===== Challenge: PromotionSystem Observer =====
class PromotionSystem implements Observer {
  update(msg: string): void {
    if (msg.includes("Order complete")) {
      console.log("PromotionSystem: Check for applicable offers! Buy 1 Get 1 Free!");
    } else {
      console.log(`PromotionSystem: Received update - ${msg}`);
    }
  }
}

class DrinkOrder {
  private observers: Observer[] = [];

  addObserver(obs: Observer): void {
    this.observers.push(obs);
  }

  removeObserver(obs: Observer): void {
    const idx = this.observers.indexOf(obs);
    if (idx >= 0) this.observers.splice(idx, 1);
  }

  notifyAll(msg: string): void {
    for (const obs of this.observers) {
      obs.update(msg);
    }
  }

  completeOrder(): void {
    console.log("\n=== Drink Order Completed ===");
    this.notifyAll("Order complete!");
  }
}

// ===== Test =====
console.log("=== Design Patterns: Observer Challenge ===\n");

// Create observers
const customer1 = new Customer("Alice");
const customer2 = new Customer("Bob");
const inventory = new Inventory();
const promo = new PromotionSystem();

// Create order and register observers
const order = new DrinkOrder();
order.addObserver(customer1);
order.addObserver(customer2);
order.addObserver(inventory);
order.addObserver(promo);

// Complete order — all observers get notified
order.completeOrder();

console.log("\n=== Bonus: Singleton Pattern ===");

class CafeManager {
  private static instance: CafeManager;
  private constructor() {}
  static getInstance(): CafeManager {
    if (!CafeManager.instance) {
      CafeManager.instance = new CafeManager();
    }
    return CafeManager.instance;
  }
  manage(): void {
    console.log("CafeManager: Running the café!");
  }
}

const mgr1 = CafeManager.getInstance();
const mgr2 = CafeManager.getInstance();
console.log("Same manager instance?", mgr1 === mgr2);
mgr1.manage();

console.log("\n=== Bonus: Factory Pattern ===");
interface Drink {
  serve(): void;
}
class Latte implements Drink {
  serve(): void {
    console.log("Serving a Latte!");
  }
}
class Espresso implements Drink {
  serve(): void {
    console.log("Serving an Espresso!");
  }
}
class DrinkFactory {
  static createDrink(type: string): Drink {
    if (type === "latte") return new Latte();
    if (type === "espresso") return new Espresso();
    throw new Error("Unknown drink");
  }
}
const drink = DrinkFactory.createDrink("latte");
drink.serve();

export {};
