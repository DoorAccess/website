"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { navLinks } from "@/lib/pages";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigating to another page.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOn = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="wrap nav-row">
        <Link className="logo" href="/" aria-label="Lock&Key home">
          <span className="mark" aria-hidden="true" />
          Lock&amp;Key
        </Link>
        <nav className="nav-links" aria-label="Main">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={isOn(l.href) ? "on" : undefined} aria-current={isOn(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="sp" />
        <Link className="nav-login" href="/contact">Contact</Link>
        <Link className="btn btn-sm btn-dark" href="/contact">Book a demo</Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "x" : "menu"} />
        </button>
      </div>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href} className={isOn(l.href) ? "on" : undefined} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/contact" className={isOn("/contact") ? "on" : undefined} onClick={() => setOpen(false)}>Contact</Link>
      </nav>
    </header>
  );
}
