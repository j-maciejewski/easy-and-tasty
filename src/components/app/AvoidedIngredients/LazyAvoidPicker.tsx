import dynamic from "next/dynamic";

import { LoadFailed } from "../LoadFailed";

// Fetched on intent and rendered on click, like cook mode: it holds the
// whole ingredient catalogue
export const loadAvoidPicker = () => import("./AvoidPicker");

export const LazyAvoidPicker = dynamic(() =>
  loadAvoidPicker().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);
