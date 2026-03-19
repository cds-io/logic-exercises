import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/03-deny-login.js";

describe("shouldDenyLogin", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isActive", "hasPassword"],
    expected: [true, true, true, false],
  });
});
