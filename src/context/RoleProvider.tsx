"use client";

import type { Session } from "next-auth";
import { createContext, useContext } from "react";

const RoleContext = createContext<Session["user"]["role"]>(undefined);

/** The dashboard user's role, read on the server so no session request is needed */
export const RoleProvider = RoleContext.Provider;

export const useRole = () => useContext(RoleContext);
