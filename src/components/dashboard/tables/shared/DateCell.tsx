interface DateCellProps {
  date: string | Date | null | undefined;
}

export const DateCell = ({ date }: DateCellProps) => {
  return date ? (
    <span className="whitespace-nowrap">
      {new Date(date).toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })}
    </span>
  ) : null;
};
