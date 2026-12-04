"use client";

import { useEffect, useRef, useState } from "react";

const COMMAND_ITEMS = [
  {
    id: "identity",
    title: "GD — Neelam Gangadhara Gannibabu",
    subtitle: "Senior Data Scientist · Applied AI, Forecasting & MLOps",
    tag: "Identity",
    tone: "coral",
  },
  {
    id: "ideas",
    title: "Ideas & Case Studies",
    subtitle: "Empty workspace — project write-ups coming soon",
    tag: "Reserved",
    tone: "violet",
  },
  {
    id: "experiments",
    title: "GenAI & Pipeline Sandbox",
    subtitle: "Placeholder for interactive ML demos & architecture notes",
    tag: "Soon",
    tone: "cyan",
  },
  {
    id: "contact",
    title: "Connect with GD",
    subtitle: "gangadharneelam07@gmail.com · linkedin.com/in/gangadhara-neelam",
    tag: "Contact",
    tone: "neutral",
    href: "mailto:gangadharneelam07@gmail.com",
  },
];

export default function PortfolioStage() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState("identity");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
    setPointer({ x, y });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const filtered = COMMAND_ITEMS.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q)
    );
  });

  return (
    <div className="rc-shell">
      <div className="rc-backdrop" aria-hidden="true">
        <div className="rc-aura" />
        <div className="rc-aura-secondary" />
        <div className="rc-grid-mask" />
      </div>

      {/* Top Glass Nav */}
      <div className="rc-nav-wrap">
        <header className="rc-nav">
          <a href="#top" className="rc-brand">
            <span className="rc-brand-badge">GD</span>
            <span>Neelam Gangadhara Gannibabu</span>
            <span className="rc-brand-domain">· gangadharneelam.com</span>
          </a>

          <nav className="rc-nav-links" aria-label="Primary">
            <a href="#workspace" className="rc-nav-link">
              Workspace
            </a>
            <a href="#ideas" className="rc-nav-link">
              Ideas
            </a>
            <a
              href="https://www.linkedin.com/in/gangadhara-neelam"
              target="_blank"
              rel="noreferrer"
              className="rc-nav-link"
            >
              LinkedIn
            </a>
          </nav>

          <div className="rc-live-pill" role="status">
            <span className="rc-live-dot" aria-hidden="true" />
            <span>Website is Live</span>
          </div>
        </header>
      </div>

      <main id="top" className="rc-main">
        {/* Hero Stage with Floating Motion Objects */}
        <section
          className="rc-hero"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="rc-float-layer" aria-hidden="true">
            <div
              className="rc-float-obj rc-float-1"
              style={{
                marginLeft: `${pointer.x * 0.45}px`,
                marginTop: `${pointer.y * 0.45}px`,
              }}
            >
              <span className="rc-float-key">⌘</span>
              <span>GD Space</span>
            </div>

            <div
              className="rc-float-obj rc-float-2"
              style={{
                marginRight: `${-pointer.x * 0.55}px`,
                marginTop: `${pointer.y * 0.35}px`,
              }}
            >
              <span className="rc-float-key">AI</span>
              <span>Applied ML</span>
            </div>

            <div
              className="rc-float-obj rc-float-3"
              style={{
                marginLeft: `${pointer.x * 0.65}px`,
                marginTop: `${-pointer.y * 0.45}px`,
              }}
            >
              <span className="rc-float-key">Py</span>
              <span>PySpark · MLOps</span>
            </div>

            <div
              className="rc-float-obj rc-float-4"
              style={{
                marginRight: `${-pointer.x * 0.4}px`,
                marginTop: `${-pointer.y * 0.5}px`,
              }}
            >
              <span className="rc-float-key">↗</span>
              <span>Empty Canvas</span>
            </div>
          </div>

          <div className="rc-hero-content">
            <div className="rc-eyebrow">
              <span>gangadharneelam.com</span>
              <span aria-hidden="true">·</span>
              <span>Personal Workspace</span>
            </div>

            <h1 className="rc-title">
              Built by <span className="rc-gd-highlight">GD</span>
            </h1>

            <p className="rc-full-name">
              <span>Neelam</span>
              <span className="rc-full-name-serif">Gangadhara</span>
              <span>Gannibabu</span>
            </p>

            <p className="rc-subtitle">
              A minimal Raycast-inspired dark canvas for ML systems, GenAI
              ideas, and scalable MLOps — kept clean and empty for now while the
              full portfolio takes shape.
            </p>

            <div className="rc-cta-row">
              <a
                href="mailto:gangadharneelam07@gmail.com"
                className="rc-btn-primary"
              >
                <span>Say Hello</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9.75 4.75 13.25 8m0 0-3.5 3.25M13.25 8H2.75"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/gangadhara-neelam"
                target="_blank"
                rel="noreferrer"
                className="rc-btn-secondary"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Raycast Command Window Mockup */}
          <div id="workspace" className="rc-launcher-wrap">
            <div className="rc-launcher-glow" aria-hidden="true" />
            <div
              className="rc-launcher"
              role="region"
              aria-label="GD command palette preview"
            >
              <div className="rc-launcher-topbar">
                <div className="rc-traffic" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type to filter GD's workspace..."
                  aria-label="Filter GD workspace commands"
                  className="rc-search-input"
                />

                <span className="rc-kbd-hint">⌘K</span>
              </div>

              <div className="rc-launcher-body">
                <div className="rc-command-label">Workspace Index</div>

                {filtered.length > 0 ? (
                  filtered.map((item) => {
                    const iconClass =
                      item.tone === "coral"
                        ? "rc-command-icon"
                        : `rc-command-icon ${item.tone}`;
                    const content = (
                      <>
                        <div className="rc-command-left">
                          <span className={iconClass} aria-hidden="true">
                            {item.id === "identity" && (
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M8 2.25 13.25 5.2v5.6L8 13.75 2.75 10.8V5.2L8 2.25Z"
                                  stroke="currentColor"
                                  strokeWidth="1.4"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                            {item.id === "ideas" && (
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M4.39 8.2 1.75 10 8 14.25 14.25 10l-2.64-1.8M8 1.75 14.25 6 8 10.25 1.75 6 8 1.75Z"
                                  stroke="currentColor"
                                  strokeWidth="1.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                            {item.id === "experiments" && (
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M6.25 2.75h3.5M7 2.75v3.1l-3.45 5.6A1.5 1.5 0 0 0 4.83 13.75h6.34a1.5 1.5 0 0 0 1.28-2.3L9 5.85v-3.1"
                                  stroke="currentColor"
                                  strokeWidth="1.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                            {item.id === "contact" && (
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M2.75 4.25h10.5v7.5H2.75v-7.5Zm0 .5L8 8.5l5.25-3.75"
                                  stroke="currentColor"
                                  strokeWidth="1.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                          <div className="rc-command-text">
                            <span className="rc-command-title">
                              {item.title}
                            </span>
                            <span className="rc-command-sub">
                              {item.subtitle}
                            </span>
                          </div>
                        </div>
                        <span className="rc-command-tag">{item.tag}</span>
                      </>
                    );

                    if (item.href) {
                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          className={`rc-command-row ${
                            activeId === item.id ? "is-active" : ""
                          }`}
                          onMouseEnter={() => setActiveId(item.id)}
                        >
                          {content}
                        </a>
                      );
                    }

                    return (
                      <div
                        key={item.id}
                        className={`rc-command-row ${
                          activeId === item.id ? "is-active" : ""
                        }`}
                        onMouseEnter={() => setActiveId(item.id)}
                      >
                        {content}
                      </div>
                    );
                  })
                ) : (
                  <div className="rc-command-row">
                    <div className="rc-command-text">
                      <span className="rc-command-title">
                        Empty for now — nothing matching &ldquo;{query}&rdquo;
                      </span>
                      <span className="rc-command-sub">
                        More sections will be added soon.
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="rc-launcher-footer">
                <span>GD · Neelam Gangadhara Gannibabu</span>
                <span>Press ⌘K to search</span>
              </div>
            </div>
          </div>
        </section>

        {/* Empty Bento Grid with Floating / Orbiting Motion Objects */}
        <section id="ideas" aria-labelledby="ideas-heading">
          <div className="rc-section-head">
            <span className="rc-section-kicker">Ideas &amp; Placeholder Space</span>
            <h2 id="ideas-heading" className="rc-section-title">
              Clean space, ready for what comes next
            </h2>
            <p className="rc-section-desc">
              Intentionally left minimal for now — a modular layout reserved for
              GD&apos;s case studies, experiments, and engineering notes.
            </p>
          </div>

          <div className="rc-bento-grid">
            <article className="rc-bento-card rc-bento-wide">
              <div className="rc-bento-stage" aria-hidden="true">
                <div className="rc-mini-card c1">
                  <span className="rc-mini-line short" />
                  <span className="rc-mini-line" />
                  <span className="rc-mini-line" />
                </div>
                <div className="rc-mini-card c2">
                  <span className="rc-mini-line short" />
                  <span className="rc-mini-line" />
                  <span className="rc-mini-line" />
                </div>
              </div>
              <div className="rc-bento-meta">
                <h3>Selected Projects</h3>
                <p>
                  Space reserved for production ML systems, forecasting
                  pipelines, and GenAI builds.
                </p>
                <span className="rc-empty-tag">Empty · Coming Soon</span>
              </div>
            </article>

            <article className="rc-bento-card rc-bento-wide">
              <div className="rc-bento-stage" aria-hidden="true">
                <div className="rc-chip-cloud">
                  <span className="rc-idea-chip a1">Forecasting</span>
                  <span className="rc-idea-chip a2">GenAI Reasoning</span>
                  <span className="rc-idea-chip a3">MLOps</span>
                  <span className="rc-idea-chip a4">Databricks</span>
                </div>
              </div>
              <div className="rc-bento-meta">
                <h3>Ideas &amp; Focus Areas</h3>
                <p>
                  High-level themes for GD&apos;s upcoming showcase — kept light
                  until the full write-ups land.
                </p>
                <span className="rc-empty-tag">Drafting</span>
              </div>
            </article>

            <article className="rc-bento-card" style={{ gridColumn: "span 12" }}>
              <div className="rc-bento-stage" aria-hidden="true">
                <div className="rc-orbit">
                  <div className="rc-orbit-ring">
                    <span className="rc-orbit-dot" />
                  </div>
                  <span className="rc-orbit-core">GD</span>
                </div>
              </div>
              <div className="rc-bento-meta">
                <h3>Neelam Gangadhara Gannibabu (GD)</h3>
                <p>
                  Data Scientist &amp; ML Engineer · Full portfolio coming soon
                  at gangadharneelam.com.
                </p>
                <span className="rc-empty-tag">gangadharneelam.com</span>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="rc-footer">
        <div className="rc-footer-left">
          <strong>GD</strong>
          <span>·</span>
          <span>Neelam Gangadhara Gannibabu</span>
          <span>·</span>
          <span>gangadharneelam.com</span>
        </div>

        <div className="rc-footer-links">
          <a href="mailto:gangadharneelam07@gmail.com">
            gangadharneelam07@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/gangadhara-neelam"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
