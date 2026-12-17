import { ThemeProvider } from "@/context";

export default function ({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider>
      <div data-view="dashboard">{children}</div>
    </ThemeProvider>
  );
}
