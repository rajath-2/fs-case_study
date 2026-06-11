/**
 * Case Study 07: User-Defined Types in TypeScript
 *
 * Challenge:
 * 1. Define an enum `Role` for staff roles (Doctor, Nurse, Admin).
 * 2. Create an interface `Staff` with fields for `id`, `name`, and `role`.
 * 3. Create an array of staff members using the interface and enum.
 * 4. Write a function that prints a summary of all staff, showing their name and role.
 */

// ===== Challenge 1: Role enum =====
enum Role {
  Doctor = "Doctor",
  Nurse = "Nurse",
  Admin = "Admin",
}

// ===== Challenge 2: Staff interface =====
interface Staff {
  id: number;
  name: string;
  role: Role;
}

// ===== Challenge 3: Array of staff members =====
const staffMembers: Staff[] = [
  { id: 101, name: "Dr. Smith", role: Role.Doctor },
  { id: 102, name: "Nurse Johnson", role: Role.Nurse },
  { id: 103, name: "Admin Brown", role: Role.Admin },
  { id: 104, name: "Dr. Patel", role: Role.Doctor },
  { id: 105, name: "Nurse Williams", role: Role.Nurse },
];

// ===== Challenge 4: Print staff summary =====
function printStaffSummary(staff: Staff[]): void {
  console.log("=== Staff Summary ===");
  console.log(`Total staff members: ${staff.length}\n`);
  for (const member of staff) {
    console.log(`  ID: ${member.id} | Name: ${member.name} | Role: ${member.role}`);
  }
  console.log("\n--- By Role ---");
  const roleCounts: Record<Role, number> = {
    [Role.Doctor]: 0,
    [Role.Nurse]: 0,
    [Role.Admin]: 0,
  };
  for (const member of staff) {
    roleCounts[member.role]++;
  }
  for (const [role, count] of Object.entries(roleCounts)) {
    console.log(`  ${role}: ${count}`);
  }
}

printStaffSummary(staffMembers);

// ===== Bonus: Tuples and Arrays =====
console.log("\n=== Bonus: Patient Vitals (Tuples) ===");
type VitalSigns = [number, number, number]; // [systolic, diastolic, heartRate]
const patientVitals: VitalSigns[] = [
  [120, 80, 72],
  [130, 85, 78],
  [118, 76, 68],
];
for (const [systolic, diastolic, hr] of patientVitals) {
  console.log(`  BP: ${systolic}/${diastolic}, HR: ${hr}`);
}

export {};
