import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "../../components/SiteShell";
import { getProjectBySlug, PROJECTS } from "../../data/portfolioData";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Neelam Gangadhara Gannibabu`,
    description: project.shortSummary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <SiteShell>
      {/* Gradient Banner with Breadcrumb */}
      <section className="pf-case-banner">
        <div className="pf-container pf-case-banner-inner">
          <nav className="pf-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">→</span>
            <Link href="/projects">Projects</Link>
            <span aria-hidden="true">→</span>
            <span>{project.title}</span>
          </nav>

          <h1 className="pf-case-h1">{project.title}</h1>
          <p className="pf-case-sub">
            {project.role} · {project.client} · {project.status}
          </p>
        </div>
      </section>

      {/* Focused Single-Column Case Study Reading Body */}
      <article className="pf-section">
        <div className="pf-article-wrap">
          <span className="pf-eyebrow">{project.eyebrow}</span>
          <p className="pf-article-lead">{project.shortSummary}</p>

          {project.note && (
            <div className="pf-callout-box">{project.note}</div>
          )}

          {/* 3-Column Horizontal Stat Strip */}
          <div className="pf-stat-strip">
            {project.metrics.map((m) => (
              <div key={m.label} className="pf-stat-cell">
                <span className="pf-stat-val">{m.value}</span>
                <span className="pf-stat-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="pf-article-section">
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </div>

          <div className="pf-article-section">
            <h2>What I built, end to end</h2>
            <ul className="pf-article-list">
              {project.whatIBuilt.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="pf-article-section">
            <h2>Impact &amp; delivery</h2>
            <p>{project.impact}</p>
          </div>

          <div className="pf-article-section">
            <h2>Stack</h2>
            <div className="pf-pill-row">
              {project.stack.map((tech) => (
                <span key={tech} className="pf-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pf-article-footer">
            <Link href="/projects" className="pf-btn-ghost">
              ← All projects
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="pf-btn-primary"
            >
              Next: {nextProject.title} →
            </Link>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
