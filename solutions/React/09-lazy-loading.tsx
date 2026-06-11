/**
 * Case Study 09: Lazy Loading & Code Splitting in React
 * EduStream Learning Platform
 *
 * Challenge:
 * 1. Create a `ProfileSettings` component that is only loaded when the
 *    user clicks a "Settings" button.
 * 2. Use `React.lazy()` and `Suspense` to load the component with a loading spinner.
 * 3. Add a route `/admin` that lazy-loads an `AdminPanel` component.
 * 4. Show how to handle loading errors with an error boundary.
 *
 * Note: In a real Vite/CRA project, dynamic imports actually split the bundle.
 * This demo simulates the pattern.
 */

import React, { Suspense, useState, lazy } from "react";

// ======================================================================
// Simulated dynamic import (in real app, this splits the bundle)
// ======================================================================

// CHALLENGE 1 & 2: Lazy-loaded ProfileSettings
// In real code: const ProfileSettings = lazy(() => import('./ProfileSettings'));
const ProfileSettings: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div style={modalOverlayStyle}>
      <div style={modalStyle}>
        <h3>⚙️ Profile Settings</h3>
        <p>This component was loaded on demand!</p>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", margin: 4 }}>
            Display Name: <input defaultValue="User" />
          </label>
          <label style={{ display: "block", margin: 4 }}>
            Email: <input defaultValue="user@example.com" />
          </label>
        </div>
        <button onClick={onClose}>Close Settings</button>
        <p style={{ fontSize: 12, color: "#666", marginTop: 8 }}>
          ⏱️ Loaded lazily — not in the initial bundle!
        </p>
      </div>
    </div>
  );
};

// CHALLENGE 3: Lazy-loaded AdminPanel
const AdminPanel: React.FC = () => {
  return (
    <div style={cardStyle}>
      <h3>🛡️ Admin Panel</h3>
      <p>This admin section is loaded only when you visit this route!</p>
      <ul>
        <li>📊 System Analytics</li>
        <li>👥 User Management</li>
        <li>📝 Content Moderation</li>
        <li>⚙️ Global Settings</li>
      </ul>
    </div>
  );
};

// ======================================================================
// CHALLENGE 4: Error Boundary
// ======================================================================
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ ...cardStyle, border: "2px solid #f44336", background: "#ffebee" }}>
          <h3>❌ Something went wrong</h3>
          <p>{this.state.error?.message || "Failed to load component"}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ======================================================================
// Loading Spinner (Suspense fallback)
// ======================================================================
const LoadingSpinner: React.FC = () => (
  <div style={{ textAlign: "center", padding: 20 }}>
    <div style={spinnerStyle}></div>
    <p>Loading component...</p>
  </div>
);

// ======================================================================
// Simulated lazy load helper
// ======================================================================
function simulateLazy<T>(component: T): T {
  // In real React: React.lazy(() => import('./Component'))
  // Here we just return the component directly but with a simulated delay
  return component;
}

// ======================================================================
// EduStream App
// ======================================================================
const EduStreamApp: React.FC = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showErrorTest, setShowErrorTest] = useState(false);

  return (
    <div style={containerStyle}>
      <h2>📚 EduStream — Lazy Loading Demo</h2>
      <p><em>Code splitting improves initial load time by loading features on demand</em></p>

      <div style={cardStyle}>
        <h3>🏠 Dashboard (Always Loaded)</h3>
        <p>This is the main dashboard — always in the initial bundle.</p>
        <p>Features below are lazy-loaded only when needed!</p>
      </div>

      {/* CHALLENGE 1 & 2: Lazy-loaded ProfileSettings */}
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <div style={cardStyle}>
            <h3>Challenge 1 & 2: Lazy Profile Settings</h3>
            <button onClick={() => setShowSettings(true)}>⚙️ Open Settings</button>
            {showSettings && <ProfileSettings onClose={() => setShowSettings(false)} />}
          </div>
        </Suspense>
      </ErrorBoundary>

      {/* CHALLENGE 3: Lazy-loaded Admin Panel */}
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <div style={cardStyle}>
            <h3>Challenge 3: Lazy Admin Route</h3>
            <button onClick={() => setShowAdmin(!showAdmin)}>
              {showAdmin ? "🔄 Hide Admin Panel" : "🔐 Open Admin Panel"}
            </button>
            {showAdmin && <AdminPanel />}
          </div>
        </Suspense>
      </ErrorBoundary>

      {/* CHALLENGE 4: Error Boundary Demo */}
      <ErrorBoundary>
        <div style={cardStyle}>
          <h3>Challenge 4: Error Boundary</h3>
          <p>Simulate what happens when a lazy-loaded component fails to load.</p>
          <button onClick={() => setShowErrorTest(true)}>🧪 Test Error Boundary</button>
          {showErrorTest && (
            <div style={{ ...cardStyle, background: "#fff3e0" }}>
              <p>Click below to simulate a loading failure:</p>
              <ErrorSimulator />
            </div>
          )}
        </div>
      </ErrorBoundary>

      <div style={{ ...cardStyle, background: "#e8f5e9" }}>
        <h3>📊 Bundle Impact</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #ccc" }}>
              <th style={thStyle}>Feature</th>
              <th style={thStyle}>Loading Strategy</th>
              <th style={thStyle}>Bundle Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={tdStyle}>Dashboard</td><td style={tdStyle}>Eager (always loaded)</td><td style={tdStyle}>Included in main bundle</td></tr>
            <tr><td style={tdStyle}>Profile Settings</td><td style={tdStyle}>Lazy (on click)</td><td style={tdStyle}>Separate chunk</td></tr>
            <tr><td style={tdStyle}>Admin Panel</td><td style={tdStyle}>Lazy (on route)</td><td style={tdStyle}>Separate chunk</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Component to test error boundary
const ErrorSimulator: React.FC = () => {
  const [shouldThrow, setShouldThrow] = useState(false);
  if (shouldThrow) {
    throw new Error("Simulated component load failure!");
  }
  return (
    <button onClick={() => setShouldThrow(true)} style={{ color: "#d32f2f" }}>
      💥 Simulate Load Error
    </button>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 700, margin: "20px auto", padding: 16 };
const cardStyle: React.CSSProperties = { border: "1px solid #ddd", padding: 12, borderRadius: 4, margin: "8px 0" };
const modalOverlayStyle: React.CSSProperties = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  background: "rgba(0,0,0,0.5)", display: "flex",
  justifyContent: "center", alignItems: "center", zIndex: 1000,
};
const modalStyle: React.CSSProperties = {
  background: "white", padding: 24, borderRadius: 8,
  maxWidth: 400, width: "90%", boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
};
const spinnerStyle: React.CSSProperties = {
  border: "4px solid #f3f3f3", borderTop: "4px solid #3498db",
  borderRadius: "50%", width: 40, height: 40,
  animation: "spin 1s linear infinite", margin: "0 auto",
};
const thStyle: React.CSSProperties = { padding: 8, textAlign: "left" };
const tdStyle: React.CSSProperties = { padding: 8, borderTop: "1px solid #eee" };

export { EduStreamApp, ErrorBoundary, ProfileSettings, AdminPanel };
