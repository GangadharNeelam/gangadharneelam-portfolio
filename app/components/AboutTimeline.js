"use client";

import { useState } from "react";
import Link from "next/link";

export default function AboutTimeline({ items }) {
  const [openIds, setOpenIds] = useState(() =>
    items.filter((i) => i.defaultOpen).map((i) => i.id)
  );

  const toggle = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="pf-timeline">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={`pf-timeline-item ${isOpen ? "is-open" : ""}`}
          >
            <div className="pf-timeline-rail" aria-hidden="true">
              <span className="pf-timeline-dot" />
            </div>

            <div className="pf-timeline-card">
              <button
                type="button"
                className="pf-timeline-trigger"
                aria-expanded={isOpen}
                onClick={() => toggle(item.id)}
              >
                <div className="pf-timeline-head-left">
                  <div className="pf-timeline-meta">
                    <span className="pf-timeline-period">{item.period}</span>
                    {item.badge && (
                      <span className="pf-timeline-badge">{item.badge}</span>
                    )}
                  </div>
                  <h3 className="pf-timeline-title">{item.title}</h3>
                  <p className="pf-timeline-org">{item.org}</p>
                </div>

                <span className="pf-timeline-toggle" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="pf-timeline-body">
                  <p className="pf-timeline-summary">{item.summary}</p>
                  <ul className="pf-timeline-bullets">
                    {item.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                  {item.links && item.links.length > 0 && (
                    <div className="pf-timeline-links">
                      {item.links.map((link) => (
                        <Link
                          key={link.slug}
                          href={`/projects/${link.slug}`}
                          className="pf-case-pill"
                        >
                          <span>{link.label}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
