"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Cursor ring: grows on links, becomes a "View" bubble on images.
// Also drives the magnetic pull for any element marked data-magnetic.
export default function Cursor() {
  const ring = useRef(null), label = useRef(null);
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const x = gsap.quickTo(ring.current, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(ring.current, "y", { duration: 0.35, ease: "power3" });
    let mag = null;
    const release = () => { if (mag) gsap.to(mag, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" }); mag = null; };
    const move = (e) => {
      x(e.clientX); y(e.clientY);
      const m = e.target.closest?.("[data-magnetic]");
      if (m !== mag) { release(); mag = m; }
      if (m) { const r = m.getBoundingClientRect(); gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: "power3" }); }
    };
    const over = (e) => {
      const img = e.target.closest?.("[data-cursor]"), hit = e.target.closest?.("a,button,input,textarea");
      ring.current.classList.toggle("on-img", !!img);
      label.current.textContent = img ? img.dataset.cursor : "";
      gsap.to(ring.current, { scale: img ? 2.4 : hit ? 1.7 : 1, duration: 0.3 });
    };
    addEventListener("pointermove", move); addEventListener("pointerover", over);
    return () => { removeEventListener("pointermove", move); removeEventListener("pointerover", over); };
  }, []);
  return <div className="cursor" ref={ring} aria-hidden><span ref={label} /></div>;
}
