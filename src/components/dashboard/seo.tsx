"use client";

import { useQuery } from "@tanstack/react-query";
import { Pencil } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useState } from "react";

import { EditSeoForm } from "@/components/dashboard/forms";
import { GuardedDialog } from "@/components/dashboard/modals";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { TabsCardSkeleton } from "@/components/dashboard/Skeletons";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { useTRPC } from "@/trpc/react";

type PageType = (typeof staticPageTypeEnum.enumValues)[number];

const pages: [PageType, string][] = [
  ["home", "Home"],
  ["categories", "Categories"],
  ["cuisines", "Cuisines"],
  ["recipes", "Recipes"],
  ["articles", "All articles"],
  ["menus", "Menus"],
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
  <div className="space-y-1">
    <h3 className="text-muted-foreground text-xs font-medium">{label}</h3>
    {children || (
      <p className="text-muted-foreground text-sm italic">{empty}</p>
    )}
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
    <GuardedDialog open={open} onOpenChange={setOpen}>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle>{label}</CardTitle>
            <CardDescription>
              Shown in search results and link previews.
            </CardDescription>
          </div>
          <DialogTrigger asChild>
            <Button size="sm" aria-label={`Edit SEO for ${label}`}>
              <Pencil />
              Edit
            </Button>
          </DialogTrigger>
        </CardHeader>
        <CardContent className="space-y-4">
          <SeoField label="Title" empty="No title">
            {data?.title && <p className="text-sm">{data.title}</p>}
          </SeoField>
          <SeoField label="Description" empty="No description">
            {data?.description && <p className="text-sm">{data.description}</p>}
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
        </CardContent>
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
      </Card>
    </GuardedDialog>
  );
};

export const SeoContent = () => {
  const api = useTRPC();
  const { data: seoConfig, isLoading } = useQuery(
    api.authorized.seo.getSeoConfig.queryOptions(),
  );

  return (
    <>
      <PageHeader
        title="SEO"
        description="Search metadata for the static pages."
      />
      {isLoading ? (
        <TabsCardSkeleton tabs={pages.length} />
      ) : (
        <Tabs defaultValue="home">
          <TabsList className="h-10 max-w-full justify-start overflow-x-auto p-1">
            {pages.map(([type, label]) => (
              <TabsTrigger
                key={type}
                value={type}
                className="data-[state=active]:bg-card px-4"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {pages.map(([type, label]) => (
            <TabsContent key={type} value={type} className="mt-2">
              <SeoSection label={label} type={type} data={seoConfig?.[type]} />
            </TabsContent>
          ))}
        </Tabs>
      )}
    </>
  );
};
