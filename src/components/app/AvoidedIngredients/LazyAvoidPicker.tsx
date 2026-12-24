import dynamic from "next/dynamic";

import { LoadFailed } from "../LoadFailed";

// Fetched on intent and rendered on click, like cook mode: it holds the
// whole ingredient catalogue
const loadPicker = () => import("./AvoidPicker");

export const preloadAvoidPicker = () => void loadPicker().catch(() => {});

export const LazyAvoidPicker = dynamic(() =>
  loadPicker().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);
