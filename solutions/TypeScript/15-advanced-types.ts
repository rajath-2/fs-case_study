/**
 * Case Study 15: Advanced Types in TypeScript
 *
 * Challenge:
 * 1. Create a `type` called `InstructorOrAdmin` that can be either
 *    an `Instructor` or an `Admin`.
 * 2. Given a type `Assignment = { title: string; dueDate: Date; points: number; }`,
 *    create a type `ReadonlyAssignment` where none of the fields can be changed.
 * 3. Given a type `LearnerStats = { quizzes: number; videos: number; assignments: number; }`,
 *    create a type `StatsAsStrings` that has the same keys, but all values are strings.
 */

// ===== Base types =====
type Learner = { id: string; quizzesCompleted: number };
type Instructor = { id: string; coursesTaught: number };
type Admin = { id: string; accessLevel: "basic" | "super" };

// ===== Challenge 1: InstructorOrAdmin union type =====
type InstructorOrAdmin = Instructor | Admin;

// Test InstructorOrAdmin
const user1: InstructorOrAdmin = { id: "i1", coursesTaught: 3 };
const user2: InstructorOrAdmin = { id: "a1", accessLevel: "super" };
console.log("InstructorOrAdmin examples:", user1, user2);

// ===== Challenge 2: ReadonlyAssignment =====
type Assignment = { title: string; dueDate: Date; points: number };
type ReadonlyAssignment = Readonly<Assignment>;

const assignment: ReadonlyAssignment = {
  title: "Final Project",
  dueDate: new Date("2025-12-31"),
  points: 100,
};
// assignment.title = "Changed"; // Error: Cannot assign to 'title' because it is read-only
console.log("\nReadonlyAssignment:", assignment);

// ===== Challenge 3: StatsAsStrings using mapped types =====
type LearnerStats = { quizzes: number; videos: number; assignments: number };

// Solution using mapped type
type StatsAsStrings = {
  [K in keyof LearnerStats]: string;
};

const statsAsStrings: StatsAsStrings = {
  quizzes: "10",
  videos: "5",
  assignments: "3",
};
console.log("\nStatsAsStrings:", statsAsStrings);

// ===== Bonus: More advanced type demonstrations =====
console.log("\n=== Bonus: Conditional Types ===\n");

type IsString<T> = T extends string ? "yes" : "no";
type Test1 = IsString<string>; // "yes"
type Test2 = IsString<number>; // "no"

// Utility types
type DraftReport = Partial<Assignment>;
const draft: DraftReport = { title: "Draft Title" }; // All fields optional
console.log("Partial<Assignment> allows missing fields:", draft);

type PickedAssignment = Pick<Assignment, "title" | "points">;
const picked: PickedAssignment = { title: "Quiz", points: 50 };
console.log("Pick example:", picked);

export {};
