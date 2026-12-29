import dynamic from "next/dynamic";

import { LoadFailed } from "../LoadFailed";

// Lazy, because it holds the whole ingredient catalogue
export const loadAvoidPicker = () => import("./AvoidPicker");

export const LazyAvoidPicker = dynamic(() =>
  loadAvoidPicker().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);
