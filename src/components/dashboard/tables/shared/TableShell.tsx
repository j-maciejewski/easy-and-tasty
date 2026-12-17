import { Columns3 } from "lucide-react";
import type { ReactNode } from "react";

import { DataTable } from "@/components/dashboard/DataTable";
import { ErrorCatcher } from "@/components/dashboard/ErrorCatcher";
import { MultiSelect } from "@/components/dashboard/MultiSelect";
import { Button } from "@/components/ui";
import type { useDebouncedSearchQuery } from "@/utils/dashboard";
import { useColumnsToggler } from "@/utils/dashboard";

import { ActiveFilter } from "./ActiveFilter";
import { SearchBar } from "./SearchBar";
import { TableToolbar } from "./TableToolbar";

interface TableShellProps<T, K extends React.Key>
  extends Omit<DataTable.Props<T, K>, "hiddenColumns"> {
  search: ReturnType<typeof useDebouncedSearchQuery>;
  searchPlaceholder: string;
  storageKey?: string;
  error?: unknown;
  filters?: ReactNode;
  actions?: ReactNode;
  activeFilters?: ReactNode;
  children?: ReactNode;
}

export const TableShell = <T, K extends React.Key>({
  search: { query, setQuery, debouncedQuery, clearQuery },
  searchPlaceholder,
  storageKey,
  error,
  filters,
  actions,
  activeFilters,
  children,
  ...tableProps
}: TableShellProps<T, K>) => {
  const { hiddenColumns, toggleColumn } = useColumnsToggler(
    tableProps.columns
      .filter(({ defaultHidden }) => defaultHidden)
      .map(({ label }) => label),
    storageKey,
  );

  return (
    <ErrorCatcher errors={[(error ?? null) as Error | null]}>
      <div>
        <TableToolbar
          search={
            <SearchBar
              placeholder={searchPlaceholder}
              value={query}
              onChange={setQuery}
            />
          }
          filters={filters}
          actions={
            <>
              <MultiSelect
                label="Columns"
                options={tableProps.columns.map(({ label }) => ({
                  label,
                  value: label,
                  checked: !hiddenColumns.includes(label),
                }))}
                toggleOption={toggleColumn}
              >
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-card"
                  aria-label="Toggle columns"
                >
                  <Columns3 />
                </Button>
              </MultiSelect>
              {actions}
            </>
          }
        />
        <div className="mb-6 flex flex-wrap gap-2 empty:hidden">
          {debouncedQuery && (
            <ActiveFilter
              content={<>Query: {debouncedQuery}</>}
              onClear={clearQuery}
            />
          )}
          {activeFilters}
        </div>

        <DataTable hiddenColumns={hiddenColumns} {...tableProps} />

        {children}
      </div>
    </ErrorCatcher>
  );
};
