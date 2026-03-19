import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/10-can-merge.js";

describe("canMerge", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isRepoAdmin", "ciPasses", "hasBlockingReviews"],
    expected: [
      false, false, true,  false,
      true,  true,  // admin bypasses both checks
      true,  true,  // admin bypasses both checks
    ],
  });
});
