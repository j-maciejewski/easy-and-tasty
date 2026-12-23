import type { ReactNode } from "react";

import type { Units } from "@/utils";

/**
 * Both versions of a text, with the one in the reader's units shown by CSS:
 * the saved choice is on `<html>` before first paint, so it never flashes or
 * shifts the layout, and server-rendered text needs no client code.
 */
export const UnitText = ({ metric, us }: Record<Units, ReactNode>) => (
  <>
    <span className="in-data-[units=us]:hidden">{metric}</span>
    <span className="hidden in-data-[units=us]:inline">{us}</span>
  </>
);
