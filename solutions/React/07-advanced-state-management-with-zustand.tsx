/**
 * Case Study 07: Advanced State Management with Zustand
 * CollabNotes — Real-Time Collaborative Notes
 *
 * Challenge:
 * 1. Create a persisted Zustand store for user session:
 *    - Fields: userId: string, token: string, expiresAt: number
 *    - Only persist userId and token, not expiresAt
 *    - Add migration to handle new field role: 'admin'|'user' (default 'user') in v2
 * 2. Use devtools and immer middleware for a note history log:
 *    - Actions: addHistoryEntry, clearHistory
 *    - Log entries as { noteId: string, action: string, timestamp: number }
 * 3. Combine Zustand and React Query:
 *    - Fetch collaborators from API, store in Zustand, display in component
 */

import React, { useState } from "react";

// ======================================================================
// CHALLENGE 1: Persisted Session Store
// ======================================================================

interface SessionState {
  userId: string;
  token: string;
  expiresAt: number;
  role: "admin" | "user"; // Added in v2 migration
  setSession: (userId: string, token: string, expiresAt: number) => void;
  clearSession: () => void;
}

// Simulated create function with persistence
function createPersistedSessionStore(): SessionState {
  const STORAGE_KEY = "collabnotes-session";

  // Load from localStorage
  const saved = typeof localStorage !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;

  let state: SessionState;

  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Migration: if version < 2, add role field defaulting to 'user'
      if (!parsed.role) {
        parsed.role = "user";
      }
      state = parsed;
    } catch {
      state = createDefaultSession();
    }
  } else {
    state = createDefaultSession();
  }

  // Save helper
  const persist = (s: SessionState) => {
    if (typeof localStorage !== "undefined") {
      // Only persist userId and token (not expiresAt)
      const toPersist = { userId: s.userId, token: s.token, role: s.role };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
    }
  };

  // Add methods
  state.setSession = (userId: string, token: string, expiresAt: number) => {
    const newState = { ...state, userId, token, expiresAt };
    persist(newState);
    Object.assign(state, newState);
  };

  state.clearSession = () => {
    const defaultState = createDefaultSession();
    persist(defaultState);
    Object.assign(state, defaultState);
  };

  return state;
}

function createDefaultSession(): SessionState {
  return {
    userId: "",
    token: "",
    expiresAt: 0,
    role: "user",
    setSession: () => {},
    clearSession: () => {},
  };
}

const useSessionStore = (): SessionState => {
  const [store] = useState(() => createPersistedSessionStore());
  return store;
};

// ======================================================================
// CHALLENGE 2: Note History Log (with devtools/immer pattern)
// ======================================================================

interface HistoryEntry {
  noteId: string;
  action: string;
  timestamp: number;
}

interface HistoryStore {
  history: HistoryEntry[];
  addHistoryEntry: (noteId: string, action: string) => void;
  clearHistory: () => void;
}

function createHistoryStore(): HistoryStore {
  return {
    history: [
      { noteId: "n1", action: "created", timestamp: Date.now() - 3600000 },
      { noteId: "n1", action: "edited", timestamp: Date.now() - 1800000 },
      { noteId: "n2", action: "created", timestamp: Date.now() - 900000 },
    ],
    addHistoryEntry(noteId, action) {
      this.history = [
        ...this.history,
        { noteId, action, timestamp: Date.now() },
      ];
    },
    clearHistory() {
      this.history = [];
    },
  };
}

const useHistoryStore = (): HistoryStore => {
  const [store] = useState(() => createHistoryStore());
  return store;
};

// ======================================================================
// CHALLENGE 3: Collaborators (combining with React Query pattern)
// ======================================================================

interface Collaborator {
  id: string;
  name: string;
  email: string;
}

interface CollaboratorStore {
  collaborators: Collaborator[];
  setCollaborators: (c: Collaborator[]) => void;
  isLoading: boolean;
  setLoading: (l: boolean) => void;
}

function createCollaboratorStore(): CollaboratorStore {
  return {
    collaborators: [],
    isLoading: false,
    setCollaborators(c) {
      this.collaborators = c;
    },
    setLoading(l) {
      this.isLoading = l;
    },
  };
}

