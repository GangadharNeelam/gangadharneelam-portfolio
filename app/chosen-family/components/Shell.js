"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_NAME, FOOTER_CONTENT } from "../data/siteContent";
import { CompassEmblem, OrnamentDivider } from "./Ornaments";

export function ChosenFamilyNav() {
  return (
    <header className="cf-header">
      <div className="cf-header-inner">
        <Link href="/chosen-family" className="cf-brand">
          <CompassEmblem size={24} />
          <span className="cf-brand-title">{BRAND_NAME}</span>
        </Link>
      </div>
    </header>
  );
}

export function ChosenFamilyFooter() {
  const pathname = usePathname();
  if (pathname && pathname.startsWith("/chosen-family/vault")) {
    return null;
  }

  return (
    <footer className="cf-footer" aria-label="Closing">
      <div className="cf-footer-inner">
        <OrnamentDivider variant="lotus" />
        <p className="cf-footer-quote">{FOOTER_CONTENT.quote}</p>
      </div>
    </footer>
  );
}
