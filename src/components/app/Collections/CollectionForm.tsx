"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useId, useState } from "react";

import { Button, Input, Label } from "@/components/ui";
import { COLLECTION_NAME_MAX } from "@/constants/site";
import { useTRPC } from "@/trpc/react";

interface CollectionFormProps {
  /** Renames this collection instead of creating one */
  collection?: { id: number; name: string };
  /** Saved recipe to put in the new collection */
  recipeId?: number;
  onDone?: (id: number) => void;
}

export const CollectionForm = ({
  collection,
  recipeId,
  onDone,
}: CollectionFormProps) => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const inputId = useId();
  const [name, setName] = useState(collection?.name ?? "");

  const options = {
    onSettled: () =>
      queryClient.invalidateQueries(
        api.authenticated.collection.list.queryFilter(),
      ),
  };
  const create = useMutation(
    api.authenticated.collection.create.mutationOptions(options),
  );
  const rename = useMutation(
    api.authenticated.collection.rename.mutationOptions(options),
  );
  const { error, isPending } = collection ? rename : create;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isPending || !name.trim()) return;

    if (collection) {
      rename.mutate(
        { id: collection.id, name },
        { onSuccess: () => onDone?.(collection.id) },
      );
    } else {
      create.mutate(
        { name, recipeId },
        {
          onSuccess: (id) => {
            setName("");
            onDone?.(id);
          },
        },
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Label htmlFor={inputId}>
        {collection ? "Name" : "New collection name"}
      </Label>
      <div className="flex gap-2">
        <Input
          id={inputId}
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={COLLECTION_NAME_MAX}
          placeholder="Weeknight"
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
        />
        <Button type="submit" disabled={!name.trim()} aria-busy={isPending}>
          {collection ? "Rename" : "Create"}
        </Button>
      </div>
      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-destructive text-sm"
        >
          {error.data?.code === "CONFLICT"
            ? "You already have a collection with this name."
            : error.message}
        </p>
      )}
    </form>
  );
};
