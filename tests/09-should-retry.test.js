import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/09-should-retry.js";

describe("shouldRetry", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isTimeout", "isServerError", "hasRetries"],
    expected: [
      false, false, false, true,
      false, true,  false, false,  // both errors + retries: NO retry (XOR)
    ],
  });
});
