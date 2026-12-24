"use client";

import dynamic from "next/dynamic";

// Only a dynamic import from client code keeps these out of every other article
export const LazyUnitConverter = dynamic(() =>
  import("./UnitConverter").then((mod) => mod.UnitConverter),
);
export const LazyTinConverter = dynamic(() =>
  import("./TinConverter").then((mod) => mod.TinConverter),
);
