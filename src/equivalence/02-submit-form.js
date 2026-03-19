/**
 * Someone applied De Morgan's law to clean up a negated disjunction.
 *
 * Predicates:  T = hasTitle,  E = hasEmail,  S = isSaving
 *
 * Build the truth table for each function. For each one, list the rows
 * (by number) where the function returns true.
 *
 *   row 0: T=false  E=false  S=false
 *   row 1: T=false  E=false  S=true
 *   row 2: T=false  E=true   S=false
 *   row 3: T=false  E=true   S=true
 *   row 4: T=true   E=false  S=false
 *   row 5: T=true   E=false  S=true
 *   row 6: T=true   E=true   S=false
 *   row 7: T=true   E=true   S=true
 */

export const predicates = ["T", "E", "S"];

export function original({ T, E, S }) {
  return !(!T || !E || S);
}

export function refactored({ T, E, S }) {
  return T && E && !S;
}

// YOUR WORK: which rows return true?
export const originalTrueRows = [];
export const refactoredTrueRows = [];
