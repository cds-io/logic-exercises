import { describe } from "vitest";
import { truthTableTest } from "./helpers/truth-table-test.js";
import { original, refactored } from "../src/exercises/04-show-banner.js";

describe("shouldShowBanner", () => {
  truthTableTest({
    fn: refactored,
    original,
    predicates: ["isFreeUser", "hasDismissedBanner"],
    expected: [false, false, true, false],
  });
});
