import Link from "next/link";
import Phone from "./Phone";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {items.map((it) => (
          <li key={it.name}>
            {it.href ? <Link href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* A small 3D phone that sits inside page content. */
export function MiniPhone({ screen, glow, size = "md" }: { screen: number; glow?: string; size?: "sm" | "md" }) {
  return (
    <div className={`mini-phone mini-${size}`} aria-hidden="true">
      <Phone screen={screen} glow={glow} />
    </div>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  screen,
  glow,
  children,
}: {
  crumbs: { name: string; href?: string }[];
  eyebrow: string;
  title: [string, string];
  lead: string;
  screen?: number;
  glow?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={`page-hero${screen === undefined ? " no-phone" : ""}`}>
      <div className="wrap page-hero-grid">
        <div className="page-hero-text">
          <Crumbs items={crumbs} />
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-h">
            {title[0]} <b>{title[1]}</b>
          </h1>
          <p className="page-lead">{lead}</p>
          {children}
        </div>
        {screen !== undefined && <MiniPhone screen={screen} glow={glow} />}
      </div>
    </section>
  );
}
