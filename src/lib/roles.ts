/** Whether the role has admin access: admins and the owner. */
export const isAdmin = (role: unknown) => role === "admin" || role === "owner";

/** Whether the role may open the dashboard. */
export const isStaff = (role: unknown) => role === "editor" || isAdmin(role);

/** Admins switch people between viewer and editor; only the owner grants or removes admin. */
export const canChangeRole = (actor: unknown, from: string, to: string) => {
  if (from === "owner" || to === "owner") return false;
  if (from === "admin" || to === "admin") return actor === "owner";
  return isAdmin(actor);
};
