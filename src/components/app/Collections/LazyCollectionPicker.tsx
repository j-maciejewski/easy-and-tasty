import dynamic from "next/dynamic";

import { LoadFailed } from "../LoadFailed";

// Fetched on intent and rendered on click, like cook mode
const loadPicker = () => import("./CollectionPicker");

export const preloadCollectionPicker = () => void loadPicker().catch(() => {});

export const LazyCollectionPicker = dynamic(() =>
  loadPicker().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);
