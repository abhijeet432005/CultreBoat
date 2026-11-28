"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Re-mounts on every route change: a blue curtain (same colour as the menu) lifts off the new page.
export default function Template({ children }) {
  const wipe = useRef(null);
  useLayoutEffect(() => {
    if (!window.__booted) { window.__booted = true; return; } // first load: the preloader handles it
    window.dispatchEvent(new Event("wipe-start"));
    gsap.fromTo(wipe.current, { y: 0 }, { y: () => -innerHeight * 1.15, duration: 1, ease: "expo.inOut", delay: 0.15 });
  }, []);
  return <><div className="wipe" ref={wipe} aria-hidden />{children}</>;
}
