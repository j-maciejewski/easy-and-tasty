// Renders on the server for public pages (markdown-to-jsx supports RSC), and
// on the client when imported from client components such as the editor preview
import Markdown from "markdown-to-jsx/react";

export const MarkdownContent = ({ children }: { children: string }) => {
  return <Markdown>{children}</Markdown>;
};
