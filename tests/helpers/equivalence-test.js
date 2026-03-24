import { it, expect, describe } from "vitest";

/**
 * Tests a student's truth-table predictions for a pair of functions.
 *
 * The student fills in a table like:
 *   export const myTable = [
 *     //  A      B      C      orig   ref
 *     [false, false, false, null,  null ],
 *     [false, false, true,  null,  null ],
 *     ...
 *   ];
 *
 * The test verifies:
 *   - every row has predictions filled in (not null)
 *   - each prediction matches the actual function output
 *   - a summary of where the two functions agree/disagree
 */
export function equivalenceTest({ predicates, original, refactored, myTable }) {
  const n = predicates.length;
  const expectedRows = 2 ** n;

  if (myTable.length !== expectedRows) {
    throw new Error(
      `Expected ${expectedRows} truth-table rows, got ${myTable.length}`
    );
  }

  describe("original", () => {
    for (let row = 0; row < expectedRows; row++) {
      const entry = myTable[row];
      const combo = {};
      for (let j = 0; j < n; j++) combo[predicates[j]] = entry[j];
      const predicted = entry[n]; // column after the predicates
      const label = predicates.map(p => `${p}=${combo[p]}`).join(", ");

      it(`row ${row} (${label}): predicted ${predicted}`, () => {
        expect(predicted).not.toBeNull();
        expect(original(combo)).toBe(predicted);
      });
    }
  });

  describe("refactored", () => {
    for (let row = 0; row < expectedRows; row++) {
      const entry = myTable[row];
      const combo = {};
      for (let j = 0; j < n; j++) combo[predicates[j]] = entry[j];
      const predicted = entry[n + 1]; // column after original prediction
      const label = predicates.map(p => `${p}=${combo[p]}`).join(", ");

      it(`row ${row} (${label}): predicted ${predicted}`, () => {
        expect(predicted).not.toBeNull();
        expect(refactored(combo)).toBe(predicted);
      });
    }
  });

  describe("equivalence", () => {
    const disagreements = [];
    for (let row = 0; row < expectedRows; row++) {
      const entry = myTable[row];
      const origPred = entry[n];
      const refPred = entry[n + 1];
      if (origPred !== null && refPred !== null && origPred !== refPred) {
        const combo = {};
        for (let j = 0; j < n; j++) combo[predicates[j]] = entry[j];
        disagreements.push({ row, combo, origPred, refPred });
      }
    }

    for (const d of disagreements) {
      const label = predicates.map(p => `${p}=${d.combo[p]}`).join(", ");
      it(`row ${d.row} (${label}): functions disagree (original=${d.origPred}, refactored=${d.refPred})`, () => {
        expect(d.origPred).not.toBe(d.refPred);
      });
    }

    it(disagreements.length === 0
      ? "functions are equivalent (all rows match)"
      : `functions are NOT equivalent (${disagreements.length} row(s) differ)`, () => {
      expect(true).toBe(true);
    });
  });
}
