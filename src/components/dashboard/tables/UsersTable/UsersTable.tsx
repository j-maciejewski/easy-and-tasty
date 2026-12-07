"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { use, useEffect } from "react";

import { DataTable } from "@/components/dashboard/DataTable";
import { ErrorCatcher } from "@/components/dashboard/ErrorCatcher";
import { GenericConfirmModal } from "@/components/dashboard/modals/GenericConfirmModal";
import { Badge } from "@/components/ui/badge";
import { PaginationContext } from "@/context/PaginationProvider";
import { api } from "@/trpc/react";
import { useColumnsToggler } from "@/utils/dashboard/useColumnsToggler";
import { useModalAction } from "@/utils/dashboard/useModalAction";
import { useDebouncedSearchQuery } from "@/utils/dashboard/useSearchQuery";
import { useUsersActions } from "@/utils/dashboard/useUsersActions";

import {
  ActiveFilter,
  ColumnsToggler,
  DateCell,
  SearchBar,
  TableColumn,
  TableDropdownActions,
  TableToolbar,
} from "../shared";

type UserModalAction = {
  type: "role" | "delete";
  user: { id: string; name: string | null; role: "viewer" | "editor" };
};

export const UsersTable = () => {
  const { pagination, sort, handleChangePage, setTotalItemsCount } =
    use(PaginationContext)!;
  const { query, setQuery, debouncedQuery, clearQuery } =
    useDebouncedSearchQuery(() => handleChangePage(1));

  const {
    data: users,
    isLoading: usersLoading,
    isFetching: usersFetching,
    error: usersError,
  } = api.authorized.user.getUsers.useQuery(
    {
      query: debouncedQuery,
      orderBy: sort.key ?? "createdAt",
      orderDir: sort.key ? sort.order : "desc",
      page: pagination.currentPage,
      limit: pagination.itemsPerPage,
    },
    { placeholderData: keepPreviousData },
  );

  const { data: currentUser } = api.authorized.user.getCurrentUser.useQuery();
  const { action, setAction, clearAction } = useModalAction<UserModalAction>();
  const { handleSetUserRole, handleDeleteUser } = useUsersActions();

  // biome-ignore lint/correctness/useExhaustiveDependencies: explanation
  useEffect(() => {
    if (!users?.pagination) return;

    const { hitsCount } = users.pagination;
    setTotalItemsCount(hitsCount);

    // Deleting the last row(s) of the last page leaves the current page empty;
    // jump to the last page that still has data.
    if (
      pagination.currentPage > 1 &&
      (pagination.currentPage - 1) * pagination.itemsPerPage >= hitsCount
    )
      handleChangePage(
        Math.max(1, Math.ceil(hitsCount / pagination.itemsPerPage)),
      );
  }, [users]);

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

  const { hiddenColumns, toggleColumn } = useColumnsToggler(
    columns
      .filter(({ defaultHidden }) => defaultHidden)
      .map(({ label }) => label),
  );

  const actionUserName = action?.user.name || "this user";

  return (
    <ErrorCatcher errors={[usersError] as (Error | null)[]}>
      <div>
        <TableToolbar
          search={
            <SearchBar
              placeholder="Search users..."
              value={query}
              onChange={setQuery}
            />
          }
          actions={
            <ColumnsToggler
              columnNames={columns.map(({ label }) => label)}
              hiddenColumns={hiddenColumns}
              toggleColumn={toggleColumn}
            />
          }
        />
        <div className="mb-6 empty:hidden">
          {debouncedQuery && (
            <ActiveFilter
              content={<>Query: {debouncedQuery}</>}
              onClear={clearQuery}
            />
          )}
        </div>

        <DataTable
          isLoading={usersLoading}
          isFetching={usersFetching}
          hiddenColumns={hiddenColumns}
          columns={columns}
          data={users?.results ?? []}
          getRowKey={({ id }) => id}
        />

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
            if (action?.type !== "role") return;
            await handleSetUserRole(
              action.user,
              action.user.role === "editor" ? "viewer" : "editor",
            );
            clearAction();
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
            if (action?.type !== "delete") return;
            await handleDeleteUser(action.user);
            clearAction();
          }}
        />
      </div>
    </ErrorCatcher>
  );
};
