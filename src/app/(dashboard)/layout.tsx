import { ThemeProvider } from "@/context/ThemeProvider";

export default function ({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div data-view="dashboard">{children}</div>
    </ThemeProvider>
  );
}
