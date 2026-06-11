/**
 * Case Study 05: Testing & Debugging React Apps with TypeScript
 * NewsFleet Real-Time Newsroom Dashboard
 *
 * Challenge:
 * 1. Write a test for a `CommentBox` component that:
 *    - Renders an input and a "Post" button.
 *    - Calls a provided `onPost` callback with the input value when clicked.
 *    - Clears the input after posting.
 * 2. Add a lint rule that forbids `console.log` in production code.
 * 3. Debug a failing test scenario.
 *
 * Note: This file demonstrates the component to be tested and the test specs.
 * In a real project, run tests with: npx jest
 */

import React, { useState } from "react";

// ======================================================================
// Components to be tested
// ======================================================================

// ---- ArticleCard ----
interface ArticleCardProps {
  title: string;
  author: string;
  onApprove: () => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ title, author, onApprove }) => (
  <div style={cardStyle}>
    <h3>{title}</h3>
    <p>By {author}</p>
    <button onClick={onApprove} data-testid="approve-btn">Approve</button>
  </div>
);

// ---- useApproval hook ----
function useApproval() {
  const [approved, setApproved] = useState(false);
  const approve = () => setApproved(true);
  return { approved, approve };
}

// ---- ArticleApproval ----
const ArticleApproval: React.FC<{ article: { title: string; author: string } }> = ({
  article,
}) => {
  const { approved, approve } = useApproval();
  return (
    <div>
      <ArticleCard title={article.title} author={article.author} onApprove={approve} />
      {approved && <span data-testid="approved-msg">Approved!</span>}
    </div>
  );
};

// ======================================================================
// CHALLENGE 1: CommentBox Component
// ======================================================================
interface CommentBoxProps {
  onPost: (comment: string) => void;
}

const CommentBox: React.FC<CommentBoxProps> = ({ onPost }) => {
  const [input, setInput] = useState("");

  const handlePost = () => {
    if (input.trim()) {
      onPost(input.trim());
      setInput(""); // Clear input after posting
    }
  };

  return (
    <div style={commentBoxStyle}>
      <input
        data-testid="comment-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write a comment..."
        style={{ flex: 1, padding: 8 }}
      />
      <button data-testid="post-btn" onClick={handlePost} style={{ padding: "8px 16px" }}>
        Post
      </button>
    </div>
  );
};

// ======================================================================
// TEST SPECIFICATIONS (for Jest)
// These would go in __tests__/CommentBox.test.tsx
// ======================================================================

/*
 * // __tests__/CommentBox.test.tsx
 * import React from 'react';
 * import { render, screen, fireEvent } from '@testing-library/react';
 * import { CommentBox } from '../components/CommentBox';
 *
 * test('renders input and Post button', () => {
 *   render(<CommentBox onPost={() => {}} />);
 *   expect(screen.getByTestId('comment-input')).toBeInTheDocument();
 *   expect(screen.getByTestId('post-btn')).toBeInTheDocument();
 * });
 *
 * test('calls onPost with input value when Post is clicked', () => {
 *   const mockOnPost = jest.fn();
 *   render(<CommentBox onPost={mockOnPost} />);
 *
 *   const input = screen.getByTestId('comment-input');
 *   fireEvent.change(input, { target: { value: 'Great article!' } });
 *   fireEvent.click(screen.getByTestId('post-btn'));
 *
 *   expect(mockOnPost).toHaveBeenCalledWith('Great article!');
 * });
 *
 * test('clears input after posting', () => {
 *   render(<CommentBox onPost={() => {}} />);
 *
 *   const input = screen.getByTestId('comment-input') as HTMLInputElement;
 *   fireEvent.change(input, { target: { value: 'Nice work!' } });
 *   fireEvent.click(screen.getByTestId('post-btn'));
 *
 *   expect(input.value).toBe('');
 * });
 *
 * // ---- ArticleApproval Tests ----
 * test('shows Approved! after clicking approve', () => {
 *   render(<ArticleApproval article={{ title: 'Breaking News', author: 'Jane Doe' }} />);
 *   fireEvent.click(screen.getByTestId('approve-btn'));
 *   expect(screen.getByTestId('approved-msg')).toBeInTheDocument();
 * });
 *
 * // ---- useApproval Hook Test ----
 * test('approves correctly', () => {
 *   const { result } = renderHook(() => useApproval());
 *   expect(result.current.approved).toBe(false);
 *   act(() => result.current.approve());
 *   expect(result.current.approved).toBe(true);
 * });
 */

// ======================================================================
// CHALLENGE 3: Debug a failing test
// ======================================================================

/*
 * Scenario: The test expects "Approved!" to appear, but it doesn't.
 *
 * Possible causes:
 * 1. The onApprove callback might not be calling setApproved(true)
 * 2. The button might have the wrong test-id
 * 3. The state update might not trigger a re-render
 * 4. The component might not be receiving the correct article prop
 *
 * Debugging approach:
 * - Check the useApproval hook with renderHook
 * - Add console.log or use React DevTools to inspect state
 * - Verify the button click handler is firing
 * - Check if the test is awaiting the state update properly
 */

// ======================================================================
// NewsFleet App
// ======================================================================
const NewsFleetApp: React.FC = () => {
  const [comments, setComments] = useState<string[]>([]);

  const handlePost = (comment: string) => {
    setComments((prev) => [...prev, comment]);
  };

  return (
    <div style={containerStyle}>
      <h2>📰 NewsFleet Dashboard</h2>

      <ArticleApproval article={{ title: "Breaking: Market Hits All-Time High", author: "John Smith" }} />

      <hr />

      <h3>Live Comments</h3>
      <CommentBox onPost={handlePost} />
      <div style={{ marginTop: 12 }}>
        {comments.map((c, i) => (
          <div key={i} style={commentStyle}>
            <strong>User:</strong> {c}
          </div>
        ))}
        {comments.length === 0 && <p>No comments yet. Be the first!</p>}
      </div>
    </div>
  );
};

// ===== Styles =====
const containerStyle: React.CSSProperties = { fontFamily: "Arial", maxWidth: 600, margin: "20px auto", padding: 16 };
const cardStyle: React.CSSProperties = { border: "1px solid #ddd", padding: 12, borderRadius: 4, margin: 8 };
const commentBoxStyle: React.CSSProperties = { display: "flex", gap: 8, alignItems: "center" };
const commentStyle: React.CSSProperties = { padding: 6, margin: 4, borderBottom: "1px solid #eee" };

export { NewsFleetApp, ArticleCard, ArticleApproval, CommentBox, useApproval };
export type { ArticleCardProps, CommentBoxProps };
