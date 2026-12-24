import type { z } from "zod";

import type { menuFormSchema } from "@/constants";

export type MenuFormValues = z.infer<typeof menuFormSchema>;
