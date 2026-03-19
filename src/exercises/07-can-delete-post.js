/**
 * Returns true when a user can delete a post.
 *
 * Two branches, both returning true. The structure looks like it could
 * be flattened into a single expression. Can it?
 */

// ORIGINAL (read this, do not modify)
export function original({ isModerator, isAuthor, isLocked }) {
  if (isModerator) {
    return true;
  }

  if (isAuthor && !isLocked) {
    return true;
  }

  return false;
}

// YOUR REFACTOR: flatten or simplify. The tests will tell you if you
// changed the behavior.
export function refactored({ isModerator, isAuthor, isLocked }) {
  throw new Error("Not implemented yet");
}
