"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

export default function SiteShell({ children }) {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="pf-shell">
      <div className="pf-backdrop" aria-hidden="true">
        <div className="pf-aura" />
        <div className="pf-aura-secondary" />
        <div className="pf-grid-mask" />
      </div>

      {/* Shared Sticky Header (Harrison Jansma Structure × Raycast Dark Grading) */}
      <header className="pf-header">
        <div className="pf-header-inner">
          <Link href="/" className="pf-brand">
            <span className="pf-brand-badge">{PROFILE.monogram}</span>
            <span className="pf-brand-text">
              <span className="pf-brand-name">{PROFILE.shortName}</span>
              <span className="pf-brand-kicker">{PROFILE.kicker}</span>
            </span>
          </Link>

          <nav className="pf-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`pf-nav-link ${isActive(item.href) ? "is-current" : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}

            <span className="pf-nav-div" aria-hidden="true" />

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="pf-nav-ext"
            >
              LinkedIn ↗
            </a>

            <Link
              href="/resume"
              className={`pf-nav-cta ${isActive("/resume") ? "is-current" : ""}`}
            >
              Résumé
            </Link>
          </nav>
        </div>
        <div className="pf-header-strip" aria-hidden="true" />
      </header>

      <main className="pf-main">{children}</main>

      {/* Shared 3-Column Dark Footer */}
      <footer className="pf-footer">
        <div className="pf-footer-inner">
          <div className="pf-footer-grid">
            <div className="pf-footer-bio">
              <Link href="/" className="pf-brand">
                <span className="pf-brand-badge">{PROFILE.monogram}</span>
                <span className="pf-brand-name">{PROFILE.fullName}</span>
              </Link>
              <p>
                Senior Data Scientist &amp; ML Engineer. Open to conversations
                about production ML, time-series forecasting, GenAI, and MLOps.
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="pf-footer-email"
              >
                {PROFILE.email}
              </a>
            </div>

            <div className="pf-footer-col">
              <span className="pf-footer-heading">Pages</span>
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/resume">Résumé</Link>
            </div>

            <div className="pf-footer-col">
              <span className="pf-footer-heading">Elsewhere</span>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
            </div>
          </div>

          <div className="pf-footer-bottom">
            <span>© 2026 {PROFILE.fullName}</span>
            <span className="pf-footer-mono">
              Built with Next.js · {PROFILE.domain}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
