import type { Session } from "next-auth";
import { useSyncExternalStore } from "react";

import { setUnits } from "@/context";
import { SESSION_HINT_COOKIE, SESSION_HINT_MAX_AGE } from "@/lib/sessionHint";

type SessionState =
  | { status: "loading"; data: null }
  | { status: "authenticated"; data: Session }
  | { status: "unauthenticated"; data: null };

const LOADING: SessionState = { status: "loading", data: null };
const SIGNED_OUT: SessionState = { status: "unauthenticated", data: null };

let state: SessionState = LOADING;
let started = false;
const listeners = new Set<() => void>();

const setState = (next: SessionState) => {
  state = next;
  for (const listener of listeners) listener();
};

const writeHint = (signedIn: boolean) => {
  // biome-ignore lint/suspicious/noDocumentCookie: Safari before 18.4 lacks cookieStore
  document.cookie = `${SESSION_HINT_COOKIE}=1; path=/; samesite=lax; max-age=${
    signedIn ? SESSION_HINT_MAX_AGE : 0
  }`;
};

/** Re-reads the session, e.g. after signing in without a page load. */
export const refreshSession = async () => {
  try {
    const res = await fetch("/api/auth/session");
    const session: Session | Record<string, never> = await res.json();
    const signedIn = !!session.user;
    writeHint(signedIn);
    if (session.user?.units) setUnits(session.user.units);
    setState(
      signedIn
        ? { status: "authenticated", data: session as Session }
        : SIGNED_OUT,
    );
  } catch {
    // Offline: keep the hint so the session loads once back online
    setState(SIGNED_OUT);
  }
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  if (!started) {
    started = true;
    if (document.cookie.split("; ").includes(`${SESSION_HINT_COOKIE}=1`)) {
      void refreshSession();
    } else {
      setState(SIGNED_OUT);
    }
  }
  return () => listeners.delete(listener);
};

/**
 * next-auth's useSession without SessionProvider and next-auth/react: one
 * session request per page load, and none for visitors who never signed in.
 */
export const useSession = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => LOADING,
  );
