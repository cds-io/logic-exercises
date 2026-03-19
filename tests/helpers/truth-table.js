/**
 * Yields every boolean assignment for the given predicate names.
 * For n predicates, yields 2^n objects like { A: true, B: false, ... }.
 *
 * Ordering: leftmost predicate changes slowest, rightmost changes fastest,
 * so the output reads like a conventional truth table.
 */
export function* truthTableAssignments(predicateNames) {
  const n = predicateNames.length;
  for (let i = 0; i < 2 ** n; i++) {
    const assignment = {};
    for (let j = 0; j < n; j++) {
      assignment[predicateNames[j]] = Boolean((i >> (n - 1 - j)) & 1);
    }
    yield assignment;
  }
}
