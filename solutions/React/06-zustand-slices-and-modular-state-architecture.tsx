/**
 * Case Study 06: Zustand Slices & Modular State Architecture
 * DesignHub — Real-Time Collaborative Design
 *
 * Challenge:
 * 1. Create a `notificationsSlice`:
 *    - Fields: notifications: { id: string; message: string; read: boolean }[]
 *    - Actions: addNotification, markAsRead, clearNotifications
 * 2. Add the slice to the main store.
 * 3. Build a NotificationsPanel component that displays unread notifications
 *    and lets users mark them as read.
 */

import React, { useState } from "react";

// ======================================================================
// Type definitions for slices
// ======================================================================

interface User {
  id: string;
  name: string;
}

// ---- User Slice ----
interface UserSlice {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
}

// ---- File Slice ----
interface File {
  id: string;
  name: string;
  content: string;
}

interface FileSlice {
  files: File[];
  addFile: (file: File) => void;
  updateFile: (id: string, content: string) => void;
}

// ---- CHALLENGE: Notification Slice ----
interface Notification {
  id: string;
  message: string;
  read: boolean;
}

interface NotificationSlice {
  notifications: Notification[];
  addNotification: (message: string) => void;
  markAsRead: (id: string) => void;
  clearNotifications: () => void;
}

// ---- Combined Store Type ----
type DesignHubStore = UserSlice & FileSlice & NotificationSlice;

// ======================================================================
// Slice Factory Functions
// ======================================================================

function createUserSlice(set: (partial: Partial<DesignHubStore>) => void): UserSlice {
  return {
    user: null,
    setUser: (user) => set({ user }),
    clearUser: () => set({ user: null }),
  };
}

function createFileSlice(set: (partial: Partial<DesignHubStore>) => void): FileSlice {
  return {
    files: [],
    addFile: (file) =>
      set({ files: [...(globalStore?.files || []), file] }),
    updateFile: (id, content) => {
      const updatedFiles = (globalStore?.files || []).map((f) =>
        f.id === id ? { ...f, content } : f
      );
      set({ files: updatedFiles });
    },
  };
}

// CHALLENGE: Notification Slice
function createNotificationSlice(set: (partial: Partial<DesignHubStore>) => void): NotificationSlice {
  return {
    notifications: [],
    addNotification: (message) => {
      const newNotif: Notification = {
        id: `notif-${Date.now()}`,
        message,
        read: false,
      };
      set({
        notifications: [...(globalStore?.notifications || []), newNotif],
      });
    },
    markAsRead: (id) => {
      const updated = (globalStore?.notifications || []).map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      set({ notifications: updated });
    },
    clearNotifications: () => set({ notifications: [] }),
  };
}

// ======================================================================
// Simple global store (simulating Zustand)
// ======================================================================
let globalStore: DesignHubStore | null = null;

function createDesignHubStore(): DesignHubStore {
  const set = (partial: Partial<DesignHubStore>) => {
    globalStore = { ...globalStore!, ...partial };
  };

  const store: DesignHubStore = {
    ...createUserSlice(set),
    ...createFileSlice(set),
    ...createNotificationSlice(set),
  };

  globalStore = store;
  return store;
}

const useDesignHubStore = (): DesignHubStore => {
  if (!globalStore) createDesignHubStore();
  return globalStore!;
};

// ======================================================================
// Components
// ======================================================================

// ---- User Profile ----
const UserProfile: React.FC = () => {
  const { user, setUser, clearUser } = useDesignHubStore();

  if (!user) {
    return (
      <div style={cardStyle}>
        <p>Not logged in</p>
        <button onClick={() => setUser({ id: "u1", name: "Alex Designer" })}>Login</button>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <p>👤 <strong>{user.name}</strong></p>
      <button onClick={clearUser}>Logout</button>
    </div>
  );
};

// ---- File List ----
const FileList: React.FC = () => {
  const { files, addFile } = useDesignHubStore();
  const [name, setName] = useState("");

  return (
    <div style={cardStyle}>
      <h3>📁 Files</h3>
      <div style={{ display: "flex", gap: 4 }}>
        <input placeholder="File name" value={name} onChange={(e) => setName(e.target.value)} />
        <button
          onClick={() => {
            if (name.trim()) {
              addFile({ id: `f${Date.now()}`, name, content: "" });
              setName("");
            }
          }}
        >
          Add File
        </button>
      </div>
      {files.map((f) => (
        <div key={f.id} style={itemStyle}>
          📄 {f.name}
        </div>
      ))}
      {files.length === 0 && <p>No files yet</p>}
    </div>
  );
};

// ---- CHALLENGE: Notifications Panel ----
const NotificationsPanel: React.FC = () => {
  const { notifications, addNotification, markAsRead, clearNotifications } = useDesignHubStore();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div style={{ ...cardStyle, borderLeft: "4px solid #FF9800" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>🔔 Notifications ({unreadCount} unread)</h3>
        <div style={{ display: "flex", gap: 4 }}>
          <button
            onClick={() => addNotification("New design comment added")}
            style={smallBtnStyle}
          >
            + Add
          </button>
          <button onClick={clearNotifications} style={smallBtnStyle}>Clear</button>
        </div>
      </div>

      {notifications.length === 0 && <p>No notifications</p>}

      {notifications.map((n) => (
        <div
          key={n.id}
          style={{
            ...notifItemStyle,
            background: n.read ? "#f5f5f5" : "#e3f2fd",
            cursor: n.read ? "default" : "pointer",
          }}
          onClick={() => !n.read && markAsRead(n.id)}
        >
          <span>{n.message}</span>
          <span style={{ fontSize: 12 }}>{n.read ? "✓ Read" : "● New"}</span>
        </div>
      ))}
    </div>
  );
};

// ---- Main DesignHub App ----
const DesignHubApp: React.FC = () => {
  return (
    <div style={containerStyle}>
      <h2>🎨 DesignHub — Collaborative Design Platform</h2>
      <p><em>Modular state with Zustand slices pattern</em></p>

      <UserProfile />

      <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
        <div style={{ flex: 1 }}>
          <FileList />
        </div>
        <div style={{ flex: 1 }}>
          <NotificationsPanel />
        </div>
      </div>
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 700, margin: "20px auto", padding: 16 };
const cardStyle: React.CSSProperties = { border: "1px solid #ddd", padding: 12, borderRadius: 4, margin: "8px 0" };
const itemStyle: React.CSSProperties = { padding: 4, margin: 2 };
const notifItemStyle: React.CSSProperties = { padding: 6, margin: 4, borderRadius: 4, display: "flex", justifyContent: "space-between" };
const smallBtnStyle: React.CSSProperties = { padding: "2px 8px", fontSize: 12, cursor: "pointer" };

export { DesignHubApp, NotificationsPanel };
export type { Notification, NotificationSlice, UserSlice, FileSlice };
