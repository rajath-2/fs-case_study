/**
 * Case Study 17: Classes & Access Modifiers
 *
 * Challenge:
 * - Create an `Assignment` class extending `Content`.
 * - Add a `dueDate` property (private).
 * - Allow only instructors to set or update the due date before publishing.
 * - Implement `getType()` returning `"Assignment"`.
 */

// ===== Abstract base class from the tutorial =====
abstract class Content {
  public readonly title: string;
  public readonly author: string;
  private published: boolean = false;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }

  public publish(): void {
    this.published = true;
  }

  protected isPublished(): boolean {
    return this.published;
  }

  abstract getType(): string;
}

// ===== Challenge: Assignment class =====
class Assignment extends Content {
  private dueDate: Date | null = null;

  constructor(title: string, author: string) {
    super(title, author);
  }

  public setDueDate(date: Date, isInstructor: boolean): void {
    if (!this.isPublished() && isInstructor) {
      this.dueDate = date;
      console.log(`Due date set to ${date.toDateString()} for "${this.title}"`);
    } else if (!isInstructor) {
      throw new Error("Only instructors can set the due date.");
    } else {
      throw new Error("Cannot modify due date after the assignment is published.");
    }
  }

  public getDueDate(): Date | null {
    return this.dueDate;
  }

  getType(): string {
    return "Assignment";
  }
}

// ===== Test =====
console.log("=== Assignment Class Demo ===\n");

const assignment = new Assignment("TypeScript Basics", "Dr. Smith");

console.log(`Title: ${assignment.title}`);
console.log(`Author: ${assignment.author}`);
console.log(`Type: ${assignment.getType()}`);
console.log(`Due Date (initially): ${assignment.getDueDate()}`);

// Instructor sets due date
assignment.setDueDate(new Date("2025-07-15"), true);
console.log(`Due Date (after set): ${assignment.getDueDate()?.toDateString()}`);

// Instructor sets due date again (before publish)
assignment.setDueDate(new Date("2025-07-20"), true);
console.log(`Due Date (updated): ${assignment.getDueDate()?.toDateString()}`);

// Publish the assignment
assignment.publish();
console.log("\nAssignment published!");

// Try to set due date after publish (will throw)
try {
  assignment.setDueDate(new Date("2025-08-01"), true);
} catch (e: any) {
  console.log(`Error (after publish): ${e.message}`);
}

// Try non-instructor to set due date (before publish on a new assignment)
try {
  const assign2 = new Assignment("Math Homework", "Prof. Johnson");
  assign2.setDueDate(new Date("2025-06-01"), false);
} catch (e: any) {
  console.log(`Error (non-instructor): ${e.message}`);
}

// ===== Bonus: Quiz and Lesson classes =====
console.log("\n=== Bonus: Quiz and Lesson ===");

class Quiz extends Content {
  private questions: string[] = [];

  constructor(title: string, author: string, questions: string[] = []) {
    super(title, author);
    this.questions = questions;
  }

  addQuestion(question: string, isInstructor: boolean): void {
    if (!this.isPublished() && isInstructor) {
      this.questions.push(question);
    } else {
      throw new Error(
        "Cannot add questions after publishing or if not an instructor."
      );
    }
  }

  getQuestions(): string[] {
    return [...this.questions];
  }

  getType(): string {
    return "Quiz";
  }
}

class Lesson extends Content {
  private content: string;

  constructor(title: string, author: string, content: string) {
    super(title, author);
    this.content = content;
  }

  editContent(newContent: string, isInstructor: boolean): void {
    if (!this.isPublished() && isInstructor) {
      this.content = newContent;
    } else {
      throw new Error(
        "Cannot edit content after publishing or if not an instructor."
      );
    }
  }

  getContent(): string {
    return this.content;
  }

  getType(): string {
    return "Lesson";
  }
}

const quiz = new Quiz("Week 1 Quiz", "Dr. Smith");
quiz.addQuestion("What is TypeScript?", true);
console.log(`Quiz questions: ${quiz.getQuestions().length}`);

const lesson = new Lesson(
  "Introduction to TypeScript",
  "Dr. Smith",
  "TypeScript is a typed superset of JavaScript..."
);
lesson.editContent("Updated: TypeScript is awesome!", true);
console.log(`Lesson content updated: ${lesson.getContent().substring(0, 30)}...`);

export {};
