import type { ComponentProps } from "react";

import { TRPCReactProvider } from "@/trpc/react";

import { AvatarDropdown } from "../AvatarDropdown";

export const SignedInMenu = (props: ComponentProps<typeof AvatarDropdown>) => (
  <TRPCReactProvider>
    <AvatarDropdown {...props} />
  </TRPCReactProvider>
);
