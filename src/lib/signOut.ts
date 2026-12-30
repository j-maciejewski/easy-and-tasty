import { clearOfflinePages } from "./pwa";

/** Loads next-auth's client on demand, as signing out is all most pages need it for */
export const signOut = async (callbackUrl?: string) => {
  await clearOfflinePages();
  const nextAuth = await import("next-auth/react");
  await nextAuth.signOut({ callbackUrl });
};
