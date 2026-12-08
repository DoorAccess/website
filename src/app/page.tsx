import type { Metadata } from "next";
import Link from "next/link";
import Story from "@/components/Story";
import Icon, { type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/Page";
import { Compare, Cta, Faq, UseCases } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", type: "website", siteName: site.name, title: site.title, description: site.description, locale: site.locale },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#org` },
    },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android",
      description: site.description,
      url: site.url,
      publisher: { "@id": `${site.url}/#org` },
      featureList: [
        "Face recognition check-in at the door",
        "Automatic door unlock with an electric lock",
        "Live headcount for every office",
        "Multi-branch organisation, office, door and device management",
      ],
    },
  ],
};

const explore: { href: string; icon: IconName; tone: string; t: string; d: string }[] = [
  { href: "/how-it-works", icon: "scan", tone: "pista", t: "How it works", d: "Four steps from a blank account to a door that runs itself." },
  { href: "/features", icon: "sliders", tone: "powder", t: "Features", d: "Attendance, door access, live dashboard and multi-branch admin." },
  { href: "/solutions", icon: "building", tone: "lemon", t: "Solutions", d: "How offices, co-working, clinics and shops use Lock&Key." },
  { href: "/compare", icon: "shield", tone: "blush", t: "Why switch", d: "What registers and keys really cost you, side by side." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Story />
      <section className="block block-white" aria-labelledby="explore-h">
        <div className="wrap">
          <p className="eyebrow">Explore</p>
          <h2 className="h2" id="explore-h">Everything about <b>Lock&amp;Key.</b></h2>
          <div className="explore">
            {explore.map((e) => (
              <Link key={e.href} href={e.href} className="ex-card">
                <span className={`ic tone-${e.tone}`}><Icon name={e.icon} /></span>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
                <span className="ex-go" aria-hidden="true"><Icon name="arrow" size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <UseCases white={false} />
      <Compare teaser />
      <Faq limit={4} />
      <Cta />
    </>
  );
}
