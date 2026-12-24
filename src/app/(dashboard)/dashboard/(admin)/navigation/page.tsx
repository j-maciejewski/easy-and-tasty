"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import {
  ListSkeleton,
  NavigationItemForm,
  PageHeader,
  ResetOnVisit,
  SortableNavigation,
} from "@/components/dashboard";
import {
  useLeaveGuard,
  useSyncedState,
} from "@/components/dashboard/forms/shared";
import {
  GenericConfirmModal,
  GuardedDialog,
} from "@/components/dashboard/modals";
import { AddButton } from "@/components/dashboard/tables/shared";
import {
  Button,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";
import { useTRPC } from "@/trpc/react";

type Navigation = {
  label: string;
  href?: string;
  sublinks: {
    label: string;
    href: string;
  }[];
}[];

function parseNavigation(navigation: Navigation) {
  return navigation.map((item, itemIdx) => ({
    id: `${itemIdx}`,
    label: item.label,
    href: item.href,
    ...(item.sublinks && item.sublinks.length > 0
      ? {
          children: item.sublinks.map((sublink, sublinkIdx) => ({
            id: `${itemIdx}-${sublinkIdx}`,
            label: sublink.label,
            href: sublink.href,
            canRootHaveChildren: false,
          })),
        }
      : {}),
  }));
}

// Serializes the user-visible content of the navigation (ignoring generated
// ids and empty-vs-missing sublinks) so local edits can be compared with
// the saved version.
function serializeNavigation(navigation: NavigationItem[]) {
  return JSON.stringify(
    navigation.map(({ label, href, children }) => ({
      label,
      href,
      sublinks: (children ?? []).map((child) => ({
        label: child.label,
        href: child.href,
      })),
    })),
  );
}

const toSavedNavigation = (navigation: NavigationItem[]) =>
  navigation.map(({ label, href, children }) => ({
    label,
    href,
    sublinks: children?.map((child) => ({
      label: child.label,
      href: child.href,
    })),
  }));

export default function () {
  return (
    <ResetOnVisit>
      <NavigationEditor />
    </ResetOnVisit>
  );
}

function NavigationEditor() {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const { data: savedNavigation, isLoading } = useQuery(
    api.authorized.navigation.getNavigation.queryOptions(),
  );
  const updateNavigation = useMutation(
    api.authorized.navigation.updateNavigation.mutationOptions(),
  );

  const parsedSavedNavigation = parseNavigation(savedNavigation ?? []);

  const [navigation, setNavigation, navigationChanged] = useSyncedState<
    NavigationItem[]
  >(parsedSavedNavigation, serializeNavigation);
  const { leaveModal } = useLeaveGuard(navigationChanged);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<NavigationItem | null>(null);

  const sublinks = navigation.flatMap(({ children }) => children ?? []);
  const sublinksCount =
    navigation.find(({ id }) => id === deletingItem?.id)?.children?.length ?? 0;

  async function handleSubmit() {
    // An item without a link becomes a sublink when dragged under another item.
    const unlinked = sublinks.find(({ href }) => !href?.trim());
    if (unlinked) {
      toast.error(
        `"${unlinked.label}" is a sublink, so it needs a link. Edit it to add one.`,
      );
      return;
    }

    try {
      const navigationWithoutIds = toSavedNavigation(navigation);
      await updateNavigation.mutateAsync(navigationWithoutIds);
      queryClient.setQueryData(
        api.authorized.navigation.getNavigation.queryKey(),
        navigationWithoutIds.map((item) => ({
          ...item,
          sublinks: item.sublinks ?? [],
        })),
      );

      toast.success("Navigation was updated.");
    } catch (error) {
      toast.error(
        (error as Error)?.message ??
          "There was an error while updating navigation.",
      );
    }
  }

  const openEditDialog = (item: NavigationItem | null) => {
    setEditingItem(item);
    setEditDialogOpen(true);
  };

  const handleDelete = (item: NavigationItem) => {
    setDeletingItem(item);
    setDeleteDialogOpen(true);
  };

  const onDelete = (itemId: string) => {
    setNavigation((prev) =>
      prev
        .filter((item) => item.id !== itemId)
        .map((item) =>
          item.children?.some((child) => child.id === itemId)
            ? {
                ...item,
                children: item.children.filter((child) => child.id !== itemId),
              }
            : item,
        ),
    );
  };

  return (
    <div>
      <PageHeader
        title="Navigation"
        description="Links in the site header. Drag to reorder, then save."
      >
        <AddButton onClick={() => openEditDialog(null)} label="New item" />
        <Button
          disabled={
            !savedNavigation || !navigationChanged || updateNavigation.isPending
          }
          onClick={handleSubmit}
        >
          {updateNavigation.isPending && (
            <LoaderCircle className="animate-spin" />
          )}
          Save
        </Button>
      </PageHeader>
      {isLoading ? (
        <ListSkeleton rows={5} />
      ) : !savedNavigation ? (
        <p className="text-destructive rounded-lg border border-dashed p-6 text-center text-sm">
          Couldn't load navigation. Reload the page to try again.
        </p>
      ) : navigation.length ? (
        <SortableNavigation
          navigation={navigation}
          handleEdit={openEditDialog}
          handleDelete={handleDelete}
          setNavigation={setNavigation}
        />
      ) : (
        <p className="text-muted-foreground rounded-lg border border-dashed p-6 text-center text-sm">
          No navigation items yet.
        </p>
      )}
      <GuardedDialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-h-[calc(100%-4rem)] overflow-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Edit navigation item" : "Add navigation item"}
            </DialogTitle>
            <DialogDescription>
              Set the label, link and sublinks for this navigation item.
            </DialogDescription>
          </DialogHeader>
          <NavigationItemForm
            data={editingItem!}
            isSublink={sublinks.some(({ id }) => id === editingItem?.id)}
            onSubmit={(values) => {
              const edit = <T extends { id: string }>(item: T) =>
                item.id === editingItem?.id ? { ...item, ...values } : item;

              setNavigation((prev) =>
                editingItem
                  ? prev.map((item) =>
                      item.children
                        ? { ...edit(item), children: item.children.map(edit) }
                        : edit(item),
                    )
                  : prev.concat({ id: crypto.randomUUID(), ...values }),
              );
              setEditDialogOpen(false);
            }}
          />
          <DialogClose />
        </DialogContent>
      </GuardedDialog>
      <GenericConfirmModal
        title={`Delete "${deletingItem?.label}"?`}
        description={`${
          sublinksCount
            ? `Its ${sublinksCount} ${sublinksCount === 1 ? "sublink" : "sublinks"} will be deleted too. `
            : ""
        }The site changes once you save.`}
        confirmText="Delete"
        confirmVariant="destructive"
        open={deleteDialogOpen}
        handleClose={() => setDeleteDialogOpen(false)}
        handleConfirm={() => deletingItem && onDelete(deletingItem.id)}
      />
      {leaveModal}
    </div>
  );
}
