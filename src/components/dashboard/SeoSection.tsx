"use client";

import { Pencil } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { EditSeoForm } from "@/components/dashboard/forms/EditSeoForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { seo, staticPageTypeEnum } from "@/server/db/schema";

export namespace SeoSection {
  export interface Props {
    label: string;
    type: (typeof staticPageTypeEnum.enumValues)[number];
    data?: Omit<typeof seo.$inferSelect, "pageType">;
  }
}

export const SeoSection = ({ label, type, data }: SeoSection.Props) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold">{label}</h2>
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
          <div className="space-y-2">
            <h6 className="text-base font-semibold">Title</h6>
            {data?.title ? (
              <p className="text-foreground/75 text-sm">{data.title}</p>
            ) : (
              <p className="text-foreground/75 text-sm italic">No title</p>
            )}
          </div>
          <div className="space-y-2">
            <h6 className="text-base font-semibold">Description</h6>
            {data?.description ? (
              <p className="text-foreground/75 text-sm">{data.description}</p>
            ) : (
              <p className="text-foreground/75 text-sm italic">
                No description
              </p>
            )}
          </div>
          <div className="space-y-2">
            <h6 className="text-base font-semibold">Image</h6>
            {data?.image ? (
              <Image
                src={data.image}
                alt={data.title}
                width={400}
                height={210}
                className="bg-muted w-full max-w-100 rounded-md border"
              />
            ) : (
              <p className="text-foreground/75 text-sm italic">No image</p>
            )}
          </div>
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
