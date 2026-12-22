import { TRPCReactProvider } from "@/trpc/react";

export default function ({ children }: React.PropsWithChildren) {
  return (
    <TRPCReactProvider>
      <div data-view="dashboard">{children}</div>
    </TRPCReactProvider>
  );
}
