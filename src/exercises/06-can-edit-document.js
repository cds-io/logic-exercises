/**
 * Returns true when a user can edit a document.
 *
 * There are two separate paths to edit access. The code works but the
 * branching feels redundant. Can you simplify it?
 *
 * Careful: read the branches closely before merging them.
 */

// ORIGINAL (read this, do not modify)
export function original({ isPrivileged, hasEditGrant, isSuspended }) {
  if (isPrivileged) {
    return true;
  }

  if (hasEditGrant && !isSuspended) {
    return true;
  }

  return false;
}

// YOUR REFACTOR: simplify the branching. The tests will tell you if you
// changed the behavior.
export function refactored({ isPrivileged, hasEditGrant, isSuspended }) {
  throw new Error("Not implemented yet");
}
