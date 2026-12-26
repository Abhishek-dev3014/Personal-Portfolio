import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ProjectsGallery } from "@/components/projects-gallery";
import { projects, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Browse mobile apps, websites, and machine learning projects by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  return (
    <Container className="page">
      <h1>Projects<span className="period" /></h1>
      <ProjectsGallery projects={projects} />
    </Container>
  );
}
