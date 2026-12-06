import { FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import type { DraftEditorProps } from "../types";

export const HeadingFields = ({ draft, setDraft }: DraftEditorProps) => {
  return (
    <>
      <div className="space-y-2">
        <FormLabel>Heading</FormLabel>
        <Input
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
        <FormLabel>Subheading</FormLabel>
        <Input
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
