import { Star } from "lucide-react";
import type { CSSProperties } from "react";

const BURST_ANGLES = [0, 60, 120, 180, 240, 300];

/** Stars flying out of the centre of the nearest positioned ancestor */
export const StarBurst = () => (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-0 motion-reduce:hidden"
  >
    {BURST_ANGLES.map((angle) => (
      <Star
        key={angle}
        className="fill-saffron text-saffron animate-star-burst absolute top-1/2 left-1/2 size-3"
        style={{ "--angle": `${angle}deg` } as CSSProperties}
      />
    ))}
  </span>
);
