import { cacheLife } from "next/cache";
import Link from "next/link";

import { Path } from "@/config/paths";

const linkGroups = [
  {
    heading: "Find a recipe",
    links: [
      { label: "All recipes", href: "/all-recipes" },
      { label: "Categories", href: "/categories" },
      { label: "Cuisines", href: "/cuisines" },
      { label: "Ingredients", href: "/ingredients" },
      { label: "Menus", href: Path.MENUS },
      { label: "Articles", href: "/articles" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Kitchen conversions", href: Path.KITCHEN_CONVERSIONS },
      { label: "Contact", href: Path.CONTACT },
      { label: "FAQ", href: Path.FAQ },
      { label: "Privacy policy", href: Path.PRIVACY_POLICY },
    ],
  },
];

// Prerendered pages can't read the clock at render time. Refreshed daily; the
// long expire keeps it from shortening the expiry of every page that shows it.
async function CopyrightYear() {
  "use cache";
  cacheLife({ revalidate: 86400, expire: 31536000 });
  return new Date().getFullYear();
}

export const Footer = () => (
  <footer className="bg-ink w-full pt-14 pb-8 text-white/70 print:hidden">
    <div className="width-content mx-auto px-4">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-md">
          <p className="font-display text-2xl font-medium tracking-tight text-white">
            Home cooking, without the fuss
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            We're home cooks sharing the recipes we make again and again, from
            quick weeknight dinners to slow weekend feasts.
          </p>
        </div>

        {linkGroups.map((group) => (
          <div key={group.heading}>
            <h2 className="mb-2 text-sm font-semibold text-white md:mb-4">
              {group.heading}
            </h2>
            <ul className="text-sm md:space-y-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center underline-offset-4 hover:text-white hover:underline md:min-h-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-white/15 pt-6 text-sm">
        &copy; <CopyrightYear /> easy and tasty. All rights reserved.
      </div>
    </div>
  </footer>
);
