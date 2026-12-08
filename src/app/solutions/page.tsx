import Link from "next/link";
import Icon from "@/components/Icon";
import { JsonLd, PageHero } from "@/components/Page";
import { Cta } from "@/components/Sections";
import { breadcrumbLd, pageMeta, solutions } from "@/lib/pages";

const description =
  "Face check-in and door access for offices, co-working spaces, clinics and retail chains. See how each kind of team uses Lock&Key.";

export const metadata = pageMeta({ title: "Solutions for offices, co-working, clinics and retail", description, path: "/solutions" });

export default function Solutions() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Solutions", path: "/solutions" }])} />
      <PageHero
        crumbs={[{ name: "Solutions" }]}
        eyebrow="Solutions"
        title={["Any place where people", "walk through a door to work."]}
        lead="Different businesses, same morning mess. Here is how Lock&Key fits the way each of them works."
      />
      <section className="block block-white" aria-label="Solutions by industry">
        <div className="wrap sol-grid">
          {solutions.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="sol-card">
              <span className={`ic tone-${s.tone}`}><Icon name={s.icon} /></span>
              <h2>{s.name}</h2>
              <p>{s.intro}</p>
              <ul>
                {s.gains.map((g) => (
                  <li key={g.t}><Icon name="check" size={16} />{g.t}</li>
                ))}
              </ul>
              <span className="more">Read more <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
