import Markdown from "markdown-to-jsx/react";
import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { parseQuantity } from "@/utils";

import { IngredientChecklist } from "./IngredientChecklist";
import { ScaledIngredient, ScaledNote } from "./Servings";
import { splitIngredientsSection } from "./splitIngredientsSection";

/**
 * Swaps the leading text of a list item for a client component that scales
 * it. Everything else, including the rest of the markdown, stays server
 * rendered, so the only client code is the scaling itself.
 */
function scaleLeadingText(children: ReactNode): ReactNode {
  const [first, ...rest] = Children.toArray(children);

  if (typeof first === "string") {
    return parseQuantity(first)
      ? [<ScaledIngredient key="scaled" text={first} />, ...rest]
      : children;
  }

  // Loose lists wrap each item's content in a paragraph
  if (isValidElement<{ children?: ReactNode }>(first) && first.type === "p") {
    return [
      cloneElement(
        first as ReactElement<{ children?: ReactNode }>,
        undefined,
        scaleLeadingText(first.props.children),
      ),
      ...rest,
    ];
  }

  return children;
}

// A visually hidden checkbox lets readers tick off what they've gathered
// without shipping any client code. The strike is a background on the inline
// label so it can be drawn across every wrapped line; a loose list's block
// paragraph can't carry it, so that falls back to a plain line-through.
const IngredientItem = ({ children, ...props }: React.ComponentProps<"li">) => (
  <li {...props}>
    <label className="has-focus-visible:ring-ring/50 has-checked:text-muted-foreground cursor-pointer rounded-sm bg-[linear-gradient(currentColor,currentColor)] box-decoration-clone bg-size-[0%_2px] bg-position-[0_55%] bg-no-repeat has-checked:bg-size-[100%_2px] has-focus-visible:ring-2 motion-safe:transition-[color,background-size] motion-safe:duration-300 print:bg-none print:has-checked:text-inherit has-checked:[&_p]:line-through print:has-checked:[&_p]:no-underline">
      <input type="checkbox" className="sr-only" />
      {scaleLeadingText(children)}
    </label>
  </li>
);

const markdownOptions = { wrapper: Fragment };

const hash = (text: string) =>
  [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 0).toString(36);

/**
 * Recipe markdown with the quantities in its ingredients section following
 * the servings chosen in the surrounding `ServingsProvider`.
 */
export const RecipeContent = ({
  slug,
  children,
}: {
  slug: string;
  children: string;
}) => {
  const { before, ingredients, after } = splitIngredientsSection(children);

  return (
    <>
      {before && <Markdown options={markdownOptions}>{before}</Markdown>}
      {ingredients && (
        <>
          <IngredientChecklist
            storageKey={`ingredients:${slug}`}
            version={hash(ingredients)}
          >
            <Markdown
              options={{
                ...markdownOptions,
                overrides: { li: IngredientItem },
              }}
            >
              {ingredients}
            </Markdown>
          </IngredientChecklist>
          <ScaledNote />
        </>
      )}
      {after && <Markdown options={markdownOptions}>{after}</Markdown>}
    </>
  );
};
