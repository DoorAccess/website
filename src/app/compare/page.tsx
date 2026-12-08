import Link from "next/link";
import Icon from "@/components/Icon";
import { JsonLd, PageHero } from "@/components/Page";
import { CompareTable, Cta } from "@/components/Sections";
import { breadcrumbLd, oldWayCosts, pageMeta, switchSteps } from "@/lib/pages";

const description =
  "Paper registers and office keys compared with Lock&Key face check-in: proxy attendance, lost keys, admin time and live headcount, side by side.";

export const metadata = pageMeta({ title: "Registers and keys vs face check-in", description, path: "/compare" });

export default function ComparePage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Why switch", path: "/compare" }])} />
      <PageHero
        crumbs={[{ name: "Why switch" }]}
        eyebrow="Why switch"
        title={["The old way costs more", "than you think."]}
        lead="Registers and keys feel free because you already have them. Here is what they quietly cost, and what changes with a face at the door."
      />

      <section className="block block-white" aria-labelledby="table-h">
        <div className="wrap">
          <h2 className="sr-only" id="table-h">Side-by-side comparison</h2>
          <CompareTable />
        </div>
      </section>

      <section className="block" aria-labelledby="cost-h">
        <div className="wrap">
          <p className="eyebrow">Hidden costs</p>
          <h2 className="h2" id="cost-h">Where the money <b>really goes.</b></h2>
          <div className="cards3">
            {oldWayCosts.map((c) => (
              <div className="card" key={c.t}>
                <span className="ic tone-blush"><Icon name={c.icon} /></span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block block-white" aria-labelledby="switch-h">
        <div className="wrap">
          <p className="eyebrow">Switching</p>
          <h2 className="h2" id="switch-h">Switch in <b>one morning.</b></h2>
          <ol className="switch">
            {switchSteps.map((s, i) => (
              <li key={s.t}>
                <span className="switch-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <Link className="text-link" href="/how-it-works">See every step <Icon name="arrow" size={16} /></Link>
        </div>
      </section>

      <Cta />
    </>
  );
}
