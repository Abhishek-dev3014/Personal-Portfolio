import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Container } from "@/components/container";
import { ExperienceList } from "@/components/experience-list";
import { experience, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description: `${siteConfig.name}’s work in iOS development, cross-platform apps, and enterprise training.`,
};

export default function ExperiencePage() {
  return (
    <Container className="page">
      <div className="page-heading">
        <h1>Experience<span className="period" /></h1>
        <a className="button secondary" href={siteConfig.resumeHref} download>Resume <Download size={18} /></a>
      </div>
      <ExperienceList items={experience} />
    </Container>
  );
}
