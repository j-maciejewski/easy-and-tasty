"use client";

import { MediaLibrary, PageHeader } from "@/components/dashboard";

export default function () {
  return (
    <>
      <PageHeader
        title="Media"
        description="Uploaded images and where they are used."
      />
      <MediaLibrary />
    </>
  );
}
