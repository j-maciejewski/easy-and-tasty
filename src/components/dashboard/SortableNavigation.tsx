"use client";

import {
  SimpleTreeItemWrapper,
  SortableTree,
  TreeItemComponentProps,
  TreeItems,
} from "dnd-kit-sortable-tree";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { createContext, forwardRef, use } from "react";

import { Button } from "@/components/ui";

// Navigation supports two levels: only childless items may be nested under a top-level item.
const withDepthLimit = (navigation: NavigationItem[]) =>
  navigation.map((item) => ({
    ...item,
    canHaveChildren: (dragItem: { children?: unknown[] }) =>
      !dragItem.children?.length,
    children: item.children?.map((child) => ({
      ...child,
      canHaveChildren: false,
    })),
  })) as TreeItems<NavigationItem>;

const withoutDepthLimit = (items: TreeItems<NavigationItem>) =>
  items.map(({ canHaveChildren: _, children, ...item }) => ({
    ...item,
    children: children?.map(
      ({ canHaveChildren: _, children: __, ...child }) => child,
    ),
  })) as NavigationItem[];

type NavigationActions = {
  handleEdit: (item: Omit<NavigationItem, "children">) => void;
  handleDelete: (item: Omit<NavigationItem, "children">) => void;
};

// The tree library takes a component type, so it must be stable across renders; actions reach it via context.
const NavigationActionsContext = createContext<NavigationActions>({
  handleEdit: () => {},
  handleDelete: () => {},
});

const TreeItem = forwardRef<
  HTMLDivElement,
  TreeItemComponentProps<NavigationItem>
>((props, ref) => {
  const { handleEdit, handleDelete } = use(NavigationActionsContext);

  return (
    <SimpleTreeItemWrapper
      {...props}
      ref={ref}
      showDragHandle={false}
      disableCollapseOnItemClick={true}
      hideCollapseButton={true}
      className="[&>div]:border-border! text-sm [&>div]:my-1 [&>div]:rounded-lg [&>div]:px-3 [&>div]:py-1.5"
    >
      <div
        className="text-foreground flex w-full items-center text-sm"
        ref={ref}
      >
        <GripVertical className="text-muted-foreground mr-2 size-4" />
        <span>{props.item.label}</span>
        {props.item.href && (
          <span className="text-muted-foreground ml-3 font-mono text-xs">
            {props.item.href}
          </span>
        )}
        <div className="ml-auto flex gap-1">
          {(
            [
              ["Edit", Pencil, handleEdit],
              ["Delete", Trash2, handleDelete],
            ] as const
          ).map(([action, Icon, onClick]) => (
            <Button
              key={action}
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground size-7"
              onClick={() => onClick(props.item)}
              aria-label={`${action} navigation item ${props.item.label}`}
            >
              <Icon />
            </Button>
          ))}
        </div>
      </div>
    </SimpleTreeItemWrapper>
  );
});
TreeItem.displayName = "TreeItem";

export const SortableNavigation = ({
  navigation,
  handleEdit,
  handleDelete,
  setNavigation,
}: {
  navigation: NavigationItem[];
  setNavigation: (navigation: NavigationItem[]) => void;
  handleEdit: (item: Omit<NavigationItem, "children">) => void;
  handleDelete: (item: Omit<NavigationItem, "children">) => void;
}) => {
  return (
    <NavigationActionsContext value={{ handleEdit, handleDelete }}>
      <div className="bg-card rounded-lg border p-4">
        <SortableTree
          items={withDepthLimit(navigation)}
          onItemsChanged={(items) => setNavigation(withoutDepthLimit(items))}
          dropAnimation={null}
          TreeItemComponent={TreeItem}
        />
      </div>
    </NavigationActionsContext>
  );
};
