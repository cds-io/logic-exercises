import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/05-valid-input.js";

describe("isValidInput", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isNonEmpty", "matchesPattern", "isWhitelisted", "isBlacklisted"],
    expected: [
      false, false, false, false,
      false, false, false, false,
      false, false, true,  false,
      true,  false, true,  false,
    ],
  });
});
