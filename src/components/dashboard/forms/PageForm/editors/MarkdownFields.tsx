import { useId } from "react";

import { Label } from "@/components/ui/label";

import { MarkdownEditor, type MarkdownEditorMode } from "../../shared";
import type { DraftEditorProps } from "../types";

interface MarkdownFieldsProps extends DraftEditorProps {
  onModeChange?: (mode: MarkdownEditorMode) => void;
}

export const MarkdownFields = ({
  draft,
  setDraft,
  onModeChange,
}: MarkdownFieldsProps) => {
  const contentId = useId();

  return (
    <div className="space-y-2">
      <Label htmlFor={contentId}>Content</Label>
      <MarkdownEditor
        id={contentId}
        height="360px"
        onModeChange={onModeChange}
        value={draft.content ?? ""}
        onChange={(content) =>
          setDraft((prev) => ({
            ...prev!,
            content,
          }))
        }
      />
    </div>
  );
};
