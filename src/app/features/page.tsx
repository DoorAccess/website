import Link from "next/link";
import Icon from "@/components/Icon";
import { JsonLd, PageHero } from "@/components/Page";
import { Cta } from "@/components/Sections";
import { breadcrumbLd, featureGroups, pageMeta } from "@/lib/pages";

const description =
  "Lock&Key features: face check-in with liveness, automatic door unlock, live headcount for every office and multi-branch admin, all from one tablet at the door.";

export const metadata = pageMeta({ title: "Features: face attendance, door unlock and live headcount", description, path: "/features" });

export default function Features() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Features", path: "/features" }])} />
      <PageHero
        crumbs={[{ name: "Features" }]}
        eyebrow="Features"
        title={["Everything one door", "can do for you."]}
        lead="Attendance, door access and a live view of who's in, from a tablet at the door and an app in your pocket."
        screen={0}
        glow="#F3E6DF"
      >
        <nav className="chips" aria-label="Feature groups">
          {featureGroups.map((g) => (
            <a key={g.key} href={`#${g.key}`} className={`chip tone-${g.tone}`}><Icon name={g.icon} size={16} />{g.title}</a>
          ))}
        </nav>
      </PageHero>

      {featureGroups.map((g, i) => (
        <section key={g.key} id={g.key} className={`block feat${i % 2 === 0 ? " block-white" : ""}`} aria-labelledby={`${g.key}-h`}>
          <div className="wrap feat-grid">
            <div className="feat-head">
              <span className={`ic tone-${g.tone}`}><Icon name={g.icon} /></span>
              <h2 className="h2" id={`${g.key}-h`}>{g.title}</h2>
              <p>{g.lead}</p>
            </div>
            <div className="feat-items">
              {g.items.map((it) => (
                <div className="feat-item" key={it.t}>
                  <h3><Icon name="check" size={18} />{it.t}</h3>
                  <p>{it.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="block block-white" aria-labelledby="next-h">
        <div className="wrap split-cta">
          <h2 className="h2" id="next-h">See it in the <b>right order.</b></h2>
          <Link className="btn btn-line" href="/how-it-works">How it works <Icon name="arrow" /></Link>
        </div>
      </section>

      <Cta />
    </>
  );
}
