/**
 * Returns true when a failed request should be retried.
 *
 * The original author used XOR (via !==) to avoid retrying when both
 * error conditions fire at once. The logic is correct but the intent
 * is obscured by the !== operator on two booleans.
 *
 * This one is different from the other exercises: there may not be an
 * algebraic simplification. Build the truth table and see for yourself.
 * If you can't reduce it, ask what else you can do to make the code
 * communicate its intent.
 */

// ORIGINAL (read this, do not modify)
export function original({ isTimeout, isServerError, hasRetries }) {
  return (isTimeout !== isServerError) && hasRetries;
}

// YOUR REFACTOR: make the intent clearer.
export function refactored({ isTimeout, isServerError, hasRetries }) {
  throw new Error("Not implemented yet");
}
