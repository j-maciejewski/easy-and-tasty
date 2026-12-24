import { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  Breadcrumbs,
  EmptyState,
  JsonLd,
  PageHeading,
  RecipeCard,
  RetryImage,
  recipeListGridClassName,
  recipeListGridSizes,
  SectionHeading,
} from "@/components/app";
import { Path } from "@/config/paths";
import { COURSE_LABELS, groupByCourse } from "@/constants";
import { getMenu } from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { getRecipeListStructuredData } from "@/lib/structuredData";
import { withPlaceholderParam } from "@/lib/utils";
import { api } from "@/trpc/server";

// Unknown slugs wait for their static render instead of getting the App Shell
// first, so notFound() still answers 404.
export const ensureStatic = "navigation";

type MenuPageProps = PageProps<"/menus/[slug]">;

export async function generateMetadata({
  params,
}: MenuPageProps): Promise<Metadata> {
  const menu = await getMenu((await params).slug);

  if (!menu) return {};

  return parseMetadata(
    menu.title,
    menu.description,
    `${Path.MENUS}/${menu.slug}`,
    menu.image,
  );
}

export const generateStaticParams = async () =>
  withPlaceholderParam(
    (await api.public.menu.getMenus()).map(({ slug }) => ({ slug })),
    { slug: "_" },
  );

export default async function ({ params }: MenuPageProps) {
  const menu = await getMenu((await params).slug);

  if (!menu) notFound();

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[
          { label: "Menus", href: Path.MENUS },
          {
            label: menu.title,
            href: `${Path.MENUS}/${menu.slug}`,
          },
        ]}
      />
      <PageHeading title={menu.title} description={menu.description} />
      {menu.image && (
        <RetryImage
          src={menu.image}
          width={1200}
          height={514}
          alt=""
          sizes="(min-width: 1280px) 1248px, calc(100vw - 2rem)"
          preload
          fetchPriority="high"
          className="bg-muted mb-12 aspect-video w-full rounded-3xl object-cover md:aspect-21/9"
        />
      )}
      {menu.recipes.length > 0 ? (
        <div className="space-y-14">
          <JsonLd data={getRecipeListStructuredData(menu.recipes)} />
          {groupByCourse(menu.recipes).map(({ course, recipes }) => (
            <section
              key={course}
              className="lg:grid lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-x-6"
            >
              <SectionHeading heading={COURSE_LABELS[course]} />
              <div className={recipeListGridClassName}>
                {recipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    sizes={recipeListGridSizes}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No recipes in this menu right now"
          description="Pick another menu, or browse everything we have."
          action={{ label: "All menus", href: Path.MENUS }}
        />
      )}
    </div>
  );
}
