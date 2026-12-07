"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { NavigationItemForm } from "@/components/dashboard/forms/NavigationItemForm";
import { SortableNavigation } from "@/components/dashboard/SortableNavigation";
import { AddButton } from "@/components/dashboard/tables/shared";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

export default function () {
  const utils = api.useUtils();
  const { data: savedNavigation, isLoading } =
    api.authorized.navigation.getNavigation.useQuery();
  const updateNavigation =
    api.authorized.navigation.updateNavigation.useMutation();

  const parsedSavedNavigation = useMemo(
    () => parseNavigation(savedNavigation ?? []),
    [savedNavigation],
  );

  const [navigation, setNavigation] = useState<NavigationItem[]>(
    parsedSavedNavigation,
  );

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<NavigationItem | null>(null);

  const [navigationChanged, setNavigationChanged] = useState(false);

  async function handleSubmit() {
    try {
      const navigationWithoutIds = navigation.map((item) => {
        const { label, href, children } = item;
        const parsedChildren = children?.map(
          ({ label: _label, href: _href }) => ({ label: _label, href: _href }),
        );

        return {
          label,
          href,
          sublinks: parsedChildren,
        };
      });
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

  useEffect(() => {
    setNavigationChanged(
      serializeNavigation(parsedSavedNavigation) !==
        serializeNavigation(navigation),
    );
  }, [navigation, parsedSavedNavigation]);

  // Sync local state with the saved navigation, but only when the local copy
  // has no unsaved edits (it matches the previous or the new saved version),
  // so edits made while a save or refetch is in flight are kept.
  const previousSavedNavigation = useRef(parsedSavedNavigation);
  useEffect(() => {
    const previous = serializeNavigation(previousSavedNavigation.current);
    const next = serializeNavigation(parsedSavedNavigation);
    previousSavedNavigation.current = parsedSavedNavigation;

    setNavigation((current) => {
      const local = serializeNavigation(current);
      return local === previous || local === next
        ? parsedSavedNavigation
        : current;
    });
  }, [parsedSavedNavigation]);

  if (isLoading) return "Loading...";

  const handleAdd = () => {
    setEditingItem(null);
    setEditDialogOpen(true);
  };

  const handleEdit = (item: NavigationItem) => {
    setEditingItem(item);
    setEditDialogOpen(true);
  };

  const handleDelete = (item: NavigationItem) => {
    setDeletingItem(item);
    setDeleteDialogOpen(true);
  };

  const onDelete = (itemId: string) => {
    setNavigation((prev) => {
      const filteredNavigation = prev.reduce<NavigationItem[]>((acc, curr) => {
        if (curr.id === itemId) {
          return acc;
        }

        if (curr.children) {
          const filteredChildren = curr.children.filter(
            (child) => child.id !== itemId,
          );
          if (filteredChildren.length !== curr.children.length) {
            return acc.concat({ ...curr, children: filteredChildren });
          }
        }
        return acc.concat(curr);
      }, []);

      return filteredNavigation;
    });
    setDeleteDialogOpen(false);
  };

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <AddButton onClick={handleAdd} label="New item" />
      </div>
      {navigation.length ? (
        <SortableNavigation
          navigation={navigation}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          setNavigation={setNavigation}
        />
      ) : (
        <p className="text-muted-foreground text-sm italic">
          Navigation not configured
        </p>
      )}
      <Button
        className="mt-4 ml-auto block"
        size="sm"
        disabled={!navigationChanged}
        onClick={handleSubmit}
      >
        Save
      </Button>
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
              setNavigation((prev) => {
                if (editingItem) {
                  return prev.map((item) => {
                    if (item.id === editingItem?.id) {
                      return { ...item, ...values };
                    }

                    if (item.children) {
                      return {
                        ...item,
                        children: item.children.map((child) => {
                          if (child.id === editingItem?.id) {
                            return { ...child, ...values };
                          }
                          return child;
                        }),
                      };
                    }

                    return item;
                  });
                }

                return prev.concat({ id: crypto.randomUUID(), ...values });
              });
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
