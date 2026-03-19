import { describe } from "vitest";
import { equivalenceTest } from "./helpers/equivalence-test.js";
import {
  predicates, original, refactored,
  originalTrueRows, refactoredTrueRows,
} from "../src/equivalence/02-submit-form.js";

describe("equivalence: submit form", () => {
  equivalenceTest({
    predicates, original, refactored,
    originalTrueRows, refactoredTrueRows,
  });
});
