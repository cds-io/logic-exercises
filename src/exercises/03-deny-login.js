/**
 * Returns true when a login attempt should be denied.
 *
 * The logic is correct but the negated conjunction hides the individual
 * failure modes. Refactor it so each denial reason is visible.
 */

// ORIGINAL (read this, do not modify)
export function original({ isActive, hasPassword }) {
  return !(isActive && hasPassword);
}

// YOUR REFACTOR: rewrite so the individual failure modes are visible.
export function refactored({ isActive, hasPassword }) {
  throw new Error("Not implemented yet");
}
