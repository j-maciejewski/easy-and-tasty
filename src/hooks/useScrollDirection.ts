import { useEffect, useRef, useState } from "react";

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState("up");
  const prevOffset = useRef(0);

  useEffect(() => {
    const toggleScrollDirection = () => {
      const scrollY = window.scrollY;
      if (scrollY < 0) {
        setScrollDirection("up");
      }
      if (Math.abs(scrollY - prevOffset.current) < 10) {
        return;
      }
      setScrollDirection(scrollY > prevOffset.current ? "down" : "up");
      prevOffset.current = scrollY;
    };

    window.addEventListener("scroll", toggleScrollDirection, { passive: true });

    return () => {
      window.removeEventListener("scroll", toggleScrollDirection);
    };
  }, []);

  return scrollDirection;
}
