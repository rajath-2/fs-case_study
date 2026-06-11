/**
 * Case Study 02: TSX & Typed Components — Mastering Type Safety
 * Secure Banking Dashboard
 *
 * Challenge: BudgetTracker
 * - Tracks income and expenses in different currencies.
 * - Shows net balance in a selected currency.
 * - Uses useReducer for state management.
 * - Implements type-safe props for currency conversion rates.
 * - Define interfaces for IncomeEntry and ExpenseEntry.
 * - Create a reducer with addIncome and addExpense actions.
 * - Prevent negative balances through type-safe checks.
 */

import React, { useReducer } from "react";

// ===== Types =====
type Currency = "USD" | "EUR" | "GBP";

interface IncomeEntry {
  id: string;
  description: string;
  amount: number;
  currency: Currency;
  date: Date;
}

interface ExpenseEntry {
  id: string;
  description: string;
  amount: number;
  currency: Currency;
  date: Date;
}

type BudgetAction =
  | { type: "addIncome"; payload: IncomeEntry }
  | { type: "addExpense"; payload: ExpenseEntry };

interface BudgetState {
  incomes: IncomeEntry[];
  expenses: ExpenseEntry[];
}

// ===== Conversion rates (type-safe) =====
interface ConversionRates {
  [key: string]: number;
}

const defaultRates: ConversionRates = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
};

// ===== Reducer with negative balance prevention =====
function budgetReducer(state: BudgetState, action: BudgetAction): BudgetState {
  switch (action.type) {
    case "addIncome":
      return { ...state, incomes: [...state.incomes, action.payload] };
    case "addExpense": {
      // Convert all expenses to base currency (USD)
      const totalIncomeUSD = state.incomes.reduce(
        (sum, inc) => sum + inc.amount / defaultRates[inc.currency],
        0
      );
      const totalExpenseUSD = state.expenses.reduce(
        (sum, exp) => sum + exp.amount / defaultRates[exp.currency],
        0
      );
      const newExpenseUSD = action.payload.amount / defaultRates[action.payload.currency];

      // Prevent negative balance
      if (totalIncomeUSD - totalExpenseUSD - newExpenseUSD < 0) {
        console.warn("⚠️ Cannot add expense: insufficient balance!");
        return state; // Return unchanged state
      }

      return { ...state, expenses: [...state.expenses, action.payload] };
    }
    default:
      return state;
  }
}

// ===== BudgetTracker Props =====
interface BudgetTrackerProps {
  rates?: ConversionRates;
  baseCurrency?: Currency;
}

// ===== Helper to generate IDs =====
let nextId = 1;
const genId = () => `txn_${nextId++}`;

// ===== BudgetTracker Component =====
const BudgetTracker: React.FC<BudgetTrackerProps> = ({
  rates = defaultRates,
  baseCurrency = "USD",
}) => {
  const [state, dispatch] = useReducer(budgetReducer, { incomes: [], expenses: [] });
  const [description, setDesc] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [currency, setCurrency] = React.useState<Currency>("USD");

  // Calculate balances
  const totalIncomeUSD = state.incomes.reduce(
    (sum, inc) => sum + inc.amount / rates[inc.currency],
    0
  );
  const totalExpenseUSD = state.expenses.reduce(
    (sum, exp) => sum + exp.amount / rates[exp.currency],
    0
  );
  const netBalanceUSD = totalIncomeUSD - totalExpenseUSD;

  const handleAddIncome = () => {
    if (!description || !amount) return;
    dispatch({
      type: "addIncome",
      payload: {
        id: genId(),
        description,
        amount: parseFloat(amount),
        currency,
        date: new Date(),
      },
    });
    setDesc("");
    setAmount("");
  };

  const handleAddExpense = () => {
    if (!description || !amount) return;
    const prevLen = state.expenses.length;
    dispatch({
      type: "addExpense",
      payload: {
        id: genId(),
        description,
        amount: parseFloat(amount),
        currency,
        date: new Date(),
      },
    });
    setDesc("");
    setAmount("");
    // If expense was rejected (balance check failed), alert
  };

  return (
    <div style={containerStyle}>
      <h2>💰 Budget Tracker</h2>

      <div style={summaryStyle}>
        <p>Total Income: <strong>${totalIncomeUSD.toFixed(2)} USD</strong></p>
        <p>Total Expenses: <strong>${totalExpenseUSD.toFixed(2)} USD</strong></p>
        <p>Net Balance: <strong style={{ color: netBalanceUSD >= 0 ? "green" : "red" }}>
          ${netBalanceUSD.toFixed(2)} USD
        </strong></p>
      </div>

      <div style={formStyle}>
        <h3>Add Transaction</h3>
        <input placeholder="Description" value={description} onChange={(e) => setDesc(e.target.value)} />
        <input placeholder="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={handleAddIncome} style={{ background: "#4CAF50", color: "white" }}>+ Income</button>
          <button onClick={handleAddExpense} style={{ background: "#f44336", color: "white" }}>- Expense</button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        <div>
          <h4>Incomes</h4>
          {state.incomes.length === 0 && <p>No incomes yet</p>}
          {state.incomes.map((inc) => (
            <div key={inc.id} style={entryStyle}>
              <span>{inc.description}</span>
              <span style={{ color: "green" }}>+{inc.amount} {inc.currency}</span>
            </div>
          ))}
        </div>
        <div>
          <h4>Expenses</h4>
          {state.expenses.length === 0 && <p>No expenses yet</p>}
          {state.expenses.map((exp) => (
            <div key={exp.id} style={entryStyle}>
              <span>{exp.description}</span>
              <span style={{ color: "red" }}>-{exp.amount} {exp.currency}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 700, margin: "20px auto", padding: 16 };
const summaryStyle: React.CSSProperties = { border: "1px solid #4CAF50", padding: 12, borderRadius: 4, background: "#f0fff0", marginBottom: 12 };
const formStyle: React.CSSProperties = { border: "1px solid #ccc", padding: 12, display: "flex", flexDirection: "column", gap: 8, maxWidth: 350, marginBottom: 12 };
const entryStyle: React.CSSProperties = { display: "flex", justifyContent: "space-between", padding: 4, borderBottom: "1px solid #eee" };

export { BudgetTracker };
export type { IncomeEntry, ExpenseEntry, BudgetTrackerProps, Currency, ConversionRates };
