/** Whether the role may open the dashboard. */
export const isStaff = (role: unknown) => role === "editor" || role === "admin";
