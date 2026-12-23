import Markdown, { type MarkdownToJSX, RuleType } from "markdown-to-jsx/react";
import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { convertIngredient, findTemperatures, parseQuantity } from "@/utils";

import { IngredientChecklist } from "./IngredientChecklist";
import { segmentStep } from "./parseTimers";
import { ScaledIngredient, ScaledNote } from "./Servings";
import { splitIngredientsSection } from "./splitIngredientsSection";
import { UnitText } from "./UnitText";

const followsServingsOrUnits = (text: string) =>
  parseQuantity(text) !== null ||
  convertIngredient(text, "us") !== convertIngredient(text, "metric");

/**
 * Swaps the leading text of a list item for a client component that scales
 * and converts it. Everything else, including the rest of the markdown, stays server
 * rendered, so the only client code is the scaling itself.
 */
function scaleLeadingText(children: ReactNode): ReactNode {
  const [first, ...rest] = Children.toArray(children);

  if (typeof first === "string") {
    return followsServingsOrUnits(first)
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

// A checkbox lets readers tick off what they've gathered without shipping any
// client code; the label's pseudo-element makes the whole row tappable. The strike is a background on the inline
// label so it can be drawn across every wrapped line; a loose list's block
// paragraph can't carry it, so that falls back to a plain line-through.
const IngredientItem = ({ children, ...props }: React.ComponentProps<"li">) => (
  <li
    {...props}
    className="relative m-0! list-none border-b py-2.5 pl-9! [&_a]:relative"
  >
    <label className="has-focus-visible:ring-ring/50 has-checked:text-muted-foreground cursor-pointer rounded-sm bg-[linear-gradient(currentColor,currentColor)] box-decoration-clone bg-size-[0%_2px] bg-position-[0_55%] bg-no-repeat before:absolute before:inset-0 has-checked:bg-size-[100%_2px] has-focus-visible:ring-2 motion-safe:transition-[color,background-size] motion-safe:duration-300 print:bg-none print:has-checked:text-inherit has-checked:[&_p]:line-through print:has-checked:[&_p]:no-underline">
      <input
        type="checkbox"
        className="border-muted-foreground checked:bg-leaf checked:border-leaf after:border-background absolute top-3.5 left-0 size-5.5 cursor-pointer appearance-none rounded-md border-2 outline-none checked:after:absolute checked:after:top-0.5 checked:after:left-1.5 checked:after:h-2.5 checked:after:w-1.5 checked:after:rotate-45 checked:after:border-r-2 checked:after:border-b-2"
      />
      {scaleLeadingText(children)}
    </label>
  </li>
);

const IngredientList = (props: React.ComponentProps<"ul">) => (
  <ul {...props} className="pl-0!" />
);

/** Bolds the durations in a step so they can be found at a glance */
const boldDurations = (children: ReactNode): ReactNode =>
  Children.toArray(children).map((child) => {
    if (typeof child === "string") {
      return segmentStep(child).map((segment, index) =>
        segment.type === "text" ? (
          segment.text
        ) : (
          <strong key={index}>{segment.timer.text}</strong>
        ),
      );
    }
    if (isValidElement<{ children?: ReactNode }>(child) && child.type === "p") {
      return cloneElement(
        child as ReactElement<{ children?: ReactNode }>,
        undefined,
        boldDurations(child.props.children),
      );
    }
    return child;
  });

const StepItem = ({ children, ...props }: React.ComponentProps<"li">) => (
  <li {...props}>{boldDurations(children)}</li>
);

const renderTemperatures = (text: string): ReactNode => {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const { start, end, metric, us } of findTemperatures(text)) {
    parts.push(
      text.slice(cursor, start),
      <UnitText key={start} metric={metric} us={us} />,
    );
    cursor = end;
  }
  return parts.length > 0 ? [...parts, text.slice(cursor)] : text;
};

const markdownOptions = { wrapper: Fragment };
const textOptions: MarkdownToJSX.Options = {
  ...markdownOptions,
  renderRule: (next, node) =>
    node.type === RuleType.text ? renderTemperatures(node.text) : next(),
};
const stepOptions: MarkdownToJSX.Options = {
  ...textOptions,
  overrides: {
    li: StepItem,
    img: {
      props: {
        loading: "lazy",
        className:
          "bg-muted mt-4 mb-6 block aspect-3/2 w-full rounded-2xl object-cover print:hidden",
      },
    },
  },
};

const hash = (text: string) =>
  [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 0).toString(36);

/**
 * Recipe markdown with the quantities in its ingredients section following
 * the servings chosen in the surrounding `ServingsProvider`, and those and the
 * temperatures following the reader's units.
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
      {before && <Markdown options={textOptions}>{before}</Markdown>}
      {ingredients && (
        <>
          <IngredientChecklist
            storageKey={`ingredients:${slug}`}
            version={hash(ingredients)}
          >
            <Markdown
              options={{
                ...markdownOptions,
                overrides: { li: IngredientItem, ul: IngredientList },
              }}
            >
              {ingredients}
            </Markdown>
          </IngredientChecklist>
          <ScaledNote />
        </>
      )}
      {after && <Markdown options={stepOptions}>{after}</Markdown>}
    </>
  );
};
