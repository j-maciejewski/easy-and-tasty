import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { SectionEditorProps, SharedSectionDraft } from "./types";

export const HeadingFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const headingId = useId();
  const subheadingId = useId();

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor={headingId}>Heading</Label>
        <Input
          id={headingId}
          value={draft.heading ?? ""}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              heading: evt.target.value,
            }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={subheadingId}>Subheading</Label>
        <Input
          id={subheadingId}
          value={draft.subheading ?? ""}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              subheading: evt.target.value,
            }))
          }
        />
      </div>
    </>
  );
};
