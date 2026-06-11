/**
 * Case Study 10: Conditional Logic in TypeScript
 *
 * Challenge:
 * 1. `checkSign(num: number): void` — Use `if` to log whether num is positive.
 * 2. `evenOrOdd(num: number): void` — Use `if…else` to log even or odd.
 * 3. `getGrade(score: number): string` — Use `if…else if…else` ladder to return letter grade.
 * 4. `provideFeedback(grade: string): void` — Use `switch` to log feedback for each grade.
 */

// ===== Challenge 1: checkSign using if =====
function checkSign(num: number): void {
  if (num > 0) {
    console.log(`${num} is positive.`);
  }
}
checkSign(10);
checkSign(-5); // won't log anything

// ===== Challenge 2: evenOrOdd using if…else =====
function evenOrOdd(num: number): void {
  if (num % 2 === 0) {
    console.log(`${num} is even.`);
  } else {
    console.log(`${num} is odd.`);
  }
}
evenOrOdd(7);
evenOrOdd(12);

// ===== Challenge 3: getGrade using if…else if…else =====
function getGrade(score: number): string {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// ===== Challenge 4: provideFeedback using switch =====
function provideFeedback(grade: string): void {
  switch (grade) {
    case "A":
      console.log("Feedback: Excellent performance!");
      break;
    case "B":
      console.log("Feedback: Great job! Keep it up.");
      break;
    case "C":
      console.log("Feedback: Good effort; aim higher next time.");
      break;
    case "D":
      console.log("Feedback: Needs improvement; review your work.");
      break;
    default:
      console.log("Feedback: Unsatisfactory; please seek help.");
      break;
  }
}

// ===== Test all functions =====
console.log("=== Conditional Logic Demo ===\n");

// Test scores
const scores: number[] = [95, 82, 67, 73, 45, 100, 0];

for (const score of scores) {
  console.log(`\nScore: ${score}`);
  checkSign(score);
  evenOrOdd(score);
  const grade = getGrade(score);
  console.log(`Grade: ${grade}`);
  provideFeedback(grade);
}

export {};
