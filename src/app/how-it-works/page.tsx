import Link from "next/link";
import Icon from "@/components/Icon";
import { JsonLd, MiniPhone, PageHero } from "@/components/Page";
import { Cta } from "@/components/Sections";
import { breadcrumbLd, hardware, howSteps, pageMeta } from "@/lib/pages";

const description =
  "See how Lock&Key works: map your offices, put a tablet at the door, enrol each face once, and watch live attendance and automatic door unlock run on their own.";

export const metadata = pageMeta({ title: "How it works: face check-in in four steps", description, path: "/how-it-works" });

export default function HowItWorks() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "How it works", path: "/how-it-works" }])} />
      <PageHero
        crumbs={[{ name: "How it works" }]}
        eyebrow="How it works"
        title={["From blank account to", "a door that runs itself."]}
        lead="Four short steps. Most offices finish them in under ten minutes, without a technician and without any wiring for attendance."
        screen={4}
        glow="#E3EEDA"
      >
        <div className="ctas">
          <Link className="btn btn-dark" href="/contact">Book a demo <Icon name="arrow" /></Link>
          <a className="btn btn-line" href="#steps">See the steps</a>
        </div>
      </PageHero>

      <section className="block block-white" id="steps" aria-label="The four steps">
        <div className="wrap">
          {howSteps.map((s, i) => (
            <article className={`zig${i % 2 ? " flip" : ""}`} key={s.n}>
              <div className="zig-text">
                <div className="num">{s.n} <i /> {s.time}</div>
                <h2 className="step-h">{s.title[0]} <b>{s.title[1]}</b></h2>
                <p>{s.body}</p>
                <ul className="ticks">
                  {s.points.map((p) => (
                    <li key={p}><Icon name="check" size={18} />{p}</li>
                  ))}
                </ul>
              </div>
              <MiniPhone screen={s.screen} glow={s.glow} />
            </article>
          ))}
        </div>
      </section>

      <section className="block" aria-labelledby="hw-h">
        <div className="wrap">
          <p className="eyebrow">What you need</p>
          <h2 className="h2" id="hw-h">Less hardware than <b>you&apos;d expect.</b></h2>
          <div className="cards3">
            {hardware.map((h) => (
              <div className="card" key={h.title}>
                <span className="ic tone-powder"><Icon name={h.icon} /></span>
                <h3>{h.title}{h.optional && <em>Optional</em>}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
