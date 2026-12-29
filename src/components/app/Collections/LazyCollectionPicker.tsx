import dynamic from "next/dynamic";

import { LoadFailed } from "../LoadFailed";

export const loadCollectionPicker = () => import("./CollectionPicker");

export const LazyCollectionPicker = dynamic(() =>
  loadCollectionPicker().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);
