"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { brand, nav } from "@/data/about";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const menu = useRef(null);
  const path = usePathname();
  // keep the blue menu up while navigating; the page-transition curtain takes over seamlessly
  useEffect(() => {
    const h = () => { gsap.set(menu.current, { display: "none" }); setOpen(false); document.body.style.overflow = ""; };
    addEventListener("wipe-start", h);
    return () => removeEventListener("wipe-start", h);
  }, []);

  const toggle = (next) => {
    setOpen(next);
    const b = btn.current.getBoundingClientRect();
    const at = `${b.left + b.width / 2}px ${b.top + b.height / 2}px`; // circle grows from the burger itself
    const full = Math.hypot(innerWidth, innerHeight);
    const m = menu.current;
    document.body.style.overflow = next ? "hidden" : "";
    gsap.killTweensOf([m, ".menu a span"]);
    if (next) {
      gsap.set(m, { display: "grid" });
      gsap.fromTo(m, { clipPath: `circle(0px at ${at})` }, { clipPath: `circle(${full}px at ${at})`, duration: 0.9, ease: "power3.inOut" });
      gsap.fromTo(".menu a span", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.07, delay: 0.35 });
    } else {
      gsap.to(m, { clipPath: `circle(0px at ${at})`, duration: 0.7, ease: "power3.inOut", onComplete: () => gsap.set(m, { display: "none" }) });
    }
  };

  return (
    <>
      <header className={`header ${open ? "on-menu" : ""}`}>
        <Link href="/" className="logo" aria-label={brand.name}>
          <h4>CultreBoat.</h4>
        </Link>
        <div className="actions">
          <ThemeToggle />
          <button ref={btn} data-magnetic className="burger" aria-expanded={open} aria-label="Menu" onClick={() => toggle(!open)}><i /><i /></button>
        </div>
      </header>
      <nav ref={menu} className="menu" aria-hidden={!open}>
        {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => n.href === path && toggle(false)} tabIndex={open ? 0 : -1}><span>{n.label}</span></Link>)}
      </nav>
    </>
  );
}
