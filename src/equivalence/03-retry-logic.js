/**
 * The original uses XOR (via !==) to retry on exactly one error type.
 * Someone proposed simplifying to OR.
 *
 * Predicates:  T = isTimeout,  E = isServerError,  R = hasRetries
 *
 * Build the truth table for each function. For each one, list the rows
 * (by number) where the function returns true.
 *
 *   row 0: T=false  E=false  R=false
 *   row 1: T=false  E=false  R=true
 *   row 2: T=false  E=true   R=false
 *   row 3: T=false  E=true   R=true
 *   row 4: T=true   E=false  R=false
 *   row 5: T=true   E=false  R=true
 *   row 6: T=true   E=true   R=false
 *   row 7: T=true   E=true   R=true
 */

export const predicates = ["T", "E", "R"];

export function original({ T, E, R }) {
  return (T !== E) && R;
}

export function refactored({ T, E, R }) {
  return (T || E) && R;
}

// YOUR WORK: which rows return true?
export const originalTrueRows = [];
export const refactoredTrueRows = [];
