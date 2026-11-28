export default function Marquee({ items }) {
  const row = items.map((t, i) => <span key={i}>{t}<i className="tide" /></span>);
  return <div className="marquee" aria-hidden><div className="mtrack"><div>{row}</div><div>{row}</div></div></div>;
}
