import { useId } from "react";

import {
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";

import type { DraftEditorProps } from "../types";

export const CtaFields = ({ draft, setDraft }: DraftEditorProps) => {
  const titleId = useId();
  const subtitleId = useId();
  const toneId = useId();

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
        <Label htmlFor={subtitleId}>Subtitle</Label>
        <Input
          id={subtitleId}
          value={draft.subtitle ?? ""}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              subtitle: evt.target.value,
            }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={toneId}>Tone</Label>
        <Select
          value={draft.tone ?? "tomato"}
          onValueChange={(value) =>
            setDraft((prev) => ({
              ...prev!,
              tone: value as "tomato" | "sage" | "amber",
            }))
          }
        >
          <SelectTrigger id={toneId}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tomato">Tomato</SelectItem>
            <SelectItem value="sage">Sage</SelectItem>
            <SelectItem value="amber">Amber</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </>
  );
};
