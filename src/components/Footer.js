import Link from "next/link";
import { socials, cta } from "@/data/about";
export default function Footer() {
  return (
    <footer className="footer">
      <p className="label">{cta.note}</p>
      <Link data-magnetic="0.15" className="cta" href={cta.href}><span>{cta.text}</span><i aria-hidden>↗</i></Link>
      <div className="fsoc">
        {socials.map((s) => <a data-magnetic key={s.label} href={s.href} target="_blank" rel="noreferrer"><span className="tide" />{s.label}</a>)}
      </div>
      <div className="wordmark" aria-hidden>CultreBoat</div>
      <div className="fbase"><span>© {new Date().getFullYear()} CultreBoat</span><span>Delhi, India</span></div>
    </footer>
  );
}
