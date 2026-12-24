"use client";

import { useRouter } from "next/navigation";
import { Fragment, type ReactNode } from "react";

/**
 * Next keeps pages mounted after leaving them, so an editor opened again would
 * still hold discarded edits, or the item created there before. This starts it
 * fresh, except on Back and Forward.
 */
export const ResetOnVisit = ({ children }: { children: ReactNode }) => (
  <Fragment key={useRouter().bfcacheId}>{children}</Fragment>
);
