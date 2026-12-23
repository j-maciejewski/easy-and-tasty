"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "@/components/app/toast";
import {
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Label,
  Skeleton,
} from "@/components/ui";
import { type RouterOutputs, useTRPC } from "@/trpc/react";

import { CollectionForm } from "./CollectionForm";

type Collection = RouterOutputs["authenticated"]["collection"]["list"][number];

const CollectionCheckbox = ({
  collection,
  recipeId,
}: {
  collection: Collection;
  recipeId: number;
}) => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const { mutate, isPending, variables } = useMutation(
    api.authenticated.collection.setRecipe.mutationOptions({
      onError: (error) => toast.error(error.message),
      onSettled: () =>
        queryClient.invalidateQueries(
          api.authenticated.collection.list.queryFilter(),
        ),
    }),
  );

  return (
    <Label className="hover:bg-accent min-h-11 cursor-pointer gap-3 rounded-md px-2 py-2 leading-snug">
      <Checkbox
        checked={
          isPending
            ? variables.included
            : collection.recipeIds.includes(recipeId)
        }
        onCheckedChange={(checked) => {
          if (isPending) return;
          mutate({
            collectionId: collection.id,
            recipeId,
            included: checked === true,
          });
        }}
      />
      <span className="min-w-0 wrap-anywhere">{collection.name}</span>
    </Label>
  );
};

interface CollectionPickerProps {
  recipeId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Radix only restores focus to its own trigger, so the caller does it */
  returnFocus: () => void;
}

export default function CollectionPicker({
  recipeId,
  open,
  onOpenChange,
  returnFocus,
}: CollectionPickerProps) {
  const api = useTRPC();
  const { data: collections, isError } = useQuery(
    api.authenticated.collection.list.queryOptions(),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="outline-none sm:max-w-md"
        // The name field would otherwise open the phone keyboard over the list
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocus();
        }}
      >
        <DialogHeader>
          <DialogTitle>Add to a collection</DialogTitle>
          <DialogDescription>
            {collections?.length === 0
              ? "Group saved recipes under names like Weeknight, Christmas or Baking. Only you can see them."
              : "Only you can see your collections."}
          </DialogDescription>
        </DialogHeader>
        {collections ? (
          collections.length > 0 && (
            <ul className="-mx-2 max-h-[40dvh] overflow-y-auto">
              {collections.map((collection) => (
                <li key={collection.id}>
                  <CollectionCheckbox
                    collection={collection}
                    recipeId={recipeId}
                  />
                </li>
              ))}
            </ul>
          )
        ) : isError ? (
          <p role="alert" className="text-destructive text-sm">
            Your collections couldn't be loaded.
          </p>
        ) : (
          <Skeleton className="h-11" />
        )}
        <CollectionForm recipeId={recipeId} />
      </DialogContent>
    </Dialog>
  );
}
