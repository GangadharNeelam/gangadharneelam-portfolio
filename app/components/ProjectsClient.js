"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const FILTERS = [
  { id: "all", label: "All work" },
  { id: "forecasting", label: "Forecasting" },
  { id: "genai", label: "GenAI & Retention" },
  { id: "iot", label: "Industrial IoT" },
  { id: "mlops", label: "MLOps & Cloud" },
];

const GROUPS = [
  {
    id: "forecasting",
    title: "Forecasting & Demand Intelligence",
    subtitle:
      "Multi-horizon demand and 31k-site energy load forecasting built on Databricks Feature Tables and clustered ensembles.",
  },
  {
    id: "genai",
    title: "GenAI Reasoning & Supply Chain ML",
    subtitle:
      "Combining structured ML predictions with GPT-4o-mini plain-English explanations and business-aligned retention scoring.",
  },
  {
    id: "iot",
    title: "Real-Time IoT & Cloud MLOps Platforms",
    subtitle:
      "Manufacturing process optimization, ~45-plant automated alerting, and multi-environment cloud ML migrations.",
  },
];

export default function ProjectsClient({ projects }) {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(() => {
    const map = { all: projects.length };
    FILTERS.forEach((f) => {
      if (f.id !== "all") {
        map[f.id] = projects.filter((p) => p.categories.includes(f.id)).length;
      }
    });
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.categories.includes(filter));
  }, [projects, filter]);

  const spotlight = projects.find((p) => p.spotlight) || projects[0];
  const showSpotlight =
    filter === "all" || spotlight.categories.includes(filter);

  return (
    <>
      {/* Page Header with Filter Pills */}
      <section className="pf-page-hero pf-grid-bg">
        <div className="pf-container">
          <span className="pf-eyebrow">PROJECTS</span>
          <h1 className="pf-page-h1">Seven systems, POC to production</h1>
          <p className="pf-page-lead">
            Production forecasting platforms, GenAI explainability layers,
            real-time manufacturing IoT models, and cloud MLOps migrations built
            for enterprise teams.
          </p>

          <div
            className="pf-filter-bar"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`pf-filter-pill ${active ? "is-active" : ""}`}
                  onClick={() => setFilter(item.id)}
                >
                  <span>{item.label}</span>
                  <span className="pf-filter-count">{counts[item.id]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Body */}
      <section className="pf-section">
        <div className="pf-container pf-stack-lg">
          {/* Flagship Spotlight Card */}
          {showSpotlight && (
            <div className="pf-spotlight-card">
              <div className="pf-spotlight-copy">
                <span className="pf-spotlight-badge">
                  ★ FLAGSHIP PRODUCTION SYSTEM · {spotlight.client.toUpperCase()}
                </span>
                <h2 className="pf-spotlight-title">{spotlight.title}</h2>
                <p className="pf-spotlight-desc">{spotlight.shortSummary}</p>

                <div className="pf-pill-row">
                  {spotlight.stack.slice(0, 6).map((tech) => (
                    <span key={tech} className="pf-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pf-btn-row">
                  <Link
                    href={`/projects/${spotlight.slug}`}
                    className="pf-btn-primary"
                  >
                    Read the case study →
                  </Link>
                  <Link href="/resume" className="pf-btn-ghost">
                    View résumé
                  </Link>
                </div>
              </div>

              <div className="pf-spotlight-visual" aria-hidden="true">
                <div className="pf-mini-arch">
                  <div className="pf-mini-arch-head">
                    <span>DATABRICKS · PRODUCTION</span>
                    <span className="pf-status-live">LIVE</span>
                  </div>
                  <div className="pf-mini-step">
                    <span className="pf-mini-lbl">DATA</span>
                    <span>Bronze → Silver · Feature Tables</span>
                  </div>
                  <div className="pf-mini-arrow">↓</div>
                  <div className="pf-mini-step">
                    <span className="pf-mini-lbl">MODELS</span>
                    <span>Regional Segmented Reg · Optuna + MLflow</span>
                  </div>
                  <div className="pf-mini-arrow">↓</div>
                  <div className="pf-mini-step is-highlight">
                    <span className="pf-mini-lbl">DELIVERY</span>
                    <span>DABs Dev→Prod CI/CD · Streamlit App</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grouped Case-Study Rows */}
          {GROUPS.map((group) => {
            const groupItems = filtered.filter((p) => p.group === group.id);
            if (groupItems.length === 0) return null;

            return (
              <div key={group.id} className="pf-group-block">
                <div className="pf-group-head">
                  <h2>{group.title}</h2>
                  <p>{group.subtitle}</p>
                </div>

                <div className="pf-row-list">
                  {groupItems.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="pf-row-card"
                    >
                      <div className="pf-row-main">
                        <div className="pf-row-kicker">
                          <span className="pf-row-num">{project.num}</span>
                          <span>·</span>
                          <span>
                            {project.client} · {project.status}
                          </span>
                          <span>·</span>
                          <span>{project.role}</span>
                        </div>

                        <h3 className="pf-row-title">{project.title}</h3>

                        <div className="pf-pill-row">
                          {project.stack.slice(0, 6).map((tech) => (
                            <span key={tech} className="pf-tech-pill">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <p className="pf-row-desc">{project.shortSummary}</p>
                      </div>

                      <div className="pf-row-metrics">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="pf-row-metric">
                            <span className="pf-row-metric-val">{m.value}</span>
                            <span className="pf-row-metric-lbl">{m.label}</span>
                          </div>
                        ))}
                        <span className="pf-row-arrow">Case study →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="pf-section pf-banded">
        <div className="pf-container pf-cta-band">
          <p className="pf-cta-band-text">
            Want the full detail, with dates, certifications, and stack?
          </p>
          <Link href="/resume" className="pf-btn-primary">
            View my résumé
          </Link>
        </div>
      </section>
    </>
  );
}
