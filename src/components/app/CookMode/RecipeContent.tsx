import Markdown from "markdown-to-jsx/react";
import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { parseQuantity } from "@/utils/scaleIngredient";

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

const IngredientItem = ({ children, ...props }: React.ComponentProps<"li">) => (
  <li {...props}>{scaleLeadingText(children)}</li>
);

const markdownOptions = { wrapper: Fragment };

/**
 * Recipe markdown with the quantities in its ingredients section following
 * the servings chosen in the surrounding `ServingsProvider`.
 */
export const RecipeContent = ({ children }: { children: string }) => {
  const { before, ingredients, after } = splitIngredientsSection(children);

  return (
    <>
      {before && <Markdown options={markdownOptions}>{before}</Markdown>}
      {ingredients && (
        <>
          <Markdown
            options={{ ...markdownOptions, overrides: { li: IngredientItem } }}
          >
            {ingredients}
          </Markdown>
          <ScaledNote />
        </>
      )}
      {after && <Markdown options={markdownOptions}>{after}</Markdown>}
    </>
  );
};
