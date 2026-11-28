import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
// Delay page-intro animations while the preloader is still covering the screen.
export const introDelay = (base = 0) => {
  if (typeof document === "undefined") return base;
  const c = document.documentElement.classList;
  return c.contains("is-loading") ? base + 2.3 : c.contains("is-transitioning") ? base + 0.7 : base;
};