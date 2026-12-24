import Link from "next/link";

import {
  Breadcrumbs,
  EmptyState,
  PageHeading,
  PRIORITY_CARDS,
  RetryImage,
} from "@/components/app";
import { Path } from "@/config/paths";
import { getMenus, getSeoMetadata } from "@/lib/data";

export const generateMetadata = () =>
  getSeoMetadata("menus", "Menus", Path.MENUS);

export default async function () {
  const menus = await getMenus();

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[{ label: "Menus", href: Path.MENUS, active: true }]}
      />
      <PageHeading
        title="Menus"
        description="Whole meals, from the first bite to the last"
      />
      {menus.length > 0 ? (
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {menus.map(({ id, slug, title, description, image }, index) => (
            <li key={id}>
              <Link
                href={`${Path.MENUS}/${slug}`}
                className="group block rounded-2xl outline-offset-4"
              >
                <div className="bg-muted aspect-video overflow-hidden rounded-2xl">
                  {image && (
                    <RetryImage
                      src={image}
                      width={640}
                      height={360}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, calc(100vw - 2rem)"
                      alt=""
                      loading={index < PRIORITY_CARDS ? "eager" : "lazy"}
                      fetchPriority={
                        index < PRIORITY_CARDS ? "high" : undefined
                      }
                      className="size-full object-cover"
                    />
                  )}
                </div>
                <h2 className="font-display decoration-primary mt-3 text-xl leading-snug font-medium decoration-2 underline-offset-4 group-hover:underline">
                  {title}
                </h2>
                <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                  {description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No menus yet"
          description="We're putting the first ones together. Find something to cook in the meantime."
          action={{ label: "Browse all recipes", href: Path.ALL_RECIPES }}
        />
      )}
    </div>
  );
}
