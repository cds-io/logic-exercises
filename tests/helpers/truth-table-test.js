import { it, expect, afterAll } from "vitest";
import { truthTableAssignments } from "./truth-table.js";
import { formatTreeComparison } from "./expression-tree.js";

/**
 * Generates one test case per truth-table row, verifying that `fn`
 * produces the expected result for every boolean combination.
 *
 * When all tests pass and an `original` function is provided, prints
 * a side-by-side comparison of the expression trees.
 *
 * Fails loudly if the expected array length doesn't match 2^n.
 */
export function truthTableTest({ fn, original, predicates, expected }) {
  const requiredRows = 2 ** predicates.length;
  if (expected.length !== requiredRows) {
    throw new Error(
      `Expected ${requiredRows} truth-table rows, got ${expected.length}`
    );
  }

  const results = [];

  let i = 0;
  for (const combo of truthTableAssignments(predicates)) {
    const label = predicates.map(p => `${p}=${combo[p]}`).join(", ");
    const expectedValue = expected[i];
    const idx = i;
    it(`returns ${expectedValue} when ${label}`, () => {
      const actual = fn(combo);
      results[idx] = actual === expectedValue;
      expect(actual).toBe(expectedValue);
    });
    i++;
  }

  if (original) {
    afterAll(() => {
      const allPassed = results.length === requiredRows && results.every(Boolean);
      if (allPassed) {
        const comparison = formatTreeComparison(original, fn);
        if (comparison) {
          console.log(comparison);
        }
      }
    });
  }
}
