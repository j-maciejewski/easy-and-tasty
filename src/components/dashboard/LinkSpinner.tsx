"use client";

import { LoaderCircle } from "lucide-react";
import { useLinkStatus } from "next/link";

export const LinkSpinner = () => {
  const { pending } = useLinkStatus();

  return pending ? (
    <div role="status" aria-label="Loading" className="size-5">
      <LoaderCircle className="size-4 animate-spin" />
    </div>
  ) : null;
};
