/**
 * Someone rewrote this using the distributive law:
 *   A || (B && C)  became  (A || B) && (A || C)
 *
 * Predicates:  A = isRepoAdmin,  C = ciPasses,  B = hasBlockingReviews
 *
 * Build the truth table for each function. For each one, list the rows
 * (by number) where the function returns true.
 *
 *   row 0: A=false  C=false  B=false
 *   row 1: A=false  C=false  B=true
 *   row 2: A=false  C=true   B=false
 *   row 3: A=false  C=true   B=true
 *   row 4: A=true   C=false  B=false
 *   row 5: A=true   C=false  B=true
 *   row 6: A=true   C=true   B=false
 *   row 7: A=true   C=true   B=true
 */

export const predicates = ["A", "C", "B"];

export function original({ A, C, B }) {
  if (A) return true;
  return C && !B;
}

export function refactored({ A, C, B }) {
  return (A || C) && (A || !B);
}

// YOUR WORK: which rows return true?
export const originalTrueRows = [];
export const refactoredTrueRows = [];
