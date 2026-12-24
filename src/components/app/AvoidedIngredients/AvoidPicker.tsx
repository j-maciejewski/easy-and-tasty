"use client";

import { X } from "lucide-react";
import { useState } from "react";

import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
} from "@/components/ui";
import {
  getCoveredIngredients,
  getPlainName,
  INGREDIENTS,
  MAX_AVOIDED_INGREDIENTS,
} from "@/constants/ingredients";
import {
  setAvoidedIngredients,
  useAvoidedIngredients,
} from "@/context/avoided";
import { listNames } from "@/utils/listNames";
import { searchItems } from "@/utils/searchItems";

const options = Object.entries(INGREDIENTS)
  .map(([slug, { aliases = [] }]) => ({
    slug,
    name: getPlainName(slug),
    aliases: aliases.join(", "),
    covers: getCoveredIngredients(slug).map(getPlainName),
  }))
  // Broad ones like milk and fish first: they are what most readers look for
  .sort(
    (a, b) =>
      b.covers.length - a.covers.length || a.name.localeCompare(b.name, "en"),
  );

/** Rendered only while open. Saves on closing, so the page behind changes once */
export default function AvoidPicker({ onClose }: { onClose: () => void }) {
  const [avoided, setAvoided] = useState(useAvoidedIngredients());
  const [search, setSearch] = useState("");
  const slugs = Object.keys(avoided);
  const isFull = slugs.length >= MAX_AVOIDED_INGREDIENTS;
  const query = search.trim();
  const matches = searchItems(options, ["name", "aliases"], query);

  const toggle = (slug: string, name: string) => {
    const { [slug]: current, ...others } = avoided;
    setAvoided(current ? others : { ...avoided, [slug]: name });
  };

  const save = () => {
    setAvoidedIngredients(avoided);
    onClose();
  };

  return (
    <Dialog open onOpenChange={save}>
      {/* Above the full-screen search on phones, which also opens this */}
      <DialogContent className="z-110 flex max-h-[85dvh] flex-col rounded-2xl">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle className="font-display text-xl">
            Hide what I can't eat
          </DialogTitle>
          <DialogDescription>
            Recipes with these ingredients are left out of lists and search.
            Your choices are saved on this device only.
          </DialogDescription>
        </DialogHeader>
        <p className="bg-saffron/15 border-saffron rounded-xl border-l-4 px-4 py-3 text-sm">
          This goes by ingredient names and can miss some. If you have an
          allergy, always check the full ingredients and the labels yourself.
        </p>
        {slugs.length > 0 && (
          <ul
            aria-label="Hidden ingredients"
            className="flex max-h-24 shrink-0 flex-wrap gap-2 overflow-y-auto"
          >
            {Object.entries(avoided).map(([slug, name]) => (
              <li key={slug}>
                <button
                  type="button"
                  aria-label={`Stop hiding ${name}`}
                  onClick={() => toggle(slug, name)}
                  className="bg-basil flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-sm font-medium text-white"
                >
                  {name}
                  <X className="size-3.5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
        <Input
          type="search"
          aria-label="Search ingredients"
          placeholder="Search ingredients"
          value={search}
          onChange={(evt) => setSearch(evt.target.value)}
          className="bg-muted h-11 shrink-0 rounded-xl border-transparent shadow-none"
        />
        {/* A fixed share of the screen, so typing doesn't resize the dialog */}
        <ul
          aria-label="Ingredients"
          className="-mx-2 h-80 min-h-24 shrink overflow-y-auto"
        >
          {matches.map(({ slug, name, covers }) => (
            <li key={slug}>
              <label
                htmlFor={`avoid-${slug}`}
                className="hover:bg-muted has-disabled:text-muted-foreground flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2.5"
              >
                <Checkbox
                  id={`avoid-${slug}`}
                  className="mt-0.5 size-5"
                  checked={slug in avoided}
                  disabled={isFull && !(slug in avoided)}
                  onCheckedChange={() => toggle(slug, name)}
                />
                <span className="min-w-0">
                  <span className="block first-letter:uppercase">{name}</span>
                  {covers.length > 0 && (
                    <span className="text-muted-foreground block text-sm">
                      Also hides {listNames(covers)}
                    </span>
                  )}
                </span>
              </label>
            </li>
          ))}
          {matches.length === 0 && (
            <li
              role="status"
              className="text-muted-foreground px-2 py-2.5 text-sm"
            >
              No ingredient called “{query}”. Try a simpler name, like milk,
              flour or nuts.
            </li>
          )}
        </ul>
        {isFull && (
          <p role="status" className="text-muted-foreground text-sm">
            You can hide up to {MAX_AVOIDED_INGREDIENTS} ingredients.
          </p>
        )}
        <Button size="lg" className="h-11 shrink-0 rounded-xl" onClick={save}>
          Done
        </Button>
      </DialogContent>
    </Dialog>
  );
}
