import { it, expect, describe } from "vitest";
import { truthTableAssignments } from "./truth-table.js";

/**
 * Tests a student's truth-table predictions for a pair of functions.
 *
 * The student fills in `trueRows` (an array of row indices where the
 * function returns true). The test verifies that:
 *   - every listed row actually returns true
 *   - every unlisted row actually returns false
 *   - the student has provided at least one prediction (not left empty)
 */
export function equivalenceTest({ predicates, original, refactored, originalTrueRows, refactoredTrueRows }) {
  const totalRows = 2 ** predicates.length;
  const combos = [...truthTableAssignments(predicates)];

  function testPredictions(label, fn, trueRows) {
    describe(label, () => {
      it("has predictions filled in", () => {
        expect(trueRows.length).toBeGreaterThan(0);
      });

      for (let row = 0; row < totalRows; row++) {
        const combo = combos[row];
        const labelParts = predicates.map(p => `${p}=${combo[p]}`).join(", ");
        const predictedTrue = trueRows.includes(row);

        it(`row ${row} (${labelParts}): predicted ${predictedTrue}`, () => {
          expect(fn(combo)).toBe(predictedTrue);
        });
      }
    });
  }

  testPredictions("original", original, originalTrueRows);
  testPredictions("refactored", refactored, refactoredTrueRows);

  describe("equivalence", () => {
    const originalSet = new Set(originalTrueRows);
    const refactoredSet = new Set(refactoredTrueRows);
    const allRows = new Set([...originalSet, ...refactoredSet]);

    for (const row of allRows) {
      const combo = combos[row];
      const labelParts = predicates.map(p => `${p}=${combo[p]}`).join(", ");
      const inOriginal = originalSet.has(row);
      const inRefactored = refactoredSet.has(row);

      if (inOriginal !== inRefactored) {
        it(`row ${row} (${labelParts}): functions disagree (original=${inOriginal}, refactored=${inRefactored})`, () => {
          // This test passes: it confirms you correctly identified a disagreement.
          expect(inOriginal).not.toBe(inRefactored);
        });
      }
    }

    const setsMatch =
      originalSet.size === refactoredSet.size &&
      [...originalSet].every(r => refactoredSet.has(r));

    it(setsMatch
      ? "functions are equivalent (true rows match)"
      : "functions are NOT equivalent (true rows differ)", () => {
      // This always passes; it's a summary line in the test output.
      expect(true).toBe(true);
    });
  });
}
