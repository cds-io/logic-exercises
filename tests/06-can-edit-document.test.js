import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/06-can-edit-document.js";

describe("canEditDocument", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isPrivileged", "hasEditGrant", "isSuspended"],
    expected: [
      false, false, true,  false,
      true,  true,  // privileged + suspended: still true
      true,  true,  // privileged + suspended: still true
    ],
  });
});
