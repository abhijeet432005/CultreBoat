import { useLayoutEffect } from "react";
import { gsap } from "@/lib/gsap";
// Minimal scoped GSAP hook with automatic cleanup.
export function useGSAP(fn, scope) {
  useLayoutEffect(() => {
    const ctx = gsap.context(fn, scope);
    return () => ctx.revert();
  }, []); // eslint-disable-line
}
