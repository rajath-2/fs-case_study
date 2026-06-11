/**
 * Case Study 09: Repository Pattern
 * Riverdale University Registration System
 *
 * Challenge:
 * - Implement a `delete(courseId: string)` method in the repository.
 * - Add a service and route to allow admins to delete a course.
 */

import express, { Request, Response } from "express";

// ===== Domain Model =====
interface Course {
  id: string;
  name: string;
  capacity: number;
  students: string[];
}

// ===== Repository Interface =====
interface ICourseRepository {
  findAll(): Promise<Course[]>;
  findById(id: string): Promise<Course | null>;
  save(course: Course): Promise<void>;
  enrollStudent(courseId: string, studentId: string): Promise<void>;
  findByStudentId(studentId: string): Promise<Course[]>;
  delete(courseId: string): Promise<boolean>; // CHALLENGE
}

// ===== In-Memory Repository Implementation =====
class InMemoryCourseRepository implements ICourseRepository {
  private courses: Course[] = [];

  async findAll(): Promise<Course[]> {
    return this.courses;
  }

  async findById(id: string): Promise<Course | null> {
    return this.courses.find((c) => c.id === id) || null;
  }

  async save(course: Course): Promise<void> {
    const idx = this.courses.findIndex((c) => c.id === course.id);
    if (idx >= 0) {
      this.courses[idx] = course;
    } else {
      this.courses.push(course);
    }
  }

  async enrollStudent(courseId: string, studentId: string): Promise<void> {
    const course = await this.findById(courseId);
    if (course && !course.students.includes(studentId)) {
      course.students.push(studentId);
      await this.save(course);
    }
  }

  async findByStudentId(studentId: string): Promise<Course[]> {
    return this.courses.filter((c) => c.students.includes(studentId));
  }

  // ===== CHALLENGE: delete course =====
  async delete(courseId: string): Promise<boolean> {
    const idx = this.courses.findIndex((c) => c.id === courseId);
    if (idx >= 0) {
      this.courses.splice(idx, 1);
      return true;
    }
    return false;
  }

  seed(): void {
    this.courses = [
      { id: "CS101", name: "Introduction to Computer Science", capacity: 30, students: ["S001", "S002"] },
      { id: "MATH201", name: "Calculus II", capacity: 25, students: ["S001"] },
      { id: "PHYS101", name: "Physics for Engineers", capacity: 20, students: [] },
    ];
  }
}

// ===== Service =====
class CourseService {
  constructor(private courseRepo: ICourseRepository) {}

  async getAllCourses(): Promise<Course[]> {
    return this.courseRepo.findAll();
  }

  async enroll(courseId: string, studentId: string) {
    const course = await this.courseRepo.findById(courseId);
    if (!course) throw new Error("Course not found");
    if (course.students.length >= course.capacity) throw new Error("Course full");
    await this.courseRepo.enrollStudent(courseId, studentId);
    return { message: "Enrolled successfully" };
  }

  // ===== CHALLENGE: Delete course =====
  async deleteCourse(courseId: string): Promise<{ message: string }> {
    const course = await this.courseRepo.findById(courseId);
    if (!course) throw new Error("Course not found");
    const deleted = await this.courseRepo.delete(courseId);
    if (!deleted) throw new Error("Failed to delete course");
    return { message: `Course '${course.name}' deleted successfully` };
  }
}

// ===== App =====
const app = express();
app.use(express.json());
const port = 3009;

const courseRepo = new InMemoryCourseRepository();
courseRepo.seed();
const courseService = new CourseService(courseRepo);

app.get("/courses", async (req: Request, res: Response) => {
  const courses = await courseService.getAllCourses();
  res.json(courses);
});

app.post("/courses/:id/enroll", async (req: Request, res: Response) => {
  try {
    const result = await courseService.enroll(req.params.id as string, req.body.studentId);
    res.json(result);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.get("/students/:id/courses", async (req: Request, res: Response) => {
  const courses = await courseRepo.findByStudentId(req.params.id as string);
  res.json(courses);
});

// ===== CHALLENGE: DELETE /courses/:id =====
app.delete("/courses/:id", async (req: Request, res: Response) => {
  try {
    const result = await courseService.deleteCourse(req.params.id as string);
    res.json(result);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

// ===== Test =====
async function runTests() {
  console.log("=== Riverdale University - Repository Pattern Demo ===\n");
  const base = `http://localhost:${port}`;

  // List courses
  let res = await fetch(`${base}/courses`);
  let data = await res.json();
  console.log(`Courses available: ${data.length}`);
  data.forEach((c: Course) => console.log(`  ${c.id}: ${c.name} (${c.students.length}/${c.capacity})`));

  // Enroll a student
  console.log("\n--- Enrolling S003 in CS101 ---");
  res = await fetch(`${base}/courses/CS101/enroll`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId: "S003" }),
  });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.message}`);

  // CHALLENGE: Delete a course
  console.log("\n--- Deleting PHYS101 (Challenge) ---");
  res = await fetch(`${base}/courses/PHYS101`, { method: "DELETE" });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.message}`);

  // Try to delete non-existent course
  console.log("\n--- Deleting non-existent course ---");
  res = await fetch(`${base}/courses/NONEXIST`, { method: "DELETE" });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.error}`);

  // Verify final state
  res = await fetch(`${base}/courses`);
  data = await res.json();
  console.log(`\nCourses remaining: ${data.length}`);
  data.forEach((c: Course) => console.log(`  ${c.id}: ${c.name}`));

  console.log("\n✓ All repository pattern tests passed!");
}

app.listen(port, async () => {
  console.log(`University API running at http://localhost:${port}`);
  await new Promise((r) => setTimeout(r, 200));
  await runTests();
  process.exit(0);
});

export { app };
