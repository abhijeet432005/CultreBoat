"use client";
import { useRef } from "react";
import { useGSAP } from "@/lib/useGSAP";
import { gsap } from "@/lib/gsap";
import { people } from "@/data/about";

export default function People() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.utils.toArray(".num").forEach((el) => {
      const o = { v: 0 };
      gsap.to(o, {
        v: +el.dataset.to, duration: 1.6, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => (el.textContent = Math.round(o.v)),
      });
    });
    gsap.from(".chip", {
      y: 20, opacity: 0, stagger: 0.08, duration: 0.6,
      scrollTrigger: { trigger: ".chips", start: "top 85%" },
    });
  }, ref);
  return (
    <section ref={ref}>
      <div className="row">
        <p className="label">{people.label}</p>
        <div>
          <ul className="chips">{people.roles.map((r) => <li className="chip" key={r}>{r}</li>)}</ul>
          <p className="statement sm">{people.statement}</p>
        </div>
      </div>
      <div className="stats">
        {people.stats.map((s) => (
          <div key={s.label}>
            <b><span className="num" data-to={s.value}>0</span>{s.suffix}</b>
            <p className="label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
