import clsx from "clsx";
import type { HTMLAttributes } from "react";

export const FullWidthWrapper = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={clsx(
      "relative right-[50%] left-[50%] mx-[-50vw] w-[100vw]",
      className,
    )}
    {...props}
  />
);
