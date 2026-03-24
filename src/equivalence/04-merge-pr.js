/**
 * Someone rewrote this using the distributive law:
 *   A || (B && C)  became  (A || B) && (A || C)
 *
 * Predicates:  A = isRepoAdmin,  B = ciPasses,  C = hasBlockingReviews
 *
 * Original:    A || (B && !C)
 * Refactored:  (A || B) && (A || !C)
 */

const T = true, F = false;

export const predicates = ["A", "B", "C"];

export function original({ A, B, C }) {
  if (A) return true;
  return B && !C;
}

export function refactored({ A, B, C }) {
  return (A || B) && (A || !C);
}

// YOUR WORK: fill in the last two columns (orig, ref) with T or F.
//
//                A  B  C  orig  ref
export const myTable = [
  /* row 0 */ [  F, F, F, null, null ],
  /* row 1 */ [  F, F, T, null, null ],
  /* row 2 */ [  F, T, F, null, null ],
  /* row 3 */ [  F, T, T, null, null ],
  /* row 4 */ [  T, F, F, null, null ],
  /* row 5 */ [  T, F, T, null, null ],
  /* row 6 */ [  T, T, F, null, null ],
  /* row 7 */ [  T, T, T, null, null ],
];
