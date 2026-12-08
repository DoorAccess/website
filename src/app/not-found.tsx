import Link from "next/link";
import Icon from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="page-hero no-phone nf">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="page-h">This door <b>doesn&apos;t open.</b></h1>
        <p className="page-lead">The page you were looking for isn&apos;t here. Try one of these instead.</p>
        <div className="ctas">
          <Link className="btn btn-dark" href="/">Go home <Icon name="arrow" /></Link>
          <Link className="btn btn-line" href="/how-it-works">How it works</Link>
        </div>
      </div>
    </section>
  );
}
