"use client";

import dynamic from "next/dynamic";

// Only a dynamic import from client code keeps this out of every other article
export const LazyUnitConverter = dynamic(() =>
  import("./UnitConverter").then((mod) => mod.UnitConverter),
);
