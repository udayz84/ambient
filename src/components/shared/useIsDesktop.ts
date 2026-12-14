"use client";

import { useEffect, useState } from "react";

/**
 * Returns `null` during SSR/initial hydration so duplicate desktop/mobile
 * trees are not serialized into HTML, then resolves to `true` (>= minWidth)
 * or `false` (< minWidth) on mount and on viewport changes.
 */
export function useIsDesktop(minWidth = 600): boolean | null {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [minWidth]);

  return isDesktop;
}
