import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { Crumbs, JsonLd } from "@/components/Page";
import { breadcrumbLd, pageMeta } from "@/lib/pages";
import { site } from "@/lib/site";

const description =
  "Book a Lock&Key demo. Tell us about your offices and doors and we'll help you set up face check-in and live attendance in under ten minutes.";

export const metadata = pageMeta({ title: "Book a demo", description, path: "/contact" });

const next = [
  { t: "We get back to you", d: "To find a time for a short call that suits you." },
  { t: "A short walkthrough", d: "We show the app and the door tablet, and plan your doors with you." },
  { t: "You're live the same day", d: "Set up your first office in under ten minutes." },
];

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Book a demo", path: "/contact" }])} />
      <section className="page-hero contact">
        <div className="wrap contact-grid">
          <div className="page-hero-text">
            <Crumbs items={[{ name: "Book a demo" }]} />
            <p className="eyebrow">Contact</p>
            <h1 className="page-h">Let&apos;s give your door <b>a little brain.</b></h1>
            <p className="page-lead">Tell us a little about your offices. We&apos;ll show you Lock&amp;Key and help you plan your doors.</p>
            <ol className="next-steps">
              {next.map((n, i) => (
                <li key={n.t}>
                  <span>{i + 1}</span>
                  <div><b>{n.t}</b><p>{n.d}</p></div>
                </li>
              ))}
            </ol>
            <a className="mail-link" href={`mailto:${site.email}`}><Icon name="arrow" size={16} />Or email us at {site.email}</a>
          </div>
          <div className="form-card">
            <h2>Book a demo</h2>
            <ContactForm email={site.email} />
          </div>
        </div>
      </section>
    </>
  );
}
