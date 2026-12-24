import dynamic from "next/dynamic";

import { LoadFailed } from "../LoadFailed";

// Fetched on intent and rendered on click, like cook mode
export const loadCollectionPicker = () => import("./CollectionPicker");

export const LazyCollectionPicker = dynamic(() =>
  loadCollectionPicker().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);
