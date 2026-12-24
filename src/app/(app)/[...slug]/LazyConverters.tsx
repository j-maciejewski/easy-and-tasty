"use client";

import dynamic from "next/dynamic";

import { LoadFailed } from "@/components/app/LoadFailed";

// Only a dynamic import from client code keeps these out of every other article
export const LazyUnitConverter = dynamic(() =>
  import("./UnitConverter").then(
    (mod) => mod.UnitConverter,
    () => LoadFailed,
  ),
);
export const LazyTinConverter = dynamic(() =>
  import("./TinConverter").then(
    (mod) => mod.TinConverter,
    () => LoadFailed,
  ),
);
