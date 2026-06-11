/**
 * Case Study 14: Generics in TypeScript
 *
 * Challenge:
 * 1. Write a generic class `FeedbackBox<T>` that stores feedback items of
 *    any type and lets you retrieve them all.
 * 2. Write a generic function `getFirstItem<T>` that returns the first
 *    item from any array.
 */

// ===== Challenge 1: Generic FeedbackBox Class =====
class FeedbackBox<T> {
  private feedbacks: T[] = [];

  addFeedback(feedback: T): void {
    this.feedbacks.push(feedback);
  }

  getAllFeedback(): T[] {
    return [...this.feedbacks];
  }

  getCount(): number {
    return this.feedbacks.length;
  }
}

// ===== Challenge 2: Generic getFirstItem Function =====
function getFirstItem<T>(items: T[]): T | undefined {
  return items.length > 0 ? items[0] : undefined;
}

// ===== Test the implementations =====
console.log("=== FeedbackBox<string> ===\n");
const stringFeedback = new FeedbackBox<string>();
stringFeedback.addFeedback("Great quiz!");
stringFeedback.addFeedback("Too hard!");
stringFeedback.addFeedback("Very informative");
console.log("All string feedbacks:", stringFeedback.getAllFeedback());
console.log("First item:", getFirstItem(stringFeedback.getAllFeedback()));
console.log("Total feedbacks:", stringFeedback.getCount());

console.log("\n=== FeedbackBox<object> ===\n");
type LessonFeedback = { rating: number; comment: string };
const lessonFeedback = new FeedbackBox<LessonFeedback>();
lessonFeedback.addFeedback({ rating: 5, comment: "Loved it!" });
lessonFeedback.addFeedback({ rating: 4, comment: "Very helpful" });
lessonFeedback.addFeedback({ rating: 3, comment: "Could be better" });
console.log("All lesson feedbacks:", lessonFeedback.getAllFeedback());
console.log("First lesson feedback:", getFirstItem(lessonFeedback.getAllFeedback()));

console.log("\n=== Generic Constraints Demo ===\n");
interface HasId {
  id: string;
}
function printId<T extends HasId>(item: T): void {
  console.log(`Item ID: ${item.id}`);
}
printId({ id: "abc123", name: "Sample Item" });
// printId({ name: "No ID" }); // Error: Property 'id' is missing

console.log("\n=== Multiple Type Parameters ===\n");
function merge<A, B>(a: A, b: B): A & B {
  return { ...a, ...b };
}
const merged = merge({ id: 1 }, { name: "Alice" });
console.log("Merged object:", merged);

export {};
