import Link from "next/link";
import SiteShell from "../components/SiteShell";
import AboutTimeline from "../components/AboutTimeline";
import {
  ACHIEVEMENTS,
  EXPERIENCE_TIMELINE,
  PROFILE,
} from "../data/portfolioData";

export const metadata = {
  title: "About — Neelam Gangadhara Gannibabu (GD)",
  description:
    "Background, Celebal Technologies leadership experience, Databricks certification, and career timeline of Neelam Gangadhara Gannibabu.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      {/* Intro Split */}
      <section className="pf-page-hero pf-grid-bg">
        <div className="pf-container pf-stack-md">
          <div>
            <span className="pf-eyebrow">ABOUT ME</span>
            <h1 className="pf-page-h1">Hi, I&apos;m Gangadhara (GD)</h1>
            <p className="pf-page-lead">
              Senior Data Scientist, MLOps Architect &amp; Reporting Manager
              building applied AI systems for Manufacturing, Energy, and Supply
              Chain.
            </p>
          </div>

          <div className="pf-about-split pf-about-split--top">
            <div className="pf-about-left">
              <div className="pf-profile-card">
                <div className="pf-profile-monogram">{PROFILE.monogram}</div>
                <p className="pf-profile-name">{PROFILE.fullName}</p>
                <p className="pf-profile-role">
                  Senior Data Scientist · MLOps · GenAI
                </p>
                <p className="pf-profile-org">{PROFILE.email}</p>
              </div>

              <div className="pf-btn-row">
                <Link href="/projects" className="pf-btn-primary">
                  Selected work
                </Link>
                <Link href="/resume" className="pf-btn-ghost">
                  Résumé
                </Link>
              </div>
            </div>

            <div className="pf-about-right">
              <p className="pf-body-p">
                My path into machine learning started with a B.Tech in
                Mechanical Engineering — which gave me a practical instinct for
                physical processes, industrial telemetry, and why models only
                matter when plant operators and supply-chain planners can
                actually trust them.
              </p>
              <p className="pf-body-p">
                Today at Celebal Technologies, I work end-to-end across
                Databricks, PySpark, Azure ML, and Azure OpenAI: building
                medallion feature stores, forecasting demand and 31k-site energy
                loads, adding plain-English LLM reasoning over supply-chain
                predictions, and shipping automated CI/CD pipelines with
                Databricks Asset Bundles.
              </p>
              <p className="pf-body-p">
                Along the way, I have mentored a team of 4 engineers as a
                Reporting Manager, turned a client-hosted hackathon win into a
                scalable production project, and helped shape technical
                proposals that won multiple enterprise engagements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expandable Chronological Experience Timeline */}
      <section className="pf-section">
        <div className="pf-container pf-stack-md">
          <div className="pf-section-head">
            <span className="pf-eyebrow">EXPERIENCE &amp; MILESTONES</span>
            <h2 className="pf-section-title">
              Mechanical Engineering to Production ML &amp; GenAI
            </h2>
            <p className="pf-section-sub">
              Expand a milestone to see what I built and delivered there.
            </p>
          </div>

          <AboutTimeline items={EXPERIENCE_TIMELINE} />
        </div>
      </section>

      {/* Certifications & Recognition */}
      <section className="pf-section pf-banded">
        <div className="pf-container pf-stack-md">
          <div className="pf-section-head">
            <span className="pf-eyebrow">CERTIFICATIONS &amp; ACHIEVEMENTS</span>
            <h2 className="pf-section-title">Highlights along the way</h2>
          </div>

          <div className="pf-achieve-grid">
            {ACHIEVEMENTS.map((item, idx) => (
              <div key={idx} className="pf-achieve-card">
                <span className="pf-achieve-num">0{idx + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
