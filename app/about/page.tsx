import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { Container } from "@/components/container";
import { ExperienceList } from "@/components/experience-list";
import { SectionHeading } from "@/components/section-heading";
import { SkillsGrid } from "@/components/skills-grid";
import { experience, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.about,
};

export default function AboutPage() {
  return (
    <Container className="page">
      <h1>About me<span className="period" /></h1>
      <div className="profile bio">
        <p>{siteConfig.about}</p>
        <div>
          <p>
            I’ve shipped four apps across the App Store and Google Play. They’re part of
            UTSAV, where an event planner can compare proposals and track a budget while
            a vendor manages leads, inventory, and payments for the same event.
          </p>
          <p>
            I built Momentum to help people track daily habits and see their progress
            week by week. My other web projects include a visual editor for HR teams
            and a studio site that lets you explore architecture as you scroll. I also
            experiment with computer vision and tools for personal finance.
          </p>
          <div className="actions">
            <Link href="/projects" className="button primary">Projects <ArrowUpRight size={18} /></Link>
            <a className="button secondary" href={siteConfig.resumeHref} download>Resume <Download size={18} /></a>
          </div>
        </div>
      </div>
      <section className="section profile">
        <SectionHeading title="Skills" />
        <SkillsGrid />
      </section>
      <section className="section">
        <SectionHeading title="Experience" link="Full experience" href="/experience" />
        <ExperienceList items={experience} compact />
      </section>
    </Container>
  );
}
