import { z } from "zod";

import type { PageSection, pageFormSchema } from "@/constants";

import type { SharedSectionDraft } from "../../sections/editors";

export type PageFormValues = z.infer<typeof pageFormSchema>;

export type PageSectionDraft = SharedSectionDraft & {
  id: string;
  type: PageSection["type"];
  content?: string;
};
