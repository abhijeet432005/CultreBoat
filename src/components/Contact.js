"use client";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@/lib/useGSAP";
import { gsap, introDelay } from "@/lib/gsap";
import { contact as c } from "@/data/contact";
import Marquee from "./Marquee";
import EnvelopeSend from "./EnvelopeSend";

export default function Contact() {
  const ref = useRef(null);
  const [state, setState] = useState("idle");
  const [services, setServices] = useState([]);
  const [budget, setBudget] = useState("");
  const [open, setOpen] = useState(0);
  const [time, setTime] = useState("");

  // live local time for the office
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-IN", { timeZone: c.timezone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useGSAP(() => {
    gsap.from(".c-hero h1 .w > span", { yPercent: 110, rotate: 3, duration: 1, ease: "power4.out", stagger: 0.05, delay: introDelay(0.2) });
    gsap.from(".c-avail,.c-badge,.c-meta", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, delay: introDelay(0.7), ease: "power3.out" });
    gsap.utils.toArray(".c-rev").forEach((el) =>
      gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })
    );
  }, ref);

  const toggle = (s) => setServices((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const formRef = useRef(null);
  const [env, setEnv] = useState(false);
  const [who, setWho] = useState("");
  const send = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    setWho((data.name || "").split(" ")[0]);
    setState("sending"); setEnv(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, services, budget }) });
      if (!res.ok) throw 0;
      setState("sent");
    } catch { setState("error"); }
  };
  const closeEnv = () => {
    if (state === "sent") { formRef.current?.reset(); setServices([]); setBudget(""); }
    setEnv(false); setState("idle");
  };

  return (
    <main className="c-page" ref={ref}>
      {/* 1. hero */}
      <section className="c-hero">
        <h1>{c.title.split(" ").map((w, i) => <span className="w" key={i}><span>{w}</span></span>)}</h1>
        <div className="c-heroFoot">
          <button type="button" data-magnetic="0.25" className="c-badge" aria-label="Go to the form"
            onClick={() => document.getElementById("c-form")?.scrollIntoView({ behavior: "smooth" })}>
            <svg viewBox="0 0 200 200" aria-hidden>
              <defs><path id="cp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <text><textPath href="#cp" textLength="480">{c.badge?.repeat(2)}</textPath></text>
            </svg>
            <b>↓</b>
          </button>
          <p className="c-meta">{c.office}<span>{time} {c.timeLabel}</span></p>
        </div>
      </section>

      {/* 2. form + direct contact */}
      <section className="c-main" id="c-form">
        <aside className="c-aside">
          <div className="c-lines">
            <a data-magnetic="0.12" href={`mailto:${c.email}`}>{c.email}</a>
            <a data-magnetic="0.12" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>
          </div>
          <div className="c-block">
            <p className="label">{c.officeLabel}</p>
            <p className="c-addr">{c.office}</p>
            <p className="c-time">{time} {c.timeLabel}</p>
          </div>
          <div className="c-socs">
            {c.socials.map((s) => (
              <a key={s.label} data-magnetic="0.35" className="c-soc" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>{s.short}</a>
            ))}
          </div>
        </aside>

        <form ref={formRef} className="c-card c-rev" onSubmit={send}>
          <h2>{c.form?.heading}</h2>

          <div className="c-group">
            <p className="label">{c.form?.servicesLabel}</p>
            <div className="c-chips">
              {c.form?.services.map((s) => (
                <button type="button" key={s} className="c-chip" aria-pressed={services.includes(s)} onClick={() => toggle(s)}>{s}</button>
              ))}
            </div>
          </div>

          <div className="c-group">
            <p className="label">{c.form?.budgetLabel}</p>
            <div className="c-chips">
              {c.form?.budgets.map((b) => (
                <button type="button" key={b} className="c-chip" aria-pressed={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>
              ))}
            </div>
          </div>

          {c.fields.map((f) => (
            <label className="c-field" key={f.name}>
              {f.type === "textarea"
                ? <textarea name={f.name} rows={4} placeholder=" " required={f.required} />
                : <input name={f.name} type={f.type} placeholder=" " required={f.required} />}
              <span>{f.label}{f.required ? " *" : ""}</span>
            </label>
          ))}

          <div className="c-sub">
            <button data-magnetic="0.3" className="c-submit" disabled={state === "sending"}>
              {state === "sending" ? c.form?.sending : c.form?.submit}<i aria-hidden>↗</i>
            </button>
            <p className={`c-status ${state}`} role="status">
              {state === "sent" ? c.form?.success : state === "error" ? c.form?.error : ""}
            </p>
          </div>
        </form>
      </section>

      {/* 3. what happens next */}
      <section className="row">
        <p className="label">{c.nextLabel}</p>
        <ol className="c-steps">
          {c.steps?.map((s, i) => (
            <li className="c-step c-rev" key={s.title}>
              <i>{String(i + 1).padStart(2, "0")}</i>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. faq */}
      <section className="row">
        <p className="label">{c.faqLabel}</p>
        <div className="c-faq">
          {c.faqs?.map((f, i) => (
            <div className={`c-item ${open === i ? "is-open" : ""}`} key={f.q}>
              <button className="c-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span><i aria-hidden>+</i>
              </button>
              <div className="c-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <Marquee items={c.marquee} />
      <EnvelopeSend open={env} status={state} name={who} doneText={c.form?.success} errorText={c.form?.error} onClose={closeEnv} />
    </main>
  );
}