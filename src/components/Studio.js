"use client";
import { useRef } from "react";
import { useGSAP } from "@/lib/useGSAP";
import { gsap } from "@/lib/gsap";
import { studio } from "@/data/about";

export default function Studio() {
  const ref = useRef(null);
  useGSAP(() => {
    // Statement brightens word by word as you read down the page.
    gsap.fromTo(".word", { opacity: 0.2 }, {
      opacity: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 55%", scrub: true },
    });
  }, ref);
  return (
    <section className="row" ref={ref}>
      <p className="label">{studio.label}</p>
      <p className="statement">
        {studio.statement.split(" ").map((w, i) => <span className="word" key={i}>{w} </span>)}
      </p>
    </section>
  );
}
