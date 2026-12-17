"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { use } from "react";

import { GenericConfirmModal } from "@/components/dashboard/modals";
import { Badge } from "@/components/ui";
import { PaginationContext } from "@/context";
import { api } from "@/trpc/react";
import {
  getUsersTableInput,
  useDebouncedSearchQuery,
  useModalAction,
  useUsersActions,
} from "@/utils/dashboard";

import {
  DateCell,
  TableColumn,
  TableDropdownActions,
  TableShell,
  useSyncTotalItems,
} from "../shared";

type UserModalAction = {
  type: "role" | "delete";
  user: { id: string; name: string | null; role: "viewer" | "editor" };
};

export const UsersTable = () => {
  const { pagination, sort, handleChangePage } = use(PaginationContext)!;
  const search = useDebouncedSearchQuery(() => handleChangePage(1));

  const {
    data: users,
    isLoading,
    isFetching,
    error,
  } = api.authorized.user.getUsers.useQuery(
    getUsersTableInput({ query: search.debouncedQuery, sort, pagination }),
    { placeholderData: keepPreviousData },
  );

  const { data: currentUser } = api.authorized.user.getCurrentUser.useQuery();
  const { action, setAction, clearAction } = useModalAction<UserModalAction>();
  const { handleSetUserRole, handleDeleteUser } = useUsersActions();

  useSyncTotalItems(users?.pagination?.hitsCount, { trigger: users });

  type UserItem = NonNullable<typeof users>["results"][number];

  const columns: TableColumn<UserItem>[] = [
    {
      label: "Name",
      sortKey: "name",
      render: ({ name }) =>
        name ?? <span className="text-muted-foreground">-</span>,
    },
    {
      label: "Email",
      sortKey: "email",
      render: ({ email }) => email,
    },
    {
      label: "Role",
      sortKey: "role",
      render: ({ role }) => (
        <Badge variant={role === "editor" ? "default" : "secondary"}>
          {role}
        </Badge>
      ),
    },
    {
      label: "Email verified",
      sortKey: "emailVerified",
      render: ({ emailVerified }) => <DateCell date={emailVerified} />,
      defaultHidden: true,
    },
    {
      label: "Created at",
      sortKey: "createdAt",
      render: ({ createdAt }) => <DateCell date={createdAt} />,
    },
    {
      label: "Updated at",
      sortKey: "updatedAt",
      render: ({ updatedAt }) => <DateCell date={updatedAt} />,
      defaultHidden: true,
    },
    {
      label: "Actions",
      render: ({ id, name, role }) =>
        !currentUser || id === currentUser.id ? (
          // keeps the row as tall as rows that have the actions menu
          <div aria-hidden className="size-8" />
        ) : (
          <TableDropdownActions
            actions={[
              {
                label: role === "editor" ? "Make viewer" : "Make editor",
                onClick: () =>
                  setAction({ type: "role", user: { id, name, role } }),
              },
              {
                label: "Delete user",
                onClick: () =>
                  setAction({ type: "delete", user: { id, name, role } }),
                variant: "destructive",
              },
            ]}
          />
        ),
    },
  ];

  const actionUserName = action?.user.name || "this user";

  return (
    <TableShell
      search={search}
      searchPlaceholder="Search users"
      error={error}
      isLoading={isLoading}
      isFetching={isFetching}
      columns={columns}
      data={users?.results ?? []}
    >
      <GenericConfirmModal
        open={action?.type === "role"}
        title={
          action?.user.role === "editor"
            ? `Make ${actionUserName} a viewer?`
            : `Make ${actionUserName} an editor?`
        }
        description={
          action?.user.role === "editor"
            ? "They will lose access to the dashboard."
            : "They will get full access to the dashboard, including managing content and users."
        }
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action?.type === "role")
            await handleSetUserRole(
              action.user,
              action.user.role === "editor" ? "viewer" : "editor",
            );
        }}
      />

      <GenericConfirmModal
        open={action?.type === "delete"}
        title={`Delete ${actionUserName}?`}
        description="The account will be permanently deleted, along with all of its comments, ratings and bookmarks. This action cannot be undone."
        confirmText="Delete"
        confirmVariant="destructive"
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action?.type === "delete") await handleDeleteUser(action.user);
        }}
      />
    </TableShell>
  );
};
