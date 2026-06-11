/**
 * Case Study 08: Memoization in React
 * StreamVision Video Dashboard
 *
 * Challenge:
 * 1. Create a `TagList` component that:
 *    - Receives a list of tags and a filter string.
 *    - Uses useMemo to compute the filtered list.
 *    - Is wrapped in React.memo to avoid unnecessary re-renders.
 * 2. Create a `TagInput` component that:
 *    - Accepts a memoized onAddTag callback via useCallback.
 *    - Only re-renders when the callback or input value changes.
 * 3. Show how changing unrelated state does NOT re-render memoized components.
 */

import React, { useState, useMemo, useCallback } from "react";

// ======================================================================
// Types
// ======================================================================
interface Tag {
  id: string;
  label: string;
}

// ======================================================================
// CHALLENGE 1: TagList (React.memo + useMemo)
// ======================================================================
interface TagListProps {
  tags: Tag[];
  filter: string;
}

const TagList: React.FC<TagListProps> = React.memo(({ tags, filter }) => {
  const filteredTags = useMemo(() => {
    console.log("  [TagList] Computing filtered tags...");
    if (!filter) return tags;
    return tags.filter((t) => t.label.toLowerCase().includes(filter.toLowerCase()));
  }, [tags, filter]);

  console.log("  [TagList] Rendering...");

  return (
    <div style={tagListStyle}>
      <h4>Filtered Tags ({filteredTags.length})</h4>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {filteredTags.map((tag) => (
          <span key={tag.id} style={tagStyle}>
            {tag.label}
          </span>
        ))}
      </div>
      {filteredTags.length === 0 && <p>No matching tags</p>}
    </div>
  );
});

// ======================================================================
// CHALLENGE 2: TagInput (useCallback)
// ======================================================================
interface TagInputProps {
  onAddTag: (label: string) => void;
}

const TagInput: React.FC<TagInputProps> = React.memo(({ onAddTag }) => {
  const [value, setValue] = useState("");

  console.log("  [TagInput] Rendering...");

  const handleAdd = () => {
    if (value.trim()) {
      onAddTag(value.trim());
      setValue("");
    }
  };

  return (
    <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
      <input
        placeholder="Add a tag..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ flex: 1, padding: 8 }}
      />
      <button onClick={handleAdd} style={{ padding: "8px 16px" }}>
        Add Tag
      </button>
    </div>
  );
});

// ======================================================================
// CHALLENGE 3: Dashboard — show memoization in action
// ======================================================================
const StreamVisionDashboard: React.FC = () => {
  const [tags, setTags] = useState<Tag[]>([
    { id: "t1", label: "sports" },
    { id: "t2", label: "news" },
    { id: "t3", label: "entertainment" },
    { id: "t4", label: "technology" },
    { id: "t5", label: "music" },
    { id: "t6", label: "gaming" },
  ]);

  const [filter, setFilter] = useState("");
  const [unrelatedCounter, setUnrelatedCounter] = useState(0);

  // useCallback: memoized so TagInput doesn't re-render on every parent render
  const handleAddTag = useCallback((label: string) => {
    setTags((prev) => [...prev, { id: `t${Date.now()}`, label }]);
  }, []);

  console.log("\n[Dashboard] Rendering...");

  return (
    <div style={containerStyle}>
      <h2>📺 StreamVision — Memoization Demo</h2>

      {/* Unrelated state change — should NOT re-render TagList or TagInput */}
      <div style={cardStyle}>
        <h3>Unrelated State</h3>
        <p>
          Clicking this button changes state that <em>neither</em> TagList nor TagInput uses.
          They should <strong>NOT</strong> re-render.
        </p>
        <button onClick={() => setUnrelatedCounter((c) => c + 1)}>
          Clicked {unrelatedCounter} times
        </button>
      </div>

      <hr />

      <div style={cardStyle}>
        <h3>🏷️ Tags Manager</h3>

        {/* TagInput — memoized, won't re-render on counter change */}
        <TagInput onAddTag={handleAddTag} />

        {/* Filter input (affects TagList) */}
        <input
          placeholder="Filter tags..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 8 }}
        />

        {/* TagList — memoized + useMemo */}
        <TagList tags={tags} filter={filter} />
      </div>

      <div style={cardStyle}>
        <h3>Performance Notes</h3>
        <ul>
          <li><strong>TagList</strong> uses <code>React.memo</code> + <code>useMemo</code> to avoid recomputing filtered list</li>
          <li><strong>TagInput</strong> uses <code>React.memo</code> + stable callback via <code>useCallback</code></li>
          <li>Check console to see what re-renders when you click the counter!</li>
        </ul>
      </div>
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 650, margin: "20px auto", padding: 16 };
const cardStyle: React.CSSProperties = { border: "1px solid #ddd", padding: 12, borderRadius: 4, margin: "8px 0" };
const tagListStyle: React.CSSProperties = { marginTop: 8 };
const tagStyle: React.CSSProperties = {
  display: "inline-block",
  background: "#e3f2fd",
  padding: "4px 8px",
  borderRadius: 12,
  fontSize: 13,
  margin: 2,
};

export { StreamVisionDashboard, TagList, TagInput };
export type { Tag };
