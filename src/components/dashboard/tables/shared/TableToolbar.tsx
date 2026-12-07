import { ReactNode } from "react";

interface TableToolbarProps {
  search: ReactNode;
  actions: ReactNode;
  filters?: ReactNode;
}

export const TableToolbar = ({
  search,
  actions,
  filters,
}: TableToolbarProps) => {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2 md:flex-nowrap md:justify-between md:gap-3">
      <div className="flex flex-1 flex-wrap items-center gap-2 max-md:contents">
        {search}
        {filters}
      </div>
      <div className="flex flex-wrap items-center gap-2 max-md:ml-auto md:justify-end">
        {actions}
      </div>
    </div>
  );
};
