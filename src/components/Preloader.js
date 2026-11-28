"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// First visit of a session: counter + wordmark, then a curved curtain lifts away.
export default function Preloader() {
  const root = useRef(null), num = useRef(null), bar = useRef(null), word = useRef(null);
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("seen") || matchMedia("(prefers-reduced-motion: reduce)").matches) { root.current.style.display = "none"; return; }
    html.classList.add("is-loading");
    document.body.style.overflow = "hidden";
    const o = { v: 0 }, letters = word.current.children;
    const tl = gsap.timeline({
      onComplete: () => {
        html.classList.remove("is-loading"); html.classList.add("seen");
        try { sessionStorage.setItem("seen", "1"); } catch { }
        document.body.style.overflow = ""; root.current.style.display = "none";
      }
    });
    tl.from(letters, { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.05 }, 0.1)
      .to(o, { v: 100, duration: 1.7, ease: "power2.inOut", onUpdate: () => (num.current.textContent = Math.round(o.v)) }, 0)
      .to(bar.current, { scaleX: 1, duration: 1.7, ease: "power2.inOut" }, 0)
      .to(letters, { yPercent: -110, duration: 0.6, ease: "power3.in", stagger: 0.03 }, 1.8)
      .to(num.current, { opacity: 0, duration: 0.3 }, 1.8)
      .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, 2.1);
    return () => tl.kill();
  }, []);
  return (
    <div className="pre" ref={root} aria-hidden>
      <div className="pre-word" ref={word}>{"CultreBoat".split("").map((l, i) => <span key={i}>{l}</span>)}</div>
      <span className="pre-num" ref={num}>0</span>
      <i className="pre-bar" ref={bar} />
    </div>
  );
}
