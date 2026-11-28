"use client";
import { useRef } from "react";
import { useGSAP } from "@/lib/useGSAP";
import { gsap, introDelay } from "@/lib/gsap";
import { hero, marquee } from "@/data/about";

export default function Hero() {
  const ref = useRef(null);
  useGSAP(() => {
    const d = introDelay(0.2);
    gsap.from(ref.current.querySelectorAll(".w > span"), { yPercent: 110, rotate: 4, duration: 1.1, ease: "power4.out", stagger: 0.07, delay: d });
    gsap.from(".hero .tide", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "power3.inOut", delay: d });
    gsap.from(".hero-meta", { y: 20, opacity: 0, duration: 1, ease: "power3.out", delay: d + 0.8 });
    // headline drifts up slower than the page
    gsap.to(".hero h1", { yPercent: -14, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
  }, ref);
  return (
    <section className="hero" ref={ref}>
      <p className="label"><span className="tide" />{hero.label}</p>
      <h1>{hero.title.split(" ").map((w, i) => <span className="w" key={i}><span>{w}</span>{" "}</span>)}</h1>
      <div className="hero-meta">
        <span>{marquee.slice(0, 3).join("  /  ")}</span>
        <span className="scroll-cue">Scroll<i /></span>
      </div>
    </section>
  );
}
