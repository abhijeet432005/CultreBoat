"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Drop <ImageTrail images={[...]} /> inside ANY element.
 * The trail follows the pointer over that parent only, sits behind its
 * content, and never blocks clicks. No parent CSS is needed.
 *
 * Optional props: size (max px width, 200), distance (px between photos, 130),
 *                 overflow ("hidden" | "visible", default "hidden")
 */
export default function ImageTrail({ images, size = 200, distance = 130, overflow = "hidden" }) {
  const box = useRef(null);

  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return; // mouse devices only
    const host = box.current.parentElement;

    // prepare the parent so the trail is positioned and layered correctly
    const prev = { p: host.style.position, i: host.style.isolation, o: host.style.overflow };
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.style.isolation = "isolate"; // keeps the trail's z-index inside this section
    host.style.overflow = overflow;

    const imgs = box.current.querySelectorAll("img");
    let n = 0, last = { x: -9999, y: -9999 };

    const move = (e) => {
      if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < distance) return;
      last = { x: e.clientX, y: e.clientY };
      const r = host.getBoundingClientRect();
      const el = imgs[n++ % imgs.length];
      gsap.killTweensOf(el);
      gsap.timeline()
        .set(el, { x: e.clientX - r.left, y: e.clientY - r.top, xPercent: -50, yPercent: -50, rotate: gsap.utils.random(-10, 10), zIndex: n })
        .fromTo(el, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" })
        .to(el, { scale: 0.7, opacity: 0, yPercent: -80, duration: 0.7, ease: "power2.in" }, "+=0.35");
    };

    host.addEventListener("pointermove", move);
    return () => {
      host.removeEventListener("pointermove", move);
      gsap.killTweensOf(imgs);
      host.style.position = prev.p; host.style.isolation = prev.i; host.style.overflow = prev.o;
    };
  }, [distance, overflow]);

  const pool = Array.from({ length: 8 }, (_, k) => images[k % images.length]);
  return (
    <div ref={box} aria-hidden style={{ position: "absolute", inset: 0, zIndex: -1, pointerEvents: "none", overflow: "hidden" }}>
      {pool.map((src, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={k} src={src} alt="" style={{ position: "absolute", left: 0, top: 0, width: `clamp(120px,14vw,${size}px)`, aspectRatio: "3/4", objectFit: "cover", opacity: 0, willChange: "transform" }} />
      ))}
    </div>
  );
}