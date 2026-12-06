import SiteShell from "../components/SiteShell";
import ProjectsClient from "../components/ProjectsClient";
import { PROJECTS } from "../data/portfolioData";

export const metadata = {
  title: "Projects — Neelam Gangadhara Gannibabu (GD)",
  description:
    "Seven production, MVP, and POC machine learning, GenAI, forecasting, and MLOps systems built across Syngenta, Petronus Lubricants, Enmax Energy, Ultratech, and Capital Power.",
};

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ProjectsClient projects={PROJECTS} />
    </SiteShell>
  );
}
