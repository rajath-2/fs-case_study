/**
 * Case Study 04: State Management in React (Context + Zustand)
 * TaskFlow Project Management
 *
 * Challenge:
 * 1. Create a Zustand store for notifications:
 *    - Each notification has id, message, type ('info'|'error'|'success'),
 *      and read: boolean.
 *    - Add actions: addNotification, markAsRead, clearNotifications.
 * 2. Use the store in a NotificationList component to display
 *    unread notifications and mark them as read.
 */

import React, { createContext, useContext, useState } from "react";

// ======================================================================
// PART 1: Context Provider (Theme)
// ======================================================================
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};

// ======================================================================
// PART 2: Zustand Store for Tasks (simulated)
// ======================================================================
// In a real app: import { create } from 'zustand';

// Simulated Zustand-like store
interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface TaskStore {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
}

// Simulated zustand create function
function createStore<T extends Record<string, any>>(initializer: (set: Function, get: Function) => T) {
  let state: T = {} as T;
  const listeners: Set<() => void> = new Set();

  const set = (partial: Partial<T> | ((state: T) => Partial<T>)) => {
    const next = typeof partial === "function" ? (partial as (s: T) => Partial<T>)(state) : partial;
    state = { ...state, ...next };
    listeners.forEach((l) => l());
  };

  const get = () => state;

  state = initializer(set, get);

  return (selector?: (state: T) => any): any => {
    // Simplified: just return the full state for demo
    return state;
  };
}

// Task store
const useTaskStore = createStore<TaskStore>((set) => ({
  tasks: [
    { id: "1", title: "Design homepage", completed: false },
    { id: "2", title: "Implement login", completed: true },
    { id: "3", title: "Write API docs", completed: false },
  ],
  addTask: (title: string) =>
    set((state: TaskStore) => ({
      tasks: [...state.tasks, { id: Date.now().toString(), title, completed: false }],
    })),
  toggleTask: (id: string) =>
    set((state: TaskStore) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    })),
}));

// ======================================================================
// CHALLENGE: Zustand Notification Store
// ======================================================================
type NotificationType = "info" | "error" | "success";

interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  read: boolean;
}

interface NotificationStore {
  notifications: Notification[];
  addNotification: (message: string, type: NotificationType) => void;
  markAsRead: (id: string) => void;
  clearNotifications: () => void;
}

// Simulated zustand store for notifications
let notificationState: NotificationStore = {} as NotificationStore;
const notificationListeners: Set<() => void> = new Set();
const notifSet = (partial: Partial<NotificationStore>) => {
  notificationState = { ...notificationState, ...partial };
  notificationListeners.forEach((l) => l());
};

notificationState = {
  notifications: [
    { id: "n1", message: "Task 'Design homepage' is due soon", type: "info", read: false },
    { id: "n2", message: "API docs published successfully", type: "success", read: false },
    { id: "n3", message: "Login module has an error", type: "error", read: true },
  ] as Notification[],
  addNotification(message, type) {
    notifSet({
      notifications: [
        ...notificationState.notifications,
        { id: `n${Date.now()}`, message, type, read: false },
      ],
    });
  },
  markAsRead(id) {
    notifSet({
      notifications: notificationState.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    });
  },
  clearNotifications() {
    notifSet({ notifications: [] });
  },
};

const useNotificationStore = () => notificationState;

// ======================================================================
// CHALLENGE: NotificationList Component
// ======================================================================
const NotificationList: React.FC = () => {
  const { notifications, markAsRead, clearNotifications } = useNotificationStore();
  const unread = notifications.filter((n) => !n.read);

  return (
    <div style={notifContainerStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>🔔 Notifications ({unread.length} unread)</h3>
        <button onClick={clearNotifications} style={clearBtnStyle}>Clear All</button>
      </div>

      {notifications.length === 0 && <p>No notifications</p>}

      {notifications.map((n) => (
        <div
          key={n.id}
          style={{
            ...notifItemStyle,
            background: n.read ? "#f9f9f9" : getNotifBg(n.type),
            opacity: n.read ? 0.7 : 1,
          }}
          onClick={() => !n.read && markAsRead(n.id)}
        >
          <span>{n.message}</span>
          <span style={{ fontSize: 12, color: "#666" }}>{n.read ? "✓ Read" : "● New"}</span>
        </div>
      ))}
    </div>
  );
};

function getNotifBg(type: NotificationType): string {
  switch (type) {
    case "info": return "#e3f2fd";
    case "error": return "#ffebee";
    case "success": return "#e8f5e9";
  }
}

// ======================================================================
// TaskFlow App
// ======================================================================
const TaskFlowApp: React.FC = () => {
  const [taskTitle, setTaskTitle] = React.useState("");

  // Wrap in ThemeProvider for context demo
  return (
    <ThemeProvider>
      <TaskFlowContent taskTitle={taskTitle} setTaskTitle={setTaskTitle} />
    </ThemeProvider>
  );
};

const TaskFlowContent: React.FC<{ taskTitle: string; setTaskTitle: (t: string) => void }> = ({
  taskTitle,
  setTaskTitle,
}) => {
  const { theme, toggleTheme } = useTheme();
  const taskStore = useTaskStore() as TaskStore;

  return (
    <div
      style={{
        ...containerStyle,
        background: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h2>📋 TaskFlow Project Management</h2>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <hr />

      <div>
        <h3>Tasks</h3>
        <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
          <input
            placeholder="New task title"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
          <button
            onClick={() => {
              if (taskTitle.trim()) {
                taskStore.addTask(taskTitle);
                setTaskTitle("");
              }
            }}
          >
            Add Task
          </button>
        </div>
        {taskStore.tasks.map((task) => (
          <div key={task.id} style={taskItemStyle}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => taskStore.toggleTask(task.id)}
              />
              <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                {task.title}
              </span>
            </label>
          </div>
        ))}
      </div>

      <hr />

      {/* CHALLENGE: Notification List */}
      <NotificationList />
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 700, margin: "20px auto", padding: 16, borderRadius: 8, transition: "all 0.3s" };
const taskItemStyle: React.CSSProperties = { padding: 4, margin: 2 };
const notifContainerStyle: React.CSSProperties = { border: "1px solid #ddd", borderRadius: 4, padding: 12, marginTop: 12 };
const notifItemStyle: React.CSSProperties = { padding: 8, margin: 4, borderRadius: 4, cursor: "pointer", display: "flex", justifyContent: "space-between" };
const clearBtnStyle: React.CSSProperties = { padding: "4px 8px", fontSize: 12, cursor: "pointer" };

export { TaskFlowApp, NotificationList, ThemeProvider, useTheme };
export type { Notification, NotificationType };
