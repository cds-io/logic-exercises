import { describe } from "vitest";
import { equivalenceTest } from "./helpers/equivalence-test.js";
import {
  predicates, original, refactored,
  originalTrueRows, refactoredTrueRows,
} from "../src/equivalence/01-edit-access.js";

describe("equivalence: edit access", () => {
  equivalenceTest({
    predicates, original, refactored,
    originalTrueRows, refactoredTrueRows,
  });
});
