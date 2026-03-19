/**
 * Returns true when user input passes validation.
 *
 * The logic is correct but deeply nested with multiple layers of negation.
 * Refactor it so the requirements are readable at a glance.
 */

// ORIGINAL (read this, do not modify)
export function original({ isNonEmpty, matchesPattern, isWhitelisted, isBlacklisted }) {
  return !(
    !isNonEmpty ||
    !(matchesPattern || isWhitelisted) ||
    isBlacklisted
  );
}

// YOUR REFACTOR: rewrite so the requirements are readable at a glance.
export function refactored({ isNonEmpty, matchesPattern, isWhitelisted, isBlacklisted }) {
  throw new Error("Not implemented yet");
}
