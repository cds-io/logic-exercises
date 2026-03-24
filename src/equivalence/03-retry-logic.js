/**
 * The original uses XOR (via !==) to retry on exactly one error type.
 * Someone proposed simplifying to OR.
 *
 * Predicates:  A = isTimeout,  B = isServerError,  C = hasRetries
 *
 * Original:    (A !== B) && C     (XOR)
 * Refactored:  (A || B) && C
 */

const T = true, F = false;

export const predicates = ["A", "B", "C"];

export function original({ A, B, C }) {
  return (A !== B) && C;
}

export function refactored({ A, B, C }) {
  return (A || B) && C;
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
