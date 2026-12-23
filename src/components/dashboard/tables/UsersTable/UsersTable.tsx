"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { use, useState } from "react";

import { UserEmailForm } from "@/components/dashboard/forms";
import {
  GenericConfirmModal,
  GenericModal,
} from "@/components/dashboard/modals";
import {
  Badge,
  Button,
  Input,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { PaginationContext } from "@/context";
import { canChangeRole } from "@/lib/roles";
import { useTRPC } from "@/trpc/react";
import {
  getUsersTableInput,
  type UserRole,
  type UserView,
  useDebouncedSearchQuery,
  useModalAction,
  useUsersActions,
  useUserViewFilter,
} from "@/utils/dashboard";

import {
  DateCell,
  TableColumn,
  TableDropdownActions,
  TableShell,
  useSyncTotalItems,
} from "../shared";

type ActionUser = { id: string; name: string | null };

type UserModalAction =
  | { type: "delete" | "email"; user: ActionUser }
  | { type: "role"; user: ActionUser; role: UserRole }
  | { type: "deleteStale"; olderThanDays: number };

const DAY = 24 * 60 * 60 * 1000;
const DEFAULT_STALE_DAYS = 30;

const USER_VIEWS: { value: UserView; label: string }[] = [
  { value: "all", label: "All" },
  { value: "verified", label: "Verified" },
  { value: "unverified", label: "Unverified" },
];

const USER_ROLES: UserRole[] = ["viewer", "editor", "admin"];

const ROLE_INFO = {
  viewer: {
    label: "a viewer",
    description: "They won't have access to the dashboard.",
  },
  editor: {
    label: "an editor",
    description:
      "They will be able to manage content, media and comments, but not users, emails, navigation, SEO or the audit log.",
  },
  admin: {
    label: "an admin",
    description:
      "They will get full access to the dashboard, except adding or removing admins, deleting accounts and emailing all subscribers.",
  },
} satisfies Record<UserRole, { label: string; description: string }>;

const formatWaiting = (createdAt: Date) => {
  const days = Math.floor((Date.now() - createdAt.getTime()) / DAY);
  return days === 1 ? "1 day" : `${days} days`;
};

export const UsersTable = () => {
  const api = useTRPC();
  const { pagination, sort } = use(PaginationContext)!;
  const search = useDebouncedSearchQuery();
  const { view, setView } = useUserViewFilter();
  const unverifiedView = view === "unverified";
  const [staleDays, setStaleDays] = useState(DEFAULT_STALE_DAYS);

  const {
    data: users,
    isLoading,
    isFetching,
    error,
  } = useQuery(
    api.authorized.user.getUsers.queryOptions(
      getUsersTableInput({
        query: search.debouncedQuery,
        sort,
        pagination,
        view,
      }),
      { placeholderData: keepPreviousData },
    ),
  );

  const { data: currentUser } = useQuery(
    api.authorized.user.getCurrentUser.queryOptions(),
  );
  const isOwner = currentUser?.role === "owner";
  const { action, setAction, clearAction } = useModalAction<UserModalAction>();
  const {
    handleSetUserRole,
    handleDeleteUser,
    handleResendVerification,
    handleDeleteStaleUnverified,
    handleSendEmail,
  } = useUsersActions();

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
        <Badge variant={role === "viewer" ? "secondary" : "default"}>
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
    ...(unverifiedView
      ? [
          {
            label: "Waiting",
            render: ({ createdAt }: UserItem) => formatWaiting(createdAt),
          },
        ]
      : []),
    {
      label: "Updated at",
      sortKey: "updatedAt",
      render: ({ updatedAt }) => <DateCell date={updatedAt} />,
      defaultHidden: true,
    },
    {
      label: "Actions",
      render: ({ id, name, email, role, emailVerified }) =>
        !currentUser || id === currentUser.id ? (
          // keeps the row as tall as rows that have the actions menu
          <div aria-hidden className="size-8" />
        ) : (
          <TableDropdownActions
            label={name ?? email}
            actions={[
              ...(emailVerified
                ? []
                : [
                    {
                      label: "Resend verification",
                      onClick: () => handleResendVerification({ id, name }),
                    },
                  ]),
              ...USER_ROLES.filter(
                (next) =>
                  next !== role && canChangeRole(currentUser.role, role, next),
              ).map((next) => ({
                label: `Make ${next}`,
                onClick: () =>
                  setAction({ type: "role", user: { id, name }, role: next }),
              })),
              {
                label: "Send email",
                onClick: () => setAction({ type: "email", user: { id, name } }),
              },
              ...(isOwner
                ? [
                    {
                      label: "Delete user",
                      onClick: () =>
                        setAction({ type: "delete", user: { id, name } }),
                      variant: "destructive" as const,
                    },
                  ]
                : []),
            ]}
          />
        ),
    },
  ];

  const actionUser = action && "user" in action ? action.user : undefined;
  const nextRole: UserRole = action?.type === "role" ? action.role : "viewer";
  const actionUserName = actionUser?.name || "this user";

  return (
    <TableShell
      search={search}
      searchPlaceholder="Search users"
      error={error}
      filters={
        <Tabs value={view} onValueChange={(next) => setView(next as UserView)}>
          <TabsList className="h-10 p-1">
            {USER_VIEWS.map(({ value, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="data-[state=active]:bg-card data-[state=active]:text-foreground px-4"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      }
      actions={
        unverifiedView &&
        isOwner && (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={1}
              value={Number.isNaN(staleDays) ? "" : staleDays}
              onChange={(event) => setStaleDays(event.target.valueAsNumber)}
              className="bg-card w-20"
              aria-label="Days since signup"
            />
            <Button
              variant="destructive"
              disabled={!Number.isInteger(staleDays) || staleDays < 1}
              onClick={() =>
                setAction({ type: "deleteStale", olderThanDays: staleDays })
              }
            >
              Delete older than {staleDays || "?"} days
            </Button>
          </div>
        )
      }
      isLoading={isLoading}
      isFetching={isFetching}
      columns={columns}
      data={users?.results ?? []}
    >
      <GenericConfirmModal
        open={action?.type === "role"}
        title={`Make ${actionUserName} ${ROLE_INFO[nextRole].label}?`}
        description={ROLE_INFO[nextRole].description}
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action?.type === "role")
            await handleSetUserRole(action.user, action.role);
        }}
      />

      {action?.type === "email" && (
        <GenericModal
          title={`Email ${actionUserName}`}
          open
          handleClose={clearAction}
          content={
            <UserEmailForm
              onSubmit={(values) =>
                handleSendEmail(action.user, values, clearAction)
              }
            />
          }
        />
      )}

      <GenericConfirmModal
        open={action?.type === "delete"}
        title={`Delete ${actionUserName}?`}
        description="The account will be permanently deleted, along with all of its comments, replies to them by other people, ratings and bookmarks. This action cannot be undone."
        confirmText="Delete"
        confirmVariant="destructive"
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action?.type === "delete") await handleDeleteUser(action.user);
        }}
      />

      <GenericConfirmModal
        open={action?.type === "deleteStale"}
        title="Delete unverified users?"
        description={`Every unverified viewer account created more than ${action?.type === "deleteStale" ? action.olderThanDays : staleDays} days ago will be permanently deleted. Editors and admins are never included. This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action?.type === "deleteStale")
            await handleDeleteStaleUnverified(action.olderThanDays);
        }}
      />
    </TableShell>
  );
};
