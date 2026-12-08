import Link from "next/link";
import Icon from "@/components/Icon";
import { JsonLd, PageHero } from "@/components/Page";
import { Cta, FaqList } from "@/components/Sections";
import { faqs, type Faq } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/pages";

const description =
  "Answers about Lock&Key: hardware, setup time, face check-in and liveness, electric locks, multiple offices and how face data is stored.";

export const metadata = pageMeta({ title: "FAQ: hardware, setup, face check-in and privacy", description, path: "/faq" });

const groups: Faq["group"][] = ["Getting started", "Face check-in", "Doors and devices", "Data and privacy"];
const slug = (g: string) => g.toLowerCase().replace(/[^a-z]+/g, "-");

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd([{ name: "FAQ", path: "/faq" }])} />
      <PageHero
        crumbs={[{ name: "FAQ" }]}
        eyebrow="Questions"
        title={["Good to", "know."]}
        lead="Everything people usually ask before they put a tablet at the door. Can't find yours? Ask us."
      >
        <nav className="chips" aria-label="Question topics">
          {groups.map((g) => (
            <a key={g} href={`#${slug(g)}`} className="chip">{g}</a>
          ))}
        </nav>
      </PageHero>

      <section className="block block-white" aria-label="Questions and answers">
        <div className="wrap">
          {groups.map((g) => (
            <div className="faq-grid faq-group" id={slug(g)} key={g}>
              <h2 className="faq-g">{g}</h2>
              <FaqList items={faqs.filter((f) => f.group === g)} />
            </div>
          ))}
          <div className="ask">
            <p>Still have a question?</p>
            <Link className="btn btn-dark" href="/contact">Ask us <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
