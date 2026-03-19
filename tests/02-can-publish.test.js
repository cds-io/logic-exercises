import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/02-can-publish.js";

describe("canPublish", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["hasTags", "hasTitle", "hasFatalError"],
    expected: [
      false, false, false, false,
      false, false, true,  false,
    ],
  });
});
