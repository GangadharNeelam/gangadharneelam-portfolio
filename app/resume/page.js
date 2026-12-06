import Link from "next/link";
import SiteShell from "../components/SiteShell";
import PrintResumeButton from "../components/PrintResumeButton";
import {
  ACHIEVEMENTS,
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
} from "../data/portfolioData";

export const metadata = {
  title: "Résumé — Neelam Gangadhara Gannibabu (GD)",
  description:
    "Full structured résumé of Neelam Gangadhara Gannibabu — Senior Data Scientist specializing in Forecasting, Applied ML, GenAI, and Databricks/Azure MLOps.",
};

const TECHNICAL_SKILLS = [
  { label: "Programming Languages", value: "Python, PySpark, SQL" },
  {
    label: "ML & GenAI Frameworks",
    value: "Scikit-Learn, TensorFlow, LangChain, LightGBM, XGBoost, CatBoost, Optuna",
  },
  {
    label: "Cloud Services",
    value: "Databricks, Azure Functions, Azure OpenAI, Azure ML, Logic Apps, ADX, AWS",
  },
  {
    label: "Libraries & Tools",
    value: "NumPy, Pandas, Matplotlib, PowerBI, MLflow, Databricks Asset Bundles, Docker, Streamlit",
  },
];

export default function ResumePage() {
  return (
    <SiteShell>
      <section className="pf-page-hero pf-grid-bg">
        <div className="pf-container pf-resume-top">
          <div>
            <span className="pf-eyebrow">RÉSUMÉ</span>
            <h1 className="pf-page-h1">{PROFILE.fullName}</h1>
            <p className="pf-page-lead">
              {PROFILE.email} · {PROFILE.phone} ·{" "}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pf-inline-link"
              >
                linkedin.com/in/gangadhara-neelam ↗
              </a>
            </p>
          </div>

          <div className="pf-btn-row pf-no-print">
            <PrintResumeButton />
            <Link href="/projects" className="pf-btn-ghost">
              Explore case studies
            </Link>
          </div>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container pf-resume-sheet">
          {/* Summary */}
          <div className="pf-resume-block">
            <h2>Summary</h2>
            <p className="pf-body-p">
              Around 4 years of track record specializing in the development and
              deployment of machine learning solutions across Manufacturing,
              Energy, and Supply Chain domains. Core expertise spans time-series
              forecasting, classical ML, GenAI reasoning layers, and distributed
              PySpark pipelines powering scalable MLOps frameworks.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="pf-resume-block">
            <h2>Technical Skills</h2>
            <div className="pf-resume-skills">
              {TECHNICAL_SKILLS.map((s) => (
                <div key={s.label} className="pf-resume-skill-row">
                  <strong>{s.label}:</strong> <span>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Projects */}
          <div className="pf-resume-block">
            <h2>Client Projects</h2>
            <div className="pf-resume-projects">
              {PROJECTS.map((p) => (
                <div key={p.slug} className="pf-resume-project">
                  <div className="pf-resume-proj-head">
                    <h3>
                      <Link href={`/projects/${p.slug}`}>
                        {p.title} | {p.status} | {p.client}
                      </Link>
                    </h3>
                    <span className="pf-resume-role">{p.role}</span>
                  </div>
                  <p className="pf-resume-stack">{p.stack.join(" · ")}</p>
                  <p className="pf-resume-summary">{p.problem}</p>
                  <ul className="pf-article-list">
                    {p.whatIBuilt.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="pf-resume-block">
            <h2>Experience</h2>
            {EXPERIENCE_TIMELINE.filter((e) => e.id === "celebal-ds").map(
              (exp) => (
                <div key={exp.id} className="pf-resume-project">
                  <div className="pf-resume-proj-head">
                    <h3>{exp.title}</h3>
                    <span className="pf-resume-role">{exp.period}</span>
                  </div>
                  <p className="pf-resume-stack">{exp.org}</p>
                  <ul className="pf-article-list">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>

          {/* Certifications & Achievements */}
          <div className="pf-resume-block">
            <h2>Certifications &amp; Achievements</h2>
            <ul className="pf-article-list">
              {ACHIEVEMENTS.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div className="pf-resume-block">
            <h2>Education</h2>
            <div className="pf-resume-proj-head">
              <h3>B.Tech in Mechanical Engineering</h3>
              <span className="pf-resume-role">June 2020 – May 2023</span>
            </div>
            <p className="pf-resume-stack">
              Aditya College of Engineering &amp; Technology · Surampalem,
              Andhra Pradesh
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
