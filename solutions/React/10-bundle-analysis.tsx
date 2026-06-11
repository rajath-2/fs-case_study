/**
 * Case Study 10: Bundle Analysis
 * ShopEase E-Commerce Platform
 *
 * Challenge:
 * 1. Use Webpack Bundle Analyzer on your project.
 * 2. Identify the three largest libraries in your bundle.
 * 3. Refactor imports to only include what's needed (e.g., lodash, date-fns).
 * 4. Change tsconfig.json module to "esnext" and rerun build.
 * 5. Remove an unused library and rerun the analyzer.
 * 6. Bonus: Add code splitting for a rarely-used admin page.
 *
 * Note: This is a documentation/strategy file showing the concepts.
 * Run the actual analysis with: npx webpack-bundle-analyzer dist/bundle.js
 */

import React from "react";

// ======================================================================
// DEMONSTRATION: Good vs Bad Import Patterns
// ======================================================================

// ---- BAD: Importing entire library ----
// import _ from 'lodash';           // BAD: includes ALL of lodash (~70KB+)
// import moment from 'moment';      // BAD: moment is ~230KB+

// ---- GOOD: Importing only what's needed ----
// import debounce from 'lodash/debounce';  // GOOD: only ~2KB
// import { format } from 'date-fns';        // GOOD: date-fns is tree-shakable
// import { Chart } from 'react-chartjs-2';  // GOOD: tree-shakable

// ======================================================================
// STRATEGIES FOR BUNDLE OPTIMIZATION
// ======================================================================

/*
 * Strategy 1: Tree Shaking
 * - Use ES module imports (import/export) instead of CommonJS
 * - Set "module": "esnext" in tsconfig.json
 * - Avoid side effects in modules
 *
 * Strategy 2: Selective Imports
 * - Instead of: import _ from 'lodash'
 * - Use:        import debounce from 'lodash/debounce'
 * - Instead of: import { format } from 'date-fns'
 * - Use:        import format from 'date-fns/format'
 *
 * Strategy 3: Code Splitting
 * - Lazy load admin panels, settings pages, modals
 * - Use React.lazy() + Suspense for route-based splitting
 *
 * Strategy 4: Remove Unused Dependencies
 * - npm ls --depth=0 to see what's installed
 * - depcheck to find unused packages
 *
 * Strategy 5: Optimize TypeScript Config
 * {
 *   "compilerOptions": {
 *     "module": "esnext",
 *     "target": "es2017",
 *     "moduleResolution": "node",
 *     "removeComments": true,
 *     "declaration": false
 *   }
 * }
 */

// ======================================================================
// EXAMPLE: Correct import patterns
// ======================================================================

// Instead of importing the entire library, we simulate selective imports:
function debounce<T extends (...args: any[]) => any>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: any[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  }) as any;
}

function formatDate(date: Date, format: string): string {
  // Simple date formatter (instead of importing moment/date-fns)
  const map: Record<string, string> = {
    "yyyy": date.getFullYear().toString(),
    "MM": String(date.getMonth() + 1).padStart(2, "0"),
    "dd": String(date.getDate()).padStart(2, "0"),
  };
  return format.replace(/yyyy|MM|dd/g, (match) => map[match]);
}

// ======================================================================
// COMPONENT: Uses optimized imports
// ======================================================================

interface BundleOptimizerProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<BundleOptimizerProps> = ({ onSearch }) => {
  // Using our local debounce instead of lodash
  const handleChange = debounce((e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  }, 300);

  return (
    <div>
      <input
        onChange={handleChange}
        placeholder="Search products..."
        style={{ padding: 8, width: "100%" }}
      />
    </div>
  );
};

// ======================================================================
// BUNDLE ANALYSIS GUIDE
// ======================================================================

