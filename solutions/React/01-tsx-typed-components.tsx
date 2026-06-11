/**
 * Case Study 01: TSX & Typed Components
 * Smart Portfolio Dashboard
 *
 * Challenge:
 * 1. Create a `PortfolioSummary` functional component that:
 *    - Receives a typed array of assets (Asset[]) as props.
 *    - Renders the total value and average percentage change.
 * 2. Create an `AssetEditor` class component that:
 *    - Has typed state for name, symbol, value, and change.
 *    - Accepts a callback prop `onUpdate` (typed) to update an asset.
 *    - Resets the form after submission.
 */

import React, { useReducer, useState } from "react";

// ===== Types =====
interface Asset {
  name: string;
  symbol: string;
  value: number;
  change: number;
}

// ===== AssetCard Component (functional, typed props) =====
interface AssetCardProps {
  name: string;
  symbol: string;
  value: number;
  change: number;
  onRemove: (symbol: string) => void;
}

const AssetCard: React.FC<AssetCardProps> = ({ name, symbol, value, change, onRemove }) => (
  <div style={cardStyle}>
    <span>
      {name} ({symbol})
    </span>
    <span>${value.toFixed(2)}</span>
    <span style={{ color: change >= 0 ? "green" : "red" }}>
      {change > 0 ? "+" : ""}
      {change.toFixed(2)}%
    </span>
    <button onClick={() => onRemove(symbol)}>Remove</button>
  </div>
);

// ===== AssetList Component =====
interface AssetListProps {
  assets: Asset[];
  onRemove: (symbol: string) => void;
}

const AssetList: React.FC<AssetListProps> = ({ assets, onRemove }) => (
  <div>
    <h3>Asset List</h3>
    {assets.map((a) => (
      <AssetCard key={a.symbol} {...a} onRemove={onRemove} />
    ))}
  </div>
);

// ===== Portfolio State Management (useReducer) =====
interface PortfolioState {
  assets: Asset[];
}

type PortfolioAction =
  | { type: "add"; asset: Asset }
  | { type: "remove"; symbol: string };

function portfolioReducer(state: PortfolioState, action: PortfolioAction): PortfolioState {
  switch (action.type) {
    case "add":
      return { ...state, assets: [...state.assets, action.asset] };
    case "remove":
      return { ...state, assets: state.assets.filter((a) => a.symbol !== action.symbol) };
    default:
      return state;
  }
}

// ===== CHALLENGE 1: PortfolioSummary =====
interface PortfolioSummaryProps {
  assets: Asset[];
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ assets }) => {
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);
  const avgChange =
    assets.length > 0
      ? assets.reduce((sum, a) => sum + a.change, 0) / assets.length
      : 0;

  return (
    <div style={summaryStyle}>
      <h3>Portfolio Summary</h3>
      <p>Total Value: <strong>${totalValue.toFixed(2)}</strong></p>
      <p>Avg Change: <strong style={{ color: avgChange >= 0 ? "green" : "red" }}>
        {avgChange > 0 ? "+" : ""}{avgChange.toFixed(2)}%
      </strong></p>
      <p>Assets: {assets.length}</p>
    </div>
  );
};

// ===== CHALLENGE 2: AssetEditor (Class Component) =====
interface AssetEditorProps {
  onUpdate: (asset: Asset) => void;
}

interface AssetEditorState {
  name: string;
  symbol: string;
  value: string;
  change: string;
}

class AssetEditor extends React.Component<AssetEditorProps, AssetEditorState> {
  state: AssetEditorState = { name: "", symbol: "", value: "", change: "" };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value } as Pick<
      AssetEditorState,
      keyof AssetEditorState
    >);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, symbol, value, change } = this.state;
    if (!name || !symbol || !value || !change) return;

    this.props.onUpdate({
      name,
      symbol,
      value: parseFloat(value),
      change: parseFloat(change),
    });

    this.setState({ name: "", symbol: "", value: "", change: "" });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} style={formStyle}>
        <h3>Add / Edit Asset</h3>
        <input name="name" placeholder="Name" value={this.state.name} onChange={this.handleChange} />
        <input name="symbol" placeholder="Symbol" value={this.state.symbol} onChange={this.handleChange} />
        <input name="value" placeholder="Value" type="number" value={this.state.value} onChange={this.handleChange} />
        <input name="change" placeholder="Change %" type="number" value={this.state.change} onChange={this.handleChange} />
        <button type="submit">Update Asset</button>
      </form>
    );
  }
}

// ===== PortfolioDashboard: Combines everything =====
const initialAssets: Asset[] = [
  { name: "Apple Inc.", symbol: "AAPL", value: 175.50, change: 2.3 },
  { name: "Tesla Inc.", symbol: "TSLA", value: 245.80, change: -1.5 },
  { name: "Microsoft", symbol: "MSFT", value: 380.20, change: 0.8 },
];

const PortfolioDashboard: React.FC = () => {
  const [state, dispatch] = useReducer(portfolioReducer, { assets: initialAssets });

  const handleRemove = (symbol: string) => dispatch({ type: "remove", symbol });
  const handleUpdate = (asset: Asset) => dispatch({ type: "add", asset });

  return (
    <div style={dashboardStyle}>
      <h2>📊 Smart Portfolio Dashboard</h2>
      <PortfolioSummary assets={state.assets} />
      <div style={{ display: "flex", gap: 20 }}>
        <AssetList assets={state.assets} onRemove={handleRemove} />
        <AssetEditor onUpdate={handleUpdate} />
      </div>
    </div>
  );
};

// ===== Styles =====
const cardStyle: React.CSSProperties = {
  border: "1px solid #ddd", padding: 8, margin: 4, display: "flex", gap: 12, alignItems: "center",
};
const summaryStyle: React.CSSProperties = {
  border: "1px solid #4CAF50", padding: 12, margin: "8px 0", borderRadius: 4, background: "#f0fff0",
};
const formStyle: React.CSSProperties = {
  border: "1px solid #ccc", padding: 12, display: "flex", flexDirection: "column", gap: 8, maxWidth: 300,
};
const dashboardStyle: React.CSSProperties = {
  fontFamily: "Arial", maxWidth: 800, margin: "20px auto", padding: 16,
};

// Export for use
export { PortfolioDashboard, PortfolioSummary, AssetEditor, AssetList, AssetCard };
export type { Asset, AssetCardProps, AssetListProps, PortfolioSummaryProps, AssetEditorProps };
