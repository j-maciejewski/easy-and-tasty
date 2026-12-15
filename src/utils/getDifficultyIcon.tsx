import { GaugeHigh, GaugeLow, GaugeMedium } from "@/components/icons";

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
