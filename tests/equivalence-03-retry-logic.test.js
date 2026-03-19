import { describe } from "vitest";
import { equivalenceTest } from "./helpers/equivalence-test.js";
import {
  predicates, original, refactored,
  originalTrueRows, refactoredTrueRows,
} from "../src/equivalence/03-retry-logic.js";

describe("equivalence: retry logic", () => {
  equivalenceTest({
    predicates, original, refactored,
    originalTrueRows, refactoredTrueRows,
  });
});
