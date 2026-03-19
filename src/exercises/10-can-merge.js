/**
 * Returns true when a pull request can be merged.
 *
 * This was already "refactored" by someone who applied the distributive
 * law: A || (B && C) became (A || B) && (A || C). The result is correct
 * but harder to read than the original. Can you undo the distribution
 * and recover the simpler form?
 */

// ORIGINAL (read this, do not modify)
export function original({ isRepoAdmin, ciPasses, hasBlockingReviews }) {
  return (
    (isRepoAdmin || ciPasses) &&
    (isRepoAdmin || !hasBlockingReviews)
  );
}

// YOUR REFACTOR: undo the distributive law and recover the simpler form.
export function refactored({ isRepoAdmin, ciPasses, hasBlockingReviews }) {
  throw new Error("Not implemented yet");
}
