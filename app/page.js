import Link from "next/link";
import SiteShell from "./components/SiteShell";
import {
  CAPABILITIES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "./data/portfolioData";

export default function HomePage() {
  const spotlight = PROJECTS.find((p) => p.spotlight) || PROJECTS[0];
  const featuredRows = PROJECTS.filter((p) => p.featured && !p.spotlight);

  return (
    <SiteShell>
      {/* ================================================================= */}
      {/* HERO — 2-Column Split + Production MLOps/GenAI Architecture Card  */}
      {/* ================================================================= */}
      <section className="pf-hero pf-grid-bg">
        <div className="pf-container pf-hero-grid">
          <div className="pf-hero-left">
            <div className="pf-avatar-ring" aria-hidden="true">
              <span className="pf-avatar-inner">{PROFILE.monogram}</span>
            </div>

            <div className="pf-status-pill" role="status">
              <span className="pf-live-dot" aria-hidden="true" />
              <span>{PROFILE.rolePill}</span>
            </div>

            <h1 className="pf-hero-title">
              Neelam <span className="pf-serif-accent">Gangadhara</span>
            </h1>

            <p className="pf-hero-lead">{PROFILE.headlineLead}</p>

            <div className="pf-kpi-strip">
              {PROFILE.heroKpis.map((kpi) => (
                <div key={kpi.label} className="pf-kpi-item">
                  <span className="pf-kpi-value">{kpi.value}</span>
                  <span className="pf-kpi-label">{kpi.label}</span>
                </div>
              ))}
            </div>

            <div className="pf-btn-row">
              <a href="#work" className="pf-btn-primary">
                View portfolio
              </a>
              <Link href="/resume" className="pf-btn-ghost">
                Résumé
              </Link>
            </div>
          </div>

          {/* Right-Column Dark System Architecture Card */}
          <div className="pf-hero-right">
            <div className="pf-arch-card">
              <div className="pf-arch-head">
                <span className="pf-arch-title">
                  ENTERPRISE MLOPS &amp; GENAI · ARCHITECTURE
                </span>
                <span className="pf-arch-live">
                  <span className="pf-live-dot" aria-hidden="true" />
                  PRODUCTION
                </span>
              </div>

              <div className="pf-arch-node">
                <span className="pf-arch-lbl">SOURCES</span>
                <span className="pf-arch-val">
                  ERP · Smart Meters (31k) · Real-Time IoT (ADX / SQL)
                </span>
              </div>

              <div className="pf-arch-connector" aria-hidden="true">
                <span className="pf-arch-pulse" />
              </div>

              <div className="pf-arch-node">
                <span className="pf-arch-lbl">PIPELINE &amp; FEATURE STORE</span>
                <span className="pf-arch-val">
                  Bronze → Silver · PySpark &amp; Databricks Feature Tables
                </span>
              </div>

              <div className="pf-arch-fork" aria-hidden="true">
                <span className="pf-arch-fork-line" />
              </div>

              <div className="pf-arch-branches">
                <div className="pf-arch-branch">
                  <strong>Forecasting</strong>
                  <span>XGBoost · Optuna</span>
                </div>
                <div className="pf-arch-branch">
                  <strong>Process &amp; Churn</strong>
                  <span>LightGBM · Multi-Out</span>
                </div>
                <div className="pf-arch-branch">
                  <strong>GenAI Reasoning</strong>
                  <span>GPT-4o-mini · Prompt</span>
                </div>
              </div>

              <div className="pf-arch-connector" aria-hidden="true">
                <span className="pf-arch-pulse" />
              </div>

              <div className="pf-arch-node is-accent">
                <span className="pf-arch-lbl">DELIVERED AT SCALE</span>
                <span className="pf-arch-val">
                  DABs CI/CD · Databricks Apps · Azure Functions · Docker
                </span>
              </div>

              <p className="pf-arch-caption">
                The shape of the production systems below — unified pipelines,
                segmented models, automated multi-workspace delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 01 — SELECTED WORK (Spotlight + 3 Featured Horizontal Rows)       */}
      {/* ================================================================= */}
      <section id="work" className="pf-section">
        <div className="pf-container pf-stack-md">
          <div className="pf-section-head">
            <span className="pf-eyebrow">01 — SELECTED WORK</span>
            <h2 className="pf-section-title">Systems in production</h2>
            <p className="pf-section-sub">
              End-to-end machine learning, GenAI explainability, and industrial
              MLOps shipped across global enterprise teams.
            </p>
          </div>

          <div className="pf-hairline" aria-hidden="true" />

          {/* Flagship Spotlight Card */}
          <div className="pf-spotlight-card">
            <div className="pf-spotlight-copy">
              <span className="pf-spotlight-badge">
                ★ FLAGSHIP PRODUCTION SYSTEM · {spotlight.client.toUpperCase()}
              </span>
              <h3 className="pf-spotlight-title">{spotlight.title}</h3>
              <p className="pf-spotlight-desc">{spotlight.shortSummary}</p>

              <div className="pf-pill-row">
                {spotlight.stack.slice(0, 5).map((tech) => (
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
                <Link href="/projects" className="pf-btn-ghost">
                  All 7 projects
                </Link>
              </div>
            </div>

            <div className="pf-spotlight-visual" aria-hidden="true">
              <div className="pf-mini-arch">
                <div className="pf-mini-arch-head">
                  <span>SYNGENTA · NORTH AMERICA</span>
                  <span className="pf-status-live">PROD</span>
                </div>
                <div className="pf-mini-step">
                  <span className="pf-mini-lbl">INGESTION</span>
                  <span>Sales + Weather + Geo → Silver Layer</span>
                </div>
                <div className="pf-mini-arrow">↓</div>
                <div className="pf-mini-step">
                  <span className="pf-mini-lbl">MODELLING</span>
                  <span>Regional Segments · Optuna + Unity Catalog</span>
                </div>
                <div className="pf-mini-arrow">↓</div>
                <div className="pf-mini-step is-highlight">
                  <span className="pf-mini-lbl">CONSUMPTION</span>
                  <span>DABs Auto-Promotion · Streamlit App</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Featured Case-Study Rows */}
          <div className="pf-row-list">
            {featuredRows.map((project) => (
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
                  </div>

                  <h3 className="pf-row-title">{project.title}</h3>

                  <div className="pf-pill-row">
                    {project.stack.slice(0, 5).map((tech) => (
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
                  <span className="pf-row-arrow">Read write-up →</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="pf-center-action">
            <Link href="/projects" className="pf-btn-ghost">
              See all 7 projects →
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 02 — WHAT I WORK ON (2-Column × 3-Row Capability Grid)            */}
      {/* ================================================================= */}
      <section className="pf-section pf-banded">
        <div className="pf-container pf-stack-md">
          <div className="pf-section-head">
            <span className="pf-eyebrow">02 — WHAT I WORK ON</span>
            <h2 className="pf-section-title">
              From raw pipelines to production scale
            </h2>
            <p className="pf-section-sub">The problems I love solving.</p>
          </div>

          <div className="pf-cap-grid">
            {CAPABILITIES.map((cap) => (
              <article key={cap.title} className="pf-cap-card">
                <h3>{cap.title}</h3>
                <p>{cap.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 03 — SKILLS & TOOLING (3 Stacked Categories: Case Studies + Tools)*/}
      {/* ================================================================= */}
      <section className="pf-section">
        <div className="pf-container pf-stack-md">
          <div className="pf-section-head">
            <span className="pf-eyebrow">03 — SKILLS &amp; TOOLING</span>
            <h2 className="pf-section-title">The stack I reach for</h2>
            <p className="pf-section-sub">
              Paired directly with the production systems where each tool was
              battle-tested.
            </p>
          </div>

          <div className="pf-skill-blocks">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="pf-skill-block">
                <h3 className="pf-skill-block-title">{group.title}</h3>

                <div className="pf-skill-row">
                  <span className="pf-skill-row-lbl">Case studies</span>
                  <div className="pf-pill-row">
                    {group.caseStudies.map((cs) => (
                      <Link
                        key={cs.slug}
                        href={`/projects/${cs.slug}`}
                        className="pf-case-pill"
                      >
                        <span>{cs.label}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pf-skill-row">
                  <span className="pf-skill-row-lbl">Tools</span>
                  <div className="pf-pill-row">
                    {group.tools.map((tool) => (
                      <span key={tool} className="pf-tech-pill">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 04 — ABOUT ME (2-Column Split: Profile Card + Narrative)          */}
      {/* ================================================================= */}
      <section className="pf-section pf-banded">
        <div className="pf-container pf-about-split">
          <div className="pf-about-left">
            <div className="pf-profile-card">
              <div className="pf-profile-monogram">{PROFILE.monogram}</div>
              <p className="pf-profile-name">{PROFILE.fullName}</p>
              <p className="pf-profile-role">
                Data Scientist (Senior Software Engineer)
              </p>
              <p className="pf-profile-org">Celebal Technologies</p>
            </div>

            <div className="pf-social-row">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pf-social-btn"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="pf-social-btn"
              >
                GitHub ↗
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="pf-social-btn"
              >
                Email
              </a>
            </div>
          </div>

          <div className="pf-about-right">
            <span className="pf-eyebrow">04 — ABOUT ME</span>
            <h2 className="pf-section-title">
              Applied ML built to survive real-world production
            </h2>
            <p className="pf-body-p">
              Over the past 4 years at Celebal Technologies, I have focused on
              turning messy operational data across Manufacturing, Energy, and
              Supply Chain into reliable production machine learning platforms —
              from North American seed forecasting to 30+ cement plants running
              real-time quality recommendations.
            </p>
            <p className="pf-body-p">
              I am a Databricks Certified Machine Learning Professional who
              enjoys owning the entire arc: Bronze-to-Silver PySpark pipelines,
              Feature Tables, Optuna-tuned models, GPT-4o-mini reasoning layers,
              and automated Databricks Asset Bundles CI/CD.
            </p>
            <p className="pf-body-p">
              Beyond hands-on engineering, I was promoted to Reporting Manager
              mentoring a team of 4 engineers, won a client hackathon that grew
              into a production engagement, and partner closely with pre-sales
              teams on end-to-end solution architecture.
            </p>

            <div className="pf-btn-row">
              <Link href="/about" className="pf-btn-primary">
                More about me
              </Link>
              <Link href="/resume" className="pf-btn-ghost">
                View résumé
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