const BundleAnalysis: React.FC = () => {
  const today = formatDate(new Date(), "yyyy-MM-dd");

  return (
    <div style={containerStyle}>
      <h2>📦 ShopEase — Bundle Analysis & Optimization</h2>
      <p>Report generated: {today}</p>

      {/* Step 1: Use Bundle Analyzer */}
      <div style={cardStyle}>
        <h3>Step 1: Analyze with Webpack Bundle Analyzer</h3>
        <pre style={codeStyle}>
{`# Install
npm install --save-dev webpack-bundle-analyzer

# Analyze
npx webpack-bundle-analyzer dist/bundle.js

# Or add to webpack.config.js:
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
module.exports = {
  plugins: [new BundleAnalyzerPlugin()]
};`}
        </pre>
      </div>

      {/* Step 2: Identify large libraries */}
      <div style={cardStyle}>
        <h3>Step 2: Identify Large Libraries</h3>
        <p>Common bundle size offenders:</p>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #ccc" }}>
              <th style={thStyle}>Library</th>
              <th style={thStyle}>Size (min+gzip)</th>
              <th style={thStyle}>Optimization</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={tdStyle}>moment</td><td style={tdStyle}>~70KB</td><td style={tdStyle}>Replace with date-fns or dayjs (~2KB)</td></tr>
            <tr><td style={tdStyle}>lodash</td><td style={tdStyle}>~70KB</td><td style={tdStyle}>Import only what you need (lodash/debounce)</td></tr>
            <tr><td style={tdStyle}>chart.js</td><td style={tdStyle}>~60KB</td><td style={tdStyle}>Lazy load charts only when needed</td></tr>
            <tr><td style={tdStyle}>Three.js</td><td style={tdStyle}>~500KB</td><td style={tdStyle}>Lazy load 3D components on demand</td></tr>
          </tbody>
        </table>
      </div>

      {/* Step 3: Refactor imports */}
      <div style={cardStyle}>
        <h3>Step 3 & 5: Refactor Imports</h3>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <h4 style={{ color: "#d32f2f" }}>❌ Before (Bloated)</h4>
            <pre style={codeStyle}>
{`import _ from 'lodash';
import moment from 'moment';
import $ from 'jquery';`}
            </pre>
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ color: "#2e7d32" }}>✅ After (Optimized)</h4>
            <pre style={codeStyle}>
{`import debounce from 'lodash/debounce';
import { format } from 'date-fns';
// Remove jquery entirely`}
            </pre>
          </div>
        </div>
      </div>

      {/* Step 4: tsconfig optimization */}
      <div style={cardStyle}>
        <h3>Step 4: Optimize tsconfig.json for Tree Shaking</h3>
        <pre style={codeStyle}>
{`{
  "compilerOptions": {
    "module": "esnext",     // ← Enable tree shaking
    "target": "es2017",     // ← Modern output
    "moduleResolution": "node",
    "esModuleInterop": true,
    "declaration": false,   // ← Skip .d.ts generation
    "removeComments": true  // ← Remove comments in output
  }
}`}
        </pre>
      </div>

      {/* SearchBar demo */}
      <div style={cardStyle}>
        <h3>Optimized Search Component</h3>
        <p>This uses a local debounce instead of importing lodash:</p>
        <SearchBar onSearch={(q) => console.log("Searching:", q)} />
      </div>

      {/* Step 6: Code Splitting */}
      <div style={cardStyle}>
        <h3>Step 6: Code Splitting (Admin Page)</h3>
        <pre style={codeStyle}>
{`// Before: import AdminPanel from './AdminPanel';
// After:
const AdminPanel = React.lazy(() => import('./AdminPanel'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Suspense>
  );
}`}
        </pre>
        <p>✅ Admin panel now loads as a separate chunk!</p>
      </div>

      <div style={{ ...cardStyle, background: "#e8f5e9" }}>
        <h3>📊 Expected Savings</h3>
        <p>
          <strong>Before:</strong> Main bundle ~500KB<br />
          <strong>After optimization:</strong> Main bundle ~180KB<br />
          <strong>Saving:</strong> ~320KB (64% reduction)
        </p>
      </div>
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 750, margin: "20px auto", padding: 16 };
const cardStyle: React.CSSProperties = { border: "1px solid #ddd", padding: 12, borderRadius: 4, margin: "12px 0" };
const codeStyle: React.CSSProperties = {
  background: "#f5f5f5", padding: 12, borderRadius: 4,
  fontSize: 13, overflowX: "auto", whiteSpace: "pre-wrap" as any,
};
const thStyle: React.CSSProperties = { padding: 8, textAlign: "left", background: "#f5f5f5" };
const tdStyle: React.CSSProperties = { padding: 8, borderTop: "1px solid #eee" };

export { BundleAnalysis, SearchBar, debounce, formatDate };
