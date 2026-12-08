import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import { compareRows, faqs as allFaqs, useCases, type Faq as FaqItem } from "@/lib/content";
import { navLinks, solutions } from "@/lib/pages";

const useIcon: Record<string, IconName> = { offices: "desk", coworking: "users", clinics: "heart", retail: "store" };

export function UseCases({ white = true }: { white?: boolean }) {
  return (
    <section className={`block${white ? " block-white" : ""}`} id="for" aria-labelledby="for-h">
      <div className="wrap">
        <p className="eyebrow">Who it&apos;s for</p>
        <h2 className="h2" id="for-h">Any place where people <b>walk through a door</b> to work.</h2>
        <div className="grid4">
          {useCases.map((u) => (
            <Link className="use" key={u.key} href={`/solutions/${u.key}`}>
              <div className={`ic tone-${u.tone}`}><Icon name={useIcon[u.key]} /></div>
              <h3>{u.title}</h3>
              <p>{u.body}</p>
              <div className="pain">{u.ends}</div>
              <span className="more">Learn more <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CompareTable({ rows = compareRows }: { rows?: [string, string, string][] }) {
  return (
    <div className="compare" role="table" aria-label="Registers and keys compared with Lock&Key">
      <div className="cmp-head" role="row">
        <span role="columnheader" className="sr-only">Feature</span>
        <span role="columnheader">Registers + keys</span>
        <span role="columnheader">Lock&amp;Key</span>
      </div>
      {rows.map(([k, oldV, newV]) => (
        <div className="cmp-row" role="row" key={k}>
          <span role="rowheader">{k}</span>
          <span role="cell" className="old">{oldV}</span>
          <span role="cell" className="new"><Icon name="check" size={16} />{newV}</span>
        </div>
      ))}
    </div>
  );
}

export function Compare({ teaser = false }: { teaser?: boolean }) {
  return (
    <section className="block" id="compare" aria-labelledby="compare-h">
      <div className="wrap">
        <p className="eyebrow">Why switch</p>
        <h2 className="h2" id="compare-h">The old way costs more <b>than you think.</b></h2>
        <CompareTable rows={teaser ? compareRows.slice(0, 4) : compareRows} />
        {teaser && (
          <Link className="text-link" href="/compare">See the full comparison <Icon name="arrow" size={16} /></Link>
        )}
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Faq({ limit }: { limit?: number }) {
  const items = limit ? allFaqs.slice(0, limit) : allFaqs;
  return (
    <section className="block" id="faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <div>
          <p className="eyebrow">Questions</p>
          <h2 className="h2" id="faq-h">Good to <b>know.</b></h2>
          {limit && (
            <Link className="text-link" href="/faq">All questions <Icon name="arrow" size={16} /></Link>
          )}
        </div>
        <FaqList items={items} />
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <h2 id="cta-h">Give your door<br /><b>a little brain.</b></h2>
      <p>Set up your first office in under 10 minutes. We&apos;ll help you get started.</p>
      <div className="ctas">
        <Link className="btn btn-light" href="/contact">Book a demo <Icon name="arrow" /></Link>
        <Link className="btn btn-ghost" href="/how-it-works">See how it works</Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link className="logo" href="/"><span className="mark" aria-hidden="true" />Lock&amp;Key</Link>
          <p>Face check-in, automatic door unlock and live attendance for offices, from one tablet at the door.</p>
        </div>
        <nav className="footer-col" aria-label="Product">
          <h3>Product</h3>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <nav className="footer-col" aria-label="Solutions">
          <h3>Solutions</h3>
          {solutions.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`}>{s.name}</Link>
          ))}
        </nav>
        <nav className="footer-col" aria-label="Company">
          <h3>Company</h3>
          <Link href="/contact">Contact</Link>
          <Link href="/contact">Book a demo</Link>
        </nav>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 Lock&amp;Key</span>
        <span>Made for teams who walk through a door to work.</span>
      </div>
    </footer>
  );
}
