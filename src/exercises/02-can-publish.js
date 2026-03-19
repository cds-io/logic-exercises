/**
 * Returns true when a blog post is ready to publish.
 *
 * The logic is correct but written as a negated disjunction. Refactor it
 * so the conditions read as a list of requirements.
 */

// ORIGINAL (read this, do not modify)
export function original({ hasTags, hasTitle, hasFatalError }) {
  return !((!hasTags) || (!hasTitle) || hasFatalError);
}

// YOUR REFACTOR: rewrite as positive requirements.
export function refactored({ hasTags, hasTitle, hasFatalError }) {
  throw new Error("Not implemented yet");
}
