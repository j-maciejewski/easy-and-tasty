"use client";

import { SessionProvider, SessionProviderProps } from "next-auth/react";

export const NextAuthProvider = (props: SessionProviderProps) => (
  <SessionProvider {...props} />
);
