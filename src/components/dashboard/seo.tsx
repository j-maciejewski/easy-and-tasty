"use client";

import { Pencil } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useState } from "react";

import { EditSeoForm } from "@/components/dashboard/forms";
import { TabsCardSkeleton } from "@/components/dashboard/Skeletons";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import type { seo, staticPageTypeEnum } from "@/server/db/schema";
import { api } from "@/trpc/react";

type PageType = (typeof staticPageTypeEnum.enumValues)[number];

const pages: [PageType, string][] = [
  ["home", "Home"],
  ["categories", "Categories"],
  ["cuisines", "Cuisines"],
  ["recipes", "Recipes"],
  ["articles", "All articles"],
];

const SeoField = ({
  label,
  empty,
  children,
}: {
  label: string;
  empty: string;
  children: ReactNode;
}) => (
  <div className="space-y-2">
    <h6 className="text-base font-semibold">{label}</h6>
    {children || <p className="text-foreground/75 text-sm italic">{empty}</p>}
  </div>
);

const SeoSection = ({
  label,
  type,
  data,
}: {
  label: string;
  type: PageType;
  data?: Omit<typeof seo.$inferSelect, "pageType">;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-xl font-medium">{label}</h2>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              className="size-6"
              aria-label={`Edit SEO for ${label}`}
            >
              <Pencil className="size-4" />
            </Button>
          </DialogTrigger>
        </div>
        <div className="space-y-4">
          <SeoField label="Title" empty="No title">
            {data?.title && (
              <p className="text-foreground/75 text-sm">{data.title}</p>
            )}
          </SeoField>
          <SeoField label="Description" empty="No description">
            {data?.description && (
              <p className="text-foreground/75 text-sm">{data.description}</p>
            )}
          </SeoField>
          <SeoField label="Image" empty="No image">
            {data?.image && (
              <Image
                src={data.image}
                alt={data.title}
                width={400}
                height={210}
                className="bg-muted w-full max-w-100 rounded-md border"
              />
            )}
          </SeoField>
        </div>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit {label}?</DialogTitle>
            <DialogDescription>
              Update the SEO title and description for this page.
            </DialogDescription>
          </DialogHeader>

          <EditSeoForm
            data={data}
            pageType={type}
            onSubmit={() => setOpen(false)}
          />
        </DialogContent>
      </div>
    </Dialog>
  );
};

export const SeoContent = () => {
  const { data: seoConfig, isLoading } =
    api.authorized.seo.getSeoConfig.useQuery();

  if (isLoading) return <TabsCardSkeleton tabs={4} />;

  return (
    <Tabs defaultValue="home" className="gap-4">
      <TabsList className="h-auto w-full justify-start overflow-x-auto">
        {pages.map(([type, label]) => (
          <TabsTrigger key={type} value={type}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {pages.map(([type, label]) => (
        <TabsContent key={type} value={type}>
          <SeoSection label={label} type={type} data={seoConfig?.[type]} />
        </TabsContent>
      ))}
    </Tabs>
  );
};
