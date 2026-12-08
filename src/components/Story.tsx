"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Phone from "./Phone";
import Icon from "./Icon";
import { steps } from "@/lib/content";

export default function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section className="story" id="how" aria-label="How Lock&Key works">
      <div className="wrap story-grid">
        <div className="steps">
          {steps.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              data-index={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`step${i === 0 ? " step-intro" : ""}${i === active ? " active" : ""}${s.tone === "problem" ? " problem" : ""}`}
            >
              <div className="step-text">
                {i === 0 ? (
                  <>
                    <span className="pill-tag"><i />Face check-in · door access · attendance</span>
                    <h1 className="intro-h">
                      {s.title[0]}
                      <br />
                      <b>{s.title[1]}</b>
                    </h1>
                    <p className="intro-p">{s.body}</p>
                    <div className="ctas">
                      <Link className="btn btn-dark" href="/contact">Book a demo <Icon name="arrow" /></Link>
                      <a className="btn btn-line" href="#problem">See how it works</a>
                    </div>
                    <dl className="proof">
                      <div><dt>10 min</dt><dd>to set up an office</dd></div>
                      <div><dt>1 tablet</dt><dd>per door, nothing else</dd></div>
                      <div><dt>Live</dt><dd>who&apos;s in, right now</dd></div>
                    </dl>
                  </>
                ) : (
                  <>
                    <div className="num">{String(i).padStart(2, "0")} <i /> {s.label}</div>
                    <h2 className="step-h">
                      {s.title[0]} <b>{s.title[1]}</b>
                    </h2>
                    <p>{s.body}</p>
                    {s.points && (
                      <ul>
                        {s.points.map((p) => (
                          <li key={p}><Icon name={s.tone === "problem" ? "x" : "check"} size={18} />{p}</li>
                        ))}
                      </ul>
                    )}
                    {s.quote && <blockquote className="quote">{s.quote}</blockquote>}
                  </>
                )}
              </div>
              <div className="inline-phone" aria-hidden="true">
                <Phone screen={i} active={i === active} glow={s.glow} />
              </div>
            </article>
          ))}
        </div>

        <div className="stick" aria-hidden="true">
          <Phone screen={active} total={steps.length} interactive glow={steps[active].glow} />
          <div className="dots">
            {steps.map((s, i) => (
              <i key={s.id} className={i === active ? "on" : ""} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
