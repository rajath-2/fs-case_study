/**
 * Case Study 03: Routing (Type-Safe Route Parameters)
 * Medix Patient Portal
 *
 * Challenge:
 * 1. Define a route /doctors/:doctorId/patients/:patientId and a
 *    DoctorPatientDetails component.
 * 2. Use a typed interface for params and extract them in the component.
 * 3. Validate that both IDs are present and numeric; display an error if not.
 * 4. Add a link from a doctor list to a specific doctor/patient page.
 *
 * Note: This is a conceptual example showing how routing works with
 * React Router v6 + TypeScript. For a real app, install react-router-dom.
 */

import React from "react";

// ===== Types for Route Params =====
interface AppointmentParams {
  patientId: string;
  appointmentId: string;
}

interface DoctorPatientParams {
  doctorId: string;
  patientId: string;
}

// ===== Simulated useParams hook (type-safe) =====
// In real app: import { useParams } from 'react-router-dom';
function useParams<Params extends Record<string, string>>(): Params {
  // This simulates React Router's useParams
  return {} as Params;
}

// ===== Simulated Link component =====
interface LinkProps {
  to: string;
  children: React.ReactNode;
}
const Link: React.FC<LinkProps> = ({ to, children }) => (
  <a href={to} style={{ color: "#1976D2", textDecoration: "underline", cursor: "pointer" }}>
    {children}
  </a>
);

// ===== AppointmentDetails (from tutorial) =====
const AppointmentDetails: React.FC = () => {
  const { patientId, appointmentId } = useParams<AppointmentParams>();

  if (!patientId || !appointmentId) {
    return <div style={errorStyle}>Missing or invalid parameters</div>;
  }

  const apptId = Number(appointmentId);
  if (isNaN(apptId)) {
    return <div style={errorStyle}>Invalid appointment ID</div>;
  }

  return (
    <div style={cardStyle}>
      <h3>📋 Appointment Details</h3>
      <p><strong>Patient ID:</strong> {patientId}</p>
      <p><strong>Appointment #:</strong> {apptId}</p>
    </div>
  );
};

// ===== CHALLENGE: DoctorPatientDetails =====
const DoctorPatientDetails: React.FC = () => {
  const { doctorId, patientId } = useParams<DoctorPatientParams>();

  // Challenge 3: Validate both IDs are present and numeric
  if (!doctorId || !patientId) {
    return <div style={errorStyle}>❌ Error: Missing doctor or patient ID in URL</div>;
  }

  const docId = Number(doctorId);
  const patId = Number(patientId);

  if (isNaN(docId) || isNaN(patId)) {
    return <div style={errorStyle}>❌ Error: Doctor ID and Patient ID must be numeric values</div>;
  }

  return (
    <div style={cardStyle}>
      <h3>🏥 Doctor-Patient Details</h3>
      <p><strong>Doctor ID:</strong> {doctorId}</p>
      <p><strong>Patient ID:</strong> {patientId}</p>
      <p><em>Showing medical records for patient #{patientId} under doctor #{doctorId}</em></p>
    </div>
  );
};

// ===== Doctor List with Links (Challenge 4) =====
interface Doctor {
  id: string;
  name: string;
  specialty: string;
}

const doctors: Doctor[] = [
  { id: "101", name: "Dr. Smith", specialty: "Cardiology" },
  { id: "102", name: "Dr. Patel", specialty: "Neurology" },
  { id: "103", name: "Dr. Lee", specialty: "Pediatrics" },
];

const patients = [
  { id: "201", name: "Alice Johnson" },
  { id: "202", name: "Bob Williams" },
  { id: "203", name: "Carol Davis" },
];

const DoctorList: React.FC = () => {
  return (
    <div>
      <h3>👨‍⚕️ Doctor Directory</h3>
      {doctors.map((doc) => (
        <div key={doc.id} style={doctorCardStyle}>
          <strong>{doc.name}</strong> — {doc.specialty}
          <div style={{ marginTop: 4 }}>
            {patients.map((pat) => (
              <div key={pat.id} style={{ marginLeft: 12 }}>
                <Link to={`/doctors/${doc.id}/patients/${pat.id}`}>
                  View {pat.name}'s records
                </Link>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// ===== Simulated Router (for demo) =====
const MedixPortal: React.FC = () => {
  return (
    <div style={containerStyle}>
      <h2>🏥 Medix Patient Portal</h2>
      <p><em>Type-safe routing with React Router + TypeScript</em></p>

      <hr />

      <h4>Example: Appointment Details</h4>
      <p>Route: <code>/patients/:patientId/appointments/:appointmentId</code></p>
      <AppointmentDetails />

      <hr />

      <h4>Challenge: Doctor-Patient Details</h4>
      <p>Route: <code>/doctors/:doctorId/patients/:patientId</code></p>

      {/* Challenge 4: Links from doctor list */}
      <DoctorList />

      <hr />

      <h4>Validation Examples</h4>
      <div style={cardStyle}>
        <p><strong>✅ Valid:</strong> /doctors/101/patients/201</p>
        <p><strong>❌ Invalid:</strong> /doctors/abc/patients/xyz (try with non-numeric IDs)</p>
        <p><strong>❌ Missing:</strong> /doctors//patients/201 (missing doctor ID)</p>
      </div>
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 700, margin: "20px auto", padding: 16 };
const cardStyle: React.CSSProperties = { border: "1px solid #ddd", padding: 12, borderRadius: 4, margin: "8px 0", background: "#f9f9f9" };
const errorStyle: React.CSSProperties = { color: "#d32f2f", padding: 12, border: "1px solid #d32f2f", borderRadius: 4, margin: 8, background: "#fff0f0" };
const doctorCardStyle: React.CSSProperties = { border: "1px solid #e0e0e0", padding: 8, margin: 4, borderRadius: 4 };

export { MedixPortal, AppointmentDetails, DoctorPatientDetails, DoctorList };
export type { AppointmentParams, DoctorPatientParams };
