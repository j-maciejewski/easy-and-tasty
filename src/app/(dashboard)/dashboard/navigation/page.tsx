"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import {
  ListSkeleton,
  NavigationItemForm,
  PageHeader,
  SortableNavigation,
} from "@/components/dashboard";
import { useSyncedState } from "@/components/dashboard/forms/shared";
import { AddButton } from "@/components/dashboard/tables/shared";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";
import { api } from "@/trpc/react";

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
  const utils = api.useUtils();
  const { data: savedNavigation, isLoading } =
    api.authorized.navigation.getNavigation.useQuery();
  const updateNavigation =
    api.authorized.navigation.updateNavigation.useMutation();

  const parsedSavedNavigation = parseNavigation(savedNavigation ?? []);

  const [navigation, setNavigation, navigationChanged] = useSyncedState<
    NavigationItem[]
  >(parsedSavedNavigation, serializeNavigation);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<NavigationItem | null>(null);

  async function handleSubmit() {
    try {
      const navigationWithoutIds = toSavedNavigation(navigation);
      await updateNavigation.mutateAsync(navigationWithoutIds);
      utils.authorized.navigation.getNavigation.setData(
        undefined,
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
    setDeleteDialogOpen(false);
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
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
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
      </Dialog>
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{deletingItem?.label}"? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => onDelete(deletingItem?.id!)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
