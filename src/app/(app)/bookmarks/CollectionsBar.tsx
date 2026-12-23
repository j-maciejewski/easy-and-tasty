"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { type ReactNode, type RefObject, useRef, useState } from "react";

import { CollectionForm } from "@/components/app";
import { toast } from "@/components/app/toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/react";

interface Collection {
  id: number;
  name: string;
  count: number;
}

const FilterButton = ({
  name,
  count,
  isActive,
  onClick,
  ref,
}: {
  name: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
  ref?: RefObject<HTMLButtonElement | null>;
}) => (
  <Button
    ref={ref}
    variant="outline"
    aria-pressed={isActive}
    onClick={onClick}
    className={cn(
      "h-10 max-w-full rounded-full px-4 shadow-none",
      isActive &&
        "bg-foreground text-background hover:bg-foreground hover:text-background dark:bg-foreground dark:hover:bg-foreground",
    )}
  >
    <span className="truncate">{name}</span>
    <span className="tabular-nums opacity-70">{count}</span>
  </Button>
);

const CollectionFormDialog = ({
  title,
  description,
  collection,
  onDone,
  children,
}: {
  title: string;
  description: string;
  collection?: Collection;
  onDone?: (id: number) => void;
  children: ReactNode;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <CollectionForm
          collection={collection}
          onDone={(id) => {
            setOpen(false);
            onDone?.(id);
          }}
        />
      </DialogContent>
    </Dialog>
  );
};

interface CollectionsBarProps {
  collections: Collection[];
  selected: Collection | undefined;
  savedCount: number;
  onSelect: (id: number | null) => void;
  allButtonRef: RefObject<HTMLButtonElement | null>;
}

export const CollectionsBar = ({
  collections,
  selected,
  savedCount,
  onSelect,
  allButtonRef,
}: CollectionsBarProps) => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteButtonRef = useRef<HTMLButtonElement>(null);

  const deleteCollection = useMutation(
    api.authenticated.collection.delete.mutationOptions({
      onSuccess: () => {
        toast.success("Collection deleted");
        onSelect(null);
        // The delete button goes away with the collection
        allButtonRef.current?.focus();
      },
      onError: (error) => toast.error(error.message),
      onSettled: () =>
        queryClient.invalidateQueries(
          api.authenticated.collection.list.queryFilter(),
        ),
    }),
  );

  return (
    <div className="mb-8 space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {collections.length > 0 && (
          <div
            role="group"
            aria-label="Collections"
            className="flex max-w-full flex-wrap gap-2"
          >
            <FilterButton
              ref={allButtonRef}
              name="All"
              count={savedCount}
              isActive={!selected}
              onClick={() => onSelect(null)}
            />
            {collections.map(({ id, name, count }) => (
              <FilterButton
                key={id}
                name={name}
                count={count}
                isActive={selected?.id === id}
                onClick={() => onSelect(id)}
              />
            ))}
          </div>
        )}
        <CollectionFormDialog
          title="New collection"
          description="Only you can see your collections."
          onDone={onSelect}
        >
          <Button
            variant="outline"
            className="h-10 rounded-full px-4 shadow-none"
          >
            <Plus aria-hidden />
            New collection
          </Button>
        </CollectionFormDialog>
        {collections.length === 0 && (
          <p className="text-muted-foreground text-sm">
            Group recipes your way: Weeknight, Christmas, Baking with kids…
          </p>
        )}
      </div>
      {selected && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 className="font-display min-w-0 text-2xl font-semibold tracking-tight wrap-anywhere md:text-3xl">
            {selected.name}
          </h2>
          <div className="flex gap-1">
            <CollectionFormDialog
              title="Rename collection"
              description="The recipes in it stay where they are."
              collection={selected}
            >
              <Button variant="ghost" className="h-10">
                <Pencil aria-hidden />
                Rename
              </Button>
            </CollectionFormDialog>
            <Button
              ref={deleteButtonRef}
              variant="ghost"
              className="h-10"
              aria-haspopup="dialog"
              onClick={() => setIsDeleting(true)}
            >
              <Trash2 className="text-destructive" aria-hidden />
              Delete
            </Button>
          </div>
          <AlertDialog open={isDeleting} onOpenChange={setIsDeleting}>
            <AlertDialogContent
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                deleteButtonRef.current?.focus();
              }}
            >
              <AlertDialogHeader>
                <AlertDialogTitle className="wrap-anywhere">
                  Delete “{selected.name}”?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Only the collection is deleted. Its recipes stay saved.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => deleteCollection.mutate(selected.id)}
                  className="bg-destructive hover:bg-destructive/90 text-white"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}
    </div>
  );
};
