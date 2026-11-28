"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Full-screen "send" moment: the letter slides in, the flap closes, a seal stamps,
// then the envelope flies off. Starts when the form is submitted and waits for the API.
export default function EnvelopeSend({ open, status, name, doneText, errorText, onClose }) {
  const root = useRef(null), pack = useRef(null), flown = useRef(false);
  const q = (s) => root.current.querySelectorAll(s);
  const speed = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? 6 : 1);

  useEffect(() => {
    if (!open) return;
    flown.current = false;
    document.body.style.overflow = "hidden";
    gsap.set(root.current, { display: "grid", opacity: 0 });
    gsap.set(q(".env-letter"), { yPercent: -135 });
    gsap.set(q(".env-flap"), { rotateX: 180, zIndex: 1 });
    gsap.set(q(".env-seal"), { autoAlpha: 0, scale: 0.4 });
    gsap.set([q(".env-done"), q(".env-fail")], { autoAlpha: 0, y: 30 });
    gsap.set(q(".env"), { x: 0, y: 80, rotate: 0, scale: 0.9, autoAlpha: 0 });
    gsap.set(q(".env-note"), { autoAlpha: 0, y: 12 });
    q(".env-fx")[0].innerHTML = "";
    pack.current = gsap.timeline()
      .to(root.current, { opacity: 1, duration: 0.4 }, 0)
      .to(q(".env"), { y: 0, autoAlpha: 1, scale: 1, duration: 0.9, ease: "expo.out" }, 0.1)
      .to(q(".env-note"), { autoAlpha: 1, y: 0, duration: 0.5 }, 0.6)
      .to(q(".env-letter"), { yPercent: 0, duration: 0.9, ease: "power3.inOut" }, 0.8)
      .to(q(".env-flap"), { rotateX: 0, duration: 0.7, ease: "power2.inOut" }, 1.6)
      .set(q(".env-flap"), { zIndex: 4 }, 1.95)
      .to(q(".env-seal"), { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.5, ease: "back.out(2.4)" }, 2.2)
      .timeScale(speed());
    return () => pack.current?.kill();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (status === "error") {
      pack.current?.kill();
      gsap.set(q(".env"), { autoAlpha: 1, y: 0, scale: 1 }); gsap.set(root.current, { opacity: 1 });
      gsap.fromTo(q(".env"), { x: -14 }, { x: 0, duration: 0.8, ease: "elastic.out(1,.2)" });
      gsap.to(q(".env-note"), { autoAlpha: 0, duration: 0.2 });
      gsap.to(q(".env-fail"), { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.3 });
    }
    if (status !== "sent" || flown.current) return;
    const fly = () => {
      flown.current = true;
      const fx = q(".env-fx")[0];
      for (let i = 0; i < 18; i++) fx.appendChild(document.createElement("span"));
      gsap.timeline()
        .to(q(".env"), { y: -12, rotate: -4, duration: 0.35, ease: "power2.out" })
        .to(q(".env-note"), { autoAlpha: 0, duration: 0.3 }, "<")
        .fromTo(fx.children, { x: 0, y: 0, scale: 1, autoAlpha: 1 }, { x: () => gsap.utils.random(-340, 340), y: () => gsap.utils.random(-260, 260), scale: 0, autoAlpha: 0, duration: 1.1, ease: "power3.out" }, "<0.2")
        .to(q(".env"), { x: innerWidth * 0.8, y: -innerHeight * 0.9, rotate: 26, scale: 0.2, duration: 1.1, ease: "power3.in" }, "<0.1")
        .to(q(".env-done"), { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=0.3")
        .timeScale(speed());
    };
    const p = pack.current;
    if (p && p.progress() < 1) p.eventCallback("onComplete", fly); else fly();
  }, [status, open]);

  const close = () =>
    gsap.to(root.current, { opacity: 0, duration: 0.4, onComplete: () => { gsap.set(root.current, { display: "none" }); document.body.style.overflow = ""; onClose(); } });

  return (
    <div className="env-root" ref={root} role="dialog" aria-modal="true" aria-label="Sending your message">
      <div className="env-fx" />
      <div className="env-stage">
        <div className="env">
          <div className="env-back" />
          <div className="env-letter"><b>Hello CultreBoat{name ? `, it’s ${name}` : ""}</b><i /><i /><i /><i /></div>
          <div className="env-front" />
          <div className="env-flap" />
          <div className="env-seal">C</div>
        </div>
        <p className="env-note">Packing your message…</p>
        <div className="env-done"><h2>On its way.</h2><p>{doneText}</p><button data-magnetic onClick={close}>Back to site</button></div>
        <div className="env-fail"><h2>Oops.</h2><p>{errorText}</p><button data-magnetic onClick={close}>Try again</button></div>
      </div>
    </div>
  );
}
