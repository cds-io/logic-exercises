import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/08-can-access-resource.js";

describe("canAccessResource", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isSuperAdmin", "isAdmin", "hasGrant", "isClassified"],
    expected: [
      false, false, true,  false,
      true,  false, true,  false,
      true,  true,  // superadmin + classified: still true
      true,  true,  // superadmin + classified: still true
      true,  true,  // superadmin + classified: still true
      true,  true,  // superadmin + classified: still true
    ],
  });
});
