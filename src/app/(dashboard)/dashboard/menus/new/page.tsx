"use client";

import { MenuForm, ResetOnVisit } from "@/components/dashboard";

export default function () {
  return (
    <ResetOnVisit>
      <MenuForm />
    </ResetOnVisit>
  );
}
