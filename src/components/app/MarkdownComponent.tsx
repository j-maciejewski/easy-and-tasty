// Renders on the server for public pages (markdown-to-jsx supports RSC), and
// on the client when imported from client components such as the editor preview
import Markdown from "markdown-to-jsx/react";

/** Typography of recipe and article text */
export const proseClassName =
  "prose prose-lg prose-stone prose-headings:font-display prose-a:text-primary prose-headings:tracking-tight prose-headings:font-medium prose-h3:text-2xl prose-h3:mt-12 prose-li:marker:text-muted-foreground prose-ol:marker:font-display prose-ol:marker:font-semibold prose-ol:marker:text-primary! max-w-[68ch]";

export const MarkdownContent = ({ children }: { children: string }) => (
  <Markdown>{children}</Markdown>
);
