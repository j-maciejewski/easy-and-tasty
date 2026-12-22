import { Metadata } from "next";

import { Breadcrumbs, PageHeading } from "@/components/app";
import { Path } from "@/config/paths";
import { parseMetadata } from "@/lib/metadata";

import credits from "./credits.json";

export const metadata: Metadata = parseMetadata(
  "Image credits",
  "The photographers behind the pictures on Easy and Tasty, with sources and licences.",
  Path.IMAGE_CREDITS,
);

const linkClassName = "text-primary underline-offset-4 hover:underline";

// CC BY and CC BY-SA require the author, source, licence and a note of changes
export default function () {
  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[
          { label: "Image credits", href: Path.IMAGE_CREDITS, active: true },
        ]}
      />
      <PageHeading
        title="Image credits"
        description="Our photographs come from people who share their work under open licences. We cropped and resized them, and corrected the light in some."
      />
      <ul className="divide-border border-border divide-y border-y">
        {credits.map((credit) => (
          <li
            key={credit.image}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6"
          >
            <span className="font-medium">{credit.usedFor}</span>
            <span className="text-muted-foreground text-sm sm:text-right">
              <a href={credit.source} className={linkClassName}>
                Photo
              </a>{" "}
              by {credit.author},{" "}
              <a href={credit.licenseUrl} className={linkClassName}>
                {credit.license}
              </a>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
