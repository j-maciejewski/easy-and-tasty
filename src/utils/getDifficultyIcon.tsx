import { GaugeHigh } from "@/components/icons/GaugeHigh";
import { GaugeLow } from "@/components/icons/GaugeLow";
import { GaugeMedium } from "@/components/icons/GaugeMedium";

export const getDifficultyIcon = (difficulty: "easy" | "medium" | "hard") => {
  switch (difficulty) {
    case "easy":
      return <GaugeLow className="size-4" strokeWidth={1.75} />;

    case "medium":
      return <GaugeMedium className="size-4" strokeWidth={1.75} />;

    case "hard":
      return <GaugeHigh className="size-4" strokeWidth={1.75} />;
  }
};
