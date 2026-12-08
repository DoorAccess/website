import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import { JsonLd, PageHero } from "@/components/Page";
import { Cta } from "@/components/Sections";
import { breadcrumbLd, getSolution, pageMeta, solutions } from "@/lib/pages";

// Every slug is prerendered and the whole page depends on it, so a blocking navigation is fine.
export const instant = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.description, path: `/solutions/${s.slug}` });
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const others = solutions.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Solutions", path: "/solutions" },
          { name: s.name, path: `/solutions/${s.slug}` },
        ])}
      />
      <PageHero
        crumbs={[{ name: "Solutions", href: "/solutions" }, { name: s.name }]}
        eyebrow={`For ${s.name.toLowerCase()}`}
        title={s.title}
        lead={s.intro}
        screen={s.screen}
        glow={s.glow}
      >
        <div className="ctas">
          <Link className="btn btn-dark" href="/contact">Book a demo <Icon name="arrow" /></Link>
          <Link className="btn btn-line" href="/how-it-works">How it works</Link>
        </div>
      </PageHero>

      <section className="block block-white" aria-labelledby="pain-h">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Sound familiar?</p>
            <h2 className="h2" id="pain-h">The way it <b>works today.</b></h2>
            <ul className="ticks bad">
              {s.pains.map((p) => (
                <li key={p}><Icon name="x" size={18} />{p}</li>
              ))}
            </ul>
          </div>
          <figure className="scene">
            <span className="scene-tag"><i />A morning with Lock&amp;Key</span>
            <blockquote>{s.scene}</blockquote>
          </figure>
        </div>
      </section>

      <section className="block" aria-labelledby="gain-h">
        <div className="wrap">
          <p className="eyebrow">What changes</p>
          <h2 className="h2" id="gain-h">With Lock&amp;Key at <b>the door.</b></h2>
          <div className="cards3">
            {s.gains.map((g) => (
              <div className="card" key={g.t}>
                <span className={`ic tone-${s.tone}`}><Icon name="check" /></span>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block block-white" aria-labelledby="other-h">
        <div className="wrap">
          <p className="eyebrow">Other solutions</p>
          <h2 className="h2" id="other-h">Also built <b>for.</b></h2>
          <div className="cards3">
            {others.map((o) => (
              <Link className="card card-link" key={o.slug} href={`/solutions/${o.slug}`}>
                <span className={`ic tone-${o.tone}`}><Icon name={o.icon} /></span>
                <h3>{o.name}</h3>
                <p>{o.description}</p>
                <span className="more">Read more <Icon name="arrow" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
