/**
 * Returns true when a promotional banner should be shown to the user.
 *
 * The logic is correct but wrapped in unnecessary negation. Refactor it
 * into positive form.
 */

// ORIGINAL (read this, do not modify)
export function original({ isFreeUser, hasDismissedBanner }) {
  return !(!isFreeUser || hasDismissedBanner);
}

// YOUR REFACTOR: rewrite in positive form.
export function refactored({ isFreeUser, hasDismissedBanner }) {
  throw new Error("Not implemented yet");
}
