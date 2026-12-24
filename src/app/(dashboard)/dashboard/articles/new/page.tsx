"use client";

import { PageForm, ResetOnVisit } from "@/components/dashboard";

export default function () {
  return (
    <ResetOnVisit>
      <PageForm />
    </ResetOnVisit>
  );
}
