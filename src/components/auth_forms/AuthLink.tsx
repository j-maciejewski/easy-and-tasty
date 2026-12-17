import clsx from "clsx";
import Link from "next/link";

import { Button } from "@/components/ui";

type AuthLinkProps = { text: string; className?: string } & (
  | { href: string }
  | { callback: () => void }
);

export const AuthLink = (props: AuthLinkProps) => {
  if ("href" in props) {
    return (
      <Link href={props.href} className={clsx("underline", props.className)}>
        {props.text}
      </Link>
    );
  }
  return (
    <Button
      onClick={props.callback}
      className={clsx(
        "h-auto p-0 font-normal text-inherit underline",
        props.className,
      )}
      variant="link"
      type="button"
    >
      {props.text}
    </Button>
  );
};
