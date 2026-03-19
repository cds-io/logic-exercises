/**
 * Someone proposed collapsing these two branches into a single expression.
 *
 * Predicates:  P = isPrivileged,  G = hasEditGrant,  S = isSuspended
 *
 * Build the truth table for each function. For each one, list the rows
 * (by number) where the function returns true.
 *
 *   row 0: P=false  G=false  S=false
 *   row 1: P=false  G=false  S=true
 *   row 2: P=false  G=true   S=false
 *   row 3: P=false  G=true   S=true
 *   row 4: P=true   G=false  S=false
 *   row 5: P=true   G=false  S=true
 *   row 6: P=true   G=true   S=false
 *   row 7: P=true   G=true   S=true
 */

export const predicates = ["P", "G", "S"];

export function original({ P, G, S }) {
  if (P) return true;
  if (G && !S) return true;
  return false;
}

export function refactored({ P, G, S }) {
  return (P || G) && !S;
}

// YOUR WORK: which rows return true?
export const originalTrueRows = [];
export const refactoredTrueRows = [];
