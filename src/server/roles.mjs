/* Who may do what in the admin page. To change what a role can do, change its "can" list here: the server and the pages both follow it.
   Everyone who can sign in may write drafts, add pictures and send work for approval. */
export const RIGHTS = [
  ["publish", "Publish, send back or discard anyone's work"],
  ["remove", "Delete items for good"],
  ["users", "Add and remove accounts, change roles"],
];
export const ROLES = [
  { id: "admin", label: "Admin", can: ["publish", "remove", "users"] },
  { id: "manager", label: "Manager", can: ["publish"] },
  { id: "ra", label: "RA", can: [] },
];
export const roleOf = id => ROLES.find(r => r.id === id) ?? ROLES.find(r => r.id === "ra");   // "editor", the old name, and anything unknown get the fewest rights
export const can = (user, right) => roleOf(user.role).can.includes(right);
