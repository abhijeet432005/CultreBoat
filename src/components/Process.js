"use client";
import { useRef } from "react";
import { useGSAP } from "@/lib/useGSAP";
import { gsap } from "@/lib/gsap";
import { process } from "@/data/about";

export default function Process() {
  const ref = useRef(null);
  useGSAP(() => {
    // Desktop: pinned horizontal voyage. Mobile/tablet: plain stacked list.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const track = ref.current.querySelector(".track");
      gsap.to(track, {
        x: () => -(track.scrollWidth - innerWidth + 120), ease: "none",
        scrollTrigger: {
          trigger: ref.current, pin: true, scrub: 0.6, invalidateOnRefresh: true,
          end: () => "+=" + (track.scrollWidth - innerWidth),
        },
      });
    });
  }, ref);
  return (
    <section className="process" ref={ref}>
      <p className="label">{process.label}</p>
      <ol className="track">
        {process.steps.map((s, i) => (
          <li key={s.title}>
            <span className="idx">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
