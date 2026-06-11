/**
 * Case Study 05: The `any` Type in TypeScript
 *
 * Challenge:
 * 1. Create a function `recordAnswer` that takes a question ID and an answer of any type,
 *    and stores it in an object.
 * 2. Add at least three answers: a string, a number, and an array.
 * 3. Print all recorded answers.
 */

// ===== Challenge 1 & 2: recordAnswer function =====
interface SurveyAnswers {
  [questionId: string]: any;
}

const surveyResponses: SurveyAnswers = {};

function recordAnswer(questionId: string, answer: any): void {
  surveyResponses[questionId] = answer;
  console.log(`Recorded answer for Q${questionId}:`, answer);
}

// ===== Challenge 2: Add different types of answers =====
recordAnswer("q1", "Yes, I enjoyed the workshop.");          // string
recordAnswer("q2", 4);                                        // number (rating)
recordAnswer("q3", ["Option A", "Option C"]);                 // array
recordAnswer("q4", { comment: "Great session!", followUp: true }); // object

// ===== Challenge 3: Print all recorded answers =====
console.log("\n--- All Survey Responses ---");
for (const [qId, answer] of Object.entries(surveyResponses)) {
  console.log(`${qId}:`, JSON.stringify(answer, null, 2));
}

// ===== Best Practice: Type checking before using `any` =====
console.log("\n--- Type-Checked Processing ---");
for (const [qId, answer] of Object.entries(surveyResponses)) {
  if (typeof answer === "string") {
    console.log(`${qId} is a text response: "${answer}"`);
  } else if (typeof answer === "number") {
    console.log(`${qId} is a numeric rating: ${answer}/5`);
  } else if (Array.isArray(answer)) {
    console.log(`${qId} is a multi-select with ${answer.length} options`);
  } else if (typeof answer === "object") {
    console.log(`${qId} is a complex object:`, answer);
  }
}

console.log("\n--- Best Practice ---");
console.log("Use `any` sparingly. Prefer `unknown` if you need type checking.");
console.log("Always validate/check `any` values before using them.");

export {};
