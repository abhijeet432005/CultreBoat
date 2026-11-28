"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { nav } from "@/data/about";

// Every internal link click: strips cover the screen -> route changes -> strips lift away.
const label = (p) => (p === "/" ? "Home" : nav.find((n) => n.href === p)?.label ?? p.replace("/", ""));

export default function PageTransition() {
  const root = useRef(null), title = useRef(null);
  const router = useRouter(), path = usePathname();
  const busy = useRef(false), first = useRef(true), failsafe = useRef(null);
  const cols = () => root.current.querySelectorAll(".pt-col");

  const cover = (done) => {
    document.documentElement.classList.add("is-transitioning");
    document.body.style.overflow = "hidden";
    gsap.set(root.current, { display: "block" });
    gsap.timeline({ onComplete: done })
      .fromTo(cols(), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: "expo.inOut", stagger: 0.06 })
      .fromTo(title.current, { yPercent: 115 }, { yPercent: 0, duration: 0.7, ease: "power4.out" }, "-=0.35");
  };

  const reveal = () => {
    clearTimeout(failsafe.current);
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    gsap.timeline({
      delay: 0.25,
      onComplete: () => {
        gsap.set(root.current, { display: "none" });
        document.documentElement.classList.remove("is-transitioning");
        document.body.style.overflow = "";
        busy.current = false;
      },
    })
      .to(title.current, { yPercent: -115, duration: 0.6, ease: "power3.in" })
      .to(cols(), { yPercent: -100, duration: 0.9, ease: "expo.inOut", stagger: 0.06 }, "-=0.2");
  };

  // 1) intercept internal link clicks (works for next/link and plain <a>)
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = e.target.closest?.("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return; // external or same page
      e.preventDefault(); e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      title.current.textContent = label(url.pathname);
      cover(() => {
        window.dispatchEvent(new Event("wipe-start")); // lets the Header close its menu while we're covered
        router.push(url.pathname + url.search + url.hash);
        failsafe.current = setTimeout(reveal, 5000); // never leave the visitor stuck
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]); // eslint-disable-line

  // 2) new route has mounted -> lift the strips
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (busy.current) reveal();
  }, [path]); // eslint-disable-line

  return (
    <div className="pt" ref={root} aria-hidden>
      <div className="pt-cols">{[0, 1, 2, 3, 4].map((i) => <i className="pt-col" key={i} />)}</div>
      <div className="pt-title"><div className="pt-mask"><span ref={title} /></div></div>
    </div>
  );
}