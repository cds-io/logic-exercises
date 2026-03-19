import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/07-can-delete-post.js";

describe("canDeletePost", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isModerator", "isAuthor", "isLocked"],
    expected: [
      false, false, true,  false,
      true,  true,  // moderator + locked: still true
      true,  true,  // moderator + locked: still true
    ],
  });
});
