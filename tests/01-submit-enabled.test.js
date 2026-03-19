import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/01-submit-enabled.js";

describe("isSubmitEnabled", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["hasTitle", "hasEmail", "isSaving"],
    expected: [
      false, false, false, false,
      false, false, true,  false,
    ],
  });
});
