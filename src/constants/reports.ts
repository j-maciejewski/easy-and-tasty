export const REPORT_REASONS = ["amount", "step", "typo", "other"] as const;

export const REPORT_REASON_LABELS: Record<
  (typeof REPORT_REASONS)[number],
  string
> = {
  amount: "Wrong amount",
  step: "Unclear step",
  typo: "Typo",
  other: "Something else",
};

export const REPORT_STATUSES = ["open", "resolved"] as const;