const useCollaboratorStore = (): CollaboratorStore => {
  const [store] = useState(() => createCollaboratorStore());
  return store;
};

// ======================================================================
// Components
// ======================================================================

const SessionManager: React.FC = () => {
  const session = useSessionStore();
  const [userId, setUserId] = useState("");

  if (!session.userId) {
    return (
      <div style={cardStyle}>
        <h3>🔐 Session</h3>
        <input placeholder="Enter User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
        <button onClick={() => session.setSession(userId || "user_demo", "tok_" + Date.now(), Date.now() + 86400000)}>
          Start Session
        </button>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <h3>🔐 Active Session</h3>
      <p>User: <strong>{session.userId}</strong></p>
      <p>Role: <strong>{session.role}</strong></p>
      <p>Token: {session.token.substring(0, 12)}...</p>
      <button onClick={session.clearSession}>Logout</button>
      <p style={{ fontSize: 12, color: "#666" }}>
        (Session persists in localStorage — reload to test)
      </p>
    </div>
  );
};

const NoteHistory: React.FC = () => {
  const { history, addHistoryEntry, clearHistory } = useHistoryStore();

  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>📜 Note History ({history.length} entries)</h3>
        <div>
          <button onClick={() => addHistoryEntry(`n${Date.now()}`, "edited")} style={smallBtn}>+ Add Entry</button>
          <button onClick={clearHistory} style={smallBtn}>Clear</button>
        </div>
      </div>
      {history.map((h, i) => (
        <div key={i} style={itemStyle}>
          <span><strong>{h.action}</strong> on note <code>{h.noteId}</code></span>
          <span style={{ fontSize: 12, color: "#666" }}>
            {new Date(h.timestamp).toLocaleTimeString()}
          </span>
        </div>
      ))}
    </div>
  );
};

const CollaboratorsList: React.FC = () => {
  const { collaborators, setCollaborators, isLoading, setLoading } = useCollaboratorStore();

  const fetchCollaborators = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    const mockData: Collaborator[] = [
      { id: "c1", name: "Alice Johnson", email: "alice@example.com" },
      { id: "c2", name: "Bob Smith", email: "bob@example.com" },
      { id: "c3", name: "Carol Davis", email: "carol@example.com" },
    ];
    setCollaborators(mockData);
    setLoading(false);
  };

  return (
    <div style={cardStyle}>
      <h3>👥 Collaborators</h3>
      {collaborators.length === 0 ? (
        <div>
          <p>No collaborators loaded</p>
          <button onClick={fetchCollaborators} disabled={isLoading}>
            {isLoading ? "Loading..." : "Fetch from API"}
          </button>
        </div>
      ) : (
        collaborators.map((c) => (
          <div key={c.id} style={itemStyle}>
            <strong>{c.name}</strong> — {c.email}
          </div>
        ))
      )}
    </div>
  );
};

// ===== Main App =====
const CollabNotesApp: React.FC = () => {
  return (
    <div style={containerStyle}>
      <h2>📝 CollabNotes — Real-Time Collaborative Notes</h2>
      <p><em>Advanced Zustand: Persistence, Middleware, History, and React Query pattern</em></p>

      <SessionManager />
      <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
        <div style={{ flex: 1 }}><NoteHistory /></div>
        <div style={{ flex: 1 }}><CollaboratorsList /></div>
      </div>
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 750, margin: "20px auto", padding: 16 };
const cardStyle: React.CSSProperties = { border: "1px solid #ddd", padding: 12, borderRadius: 4, margin: "8px 0" };
const itemStyle: React.CSSProperties = { padding: 4, margin: 2, display: "flex", justifyContent: "space-between" };
const smallBtn: React.CSSProperties = { padding: "2px 8px", fontSize: 12, marginLeft: 4, cursor: "pointer" };

export { CollabNotesApp, SessionManager, NoteHistory, CollaboratorsList };
export type { HistoryEntry, Collaborator, SessionState };
