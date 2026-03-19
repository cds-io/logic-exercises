import { describe } from "vitest";
import { equivalenceTest } from "./helpers/equivalence-test.js";
import {
  predicates, original, refactored,
  originalTrueRows, refactoredTrueRows,
} from "../src/equivalence/04-merge-pr.js";

describe("equivalence: merge PR", () => {
  equivalenceTest({
    predicates, original, refactored,
    originalTrueRows, refactoredTrueRows,
  });
});
