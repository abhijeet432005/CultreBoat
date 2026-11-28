import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
// Delay page-intro animations while the preloader is still covering the screen.
export const introDelay = (base = 0) =>
  typeof document !== "undefined" && document.documentElement.classList.contains("is-loading") ? base + 2.3 : base;
