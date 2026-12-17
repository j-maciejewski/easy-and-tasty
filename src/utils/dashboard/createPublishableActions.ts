import { runAction } from "./runAction";

interface PublishableMutations<V> {
  add: (values: V) => Promise<unknown>;
  edit: (input: V & { id: number }) => Promise<unknown>;
  remove: (id: number) => Promise<unknown>;
  publish: (id: number) => Promise<unknown>;
  unpublish: (id: number) => Promise<unknown>;
  bulkSetPublished: (input: {
    ids: number[];
    published: boolean;
  }) => Promise<unknown>;
  bulkDelete: (input: { ids: number[] }) => Promise<unknown>;
}

interface PublishableOptions<V> {
  noun: string;
  plural: string;
  mutations: PublishableMutations<V>;
  refresh: () => Promise<unknown>;
  /** Called after edit/publish/unpublish of a single item. */
  invalidateItem?: (id: number) => unknown;
}

export const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

export const createPublishableActions = <V>({
  noun,
  plural,
  mutations,
  refresh,
  invalidateItem,
}: PublishableOptions<V>) => {
  const countItems = (count: number) =>
    `${count} ${count === 1 ? noun : plural}`;

  const single =
    (
      mutate: (id: number) => Promise<unknown>,
      done: string,
      doing: string,
      invalidate = true,
    ) =>
    (id: number, onSuccess?: () => void) =>
      runAction(
        async () => {
          await mutate(id);
          await refresh();
          if (invalidate) void invalidateItem?.(id);
        },
        `${capitalize(noun)} was ${done}.`,
        `There was an error while ${doing} the ${noun}.`,
        onSuccess,
      );

  return {
    handleCreate: (values: V, onSuccess?: (id?: number) => void) =>
      runAction(
        async () => {
          const created = await mutations.add(values);
          await refresh();
          return created as { id?: number } | undefined;
        },
        `${capitalize(noun)} was added.`,
        `There was an error while adding the ${noun}.`,
        (created) => onSuccess?.(created?.id),
      ),
    handleUpdate: (id: number, values: V, onSuccess?: () => void) =>
      single(
        () => mutations.edit({ id, ...values }),
        "modified",
        "modifying",
      )(id, onSuccess),
    handleDelete: single(mutations.remove, "deleted", "deleting", false),
    handlePublish: single(mutations.publish, "published", "publishing"),
    handleUnpublish: single(mutations.unpublish, "unpublished", "unpublishing"),
    handleBulkSetPublished: (
      ids: number[],
      published: boolean,
      onSuccess?: () => void,
    ) =>
      runAction(
        async () => {
          await mutations.bulkSetPublished({ ids, published });
          await refresh();
        },
        `${countItems(ids.length)} ${published ? "published" : "unpublished"}.`,
        `There was an error while ${published ? "publishing" : "unpublishing"} the ${plural}.`,
        onSuccess,
      ),
    handleBulkDelete: (ids: number[], onSuccess?: () => void) =>
      runAction(
        async () => {
          await mutations.bulkDelete({ ids });
          await refresh();
        },
        `${countItems(ids.length)} deleted.`,
        `There was an error while deleting the ${plural}.`,
        onSuccess,
      ),
    countItems,
  };
};

export type PublishableActions = Omit<
  ReturnType<typeof createPublishableActions>,
  "handleCreate" | "handleUpdate"
>;
