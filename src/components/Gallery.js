"use client";
import { useEffect, useRef } from "react";
import { useGSAP } from "@/lib/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { gallery } from "@/data/about";
import LiveImage from "./LiveImage";

// Builds a torn-paper polygon. Every edge point is pushed inward by a
// slowly changing amount, so the outline stays inside the tile and never gaps.
const N = 12; // points along top/bottom
const M = 6;  // points along left/right
function edgePath(t, seed, r, amp) {
  let k = 0;
  const o = () => {
    const i = k++;
    return amp * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 2.3 + seed) * Math.cos(t * 0.9 + i * 1.1 + seed * 2));
  };
  const f = (n) => n.toFixed(2) + "%";
  const p = [];
  for (let i = 0; i <= N; i++) p.push(`${f((i / N) * 100)} ${f(o())}`);            // top
  for (let i = 1; i < M; i++) p.push(`${f(100 - o() / r)} ${f((i / M) * 100)}`);    // right (÷r keeps px depth equal)
  for (let i = N; i >= 0; i--) p.push(`${f((i / N) * 100)} ${f(100 - o())}`);       // bottom
  for (let i = M - 1; i > 0; i--) p.push(`${f(o() / r)} ${f((i / M) * 100)}`);      // left
  return `polygon(${p.join(",")})`;
}

export default function Gallery() {
  const ref = useRef(null);

  // quiet fade-in
  useGSAP(() => {
    gsap.from(".tile", {
      opacity: 0, y: 24, duration: 0.8, ease: "power2.out", stagger: 0.1,
      scrollTrigger: { trigger: ".cols", start: "top 82%" },
    });
  }, ref);

  // living edges
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // keeps the static CSS edge
    const BASE = 1.0, HOVER = 2.2, FPS = 12;
    const tiles = [...ref.current.querySelectorAll(".tile")].map((el, i) => {
      const t = { el, seed: i * 7.3 + 1, r: parseFloat(el.style.getPropertyValue("--r")) || 1, amp: BASE, target: BASE, vis: false };
      t.on = () => (t.target = HOVER);
      t.off = () => (t.target = BASE);
      el.addEventListener("pointerenter", t.on);
      el.addEventListener("pointerleave", t.off);
      t.st = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (s) => (t.vis = s.isActive) });
      return t;
    });
    let last = 0;
    const tick = (time) => {
      if (time - last < 1 / FPS) return; // stepped, like a hand-drawn "boil"
      last = time;
      tiles.forEach((t) => {
        if (!t.vis) return; // only animate what's on screen
        t.amp += (t.target - t.amp) * 0.3;
        t.el.style.clipPath = edgePath(time, t.seed, t.r, t.amp);
      });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      tiles.forEach((t) => { t.st.kill(); t.el.removeEventListener("pointerenter", t.on); t.el.removeEventListener("pointerleave", t.off); t.el.style.clipPath = ""; });
    };
  }, []);

  const col = (n) =>
    gallery.images.filter((im) => im.col === n).map((im, i) => (
      <figure className={`tile edge${(i + n) % 2}`} key={im.src} style={{ "--r": im.ratio }}>
        <LiveImage src={im.src} alt={im.alt} />
        <figcaption>{im.alt}</figcaption>
      </figure>
    ));

  return (
    <section className="gallery" ref={ref}>
      <p className="label">{gallery.label}</p>
      <div className="cols">
        <div className="col">{col(1)}</div>
        <div className="col">{col(2)}</div>
      </div>
    </section>
  );
}