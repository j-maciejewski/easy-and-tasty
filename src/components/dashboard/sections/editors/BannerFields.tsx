import { useId } from "react";

import { ImageUploadField } from "@/components/dashboard/forms";
import { Input, Label, Textarea } from "@/components/ui";

import type { SectionEditorProps, SharedSectionDraft } from "./types";

export const BannerFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const titleId = useId();
  const textId = useId();
  const imageInputId = useId();
  const hrefId = useId();

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor={titleId}>Title</Label>
        <Input
          id={titleId}
          value={draft.title ?? ""}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              title: evt.target.value,
            }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={textId}>Text</Label>
        <Textarea
          id={textId}
          value={draft.text ?? ""}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              text: evt.target.value,
            }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={imageInputId}>Image</Label>
        <ImageUploadField
          value={draft.image}
          onChange={(value) =>
            setDraft((prev) => ({
              ...prev!,
              image: value,
            }))
          }
          alt="banner"
          inputId={imageInputId}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={hrefId}>Link</Label>
        <Input
          id={hrefId}
          value={draft.href ?? ""}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              href: evt.target.value,
            }))
          }
        />
      </div>
    </>
  );
};
