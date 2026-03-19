/**
 * Returns true when a user can access a resource.
 *
 * Three privilege levels with overlapping branches. The repeated
 * `!isClassified` check looks like it could be factored out. Can it?
 */

// ORIGINAL (read this, do not modify)
export function original({ isSuperAdmin, isAdmin, hasGrant, isClassified }) {
  if (isSuperAdmin) {
    return true;
  }

  if (isAdmin && !isClassified) {
    return true;
  }

  if (hasGrant && !isClassified) {
    return true;
  }

  return false;
}

// YOUR REFACTOR: simplify the three branches. The tests will tell you if
// you changed the behavior.
export function refactored({ isSuperAdmin, isAdmin, hasGrant, isClassified }) {
  throw new Error("Not implemented yet");
}
