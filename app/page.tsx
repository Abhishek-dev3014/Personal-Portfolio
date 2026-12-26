import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { Container } from "@/components/container";
import { LocalTime, SocialLinks } from "@/components/connect";
import { ExperienceList } from "@/components/experience-list";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SkillsGrid } from "@/components/skills-grid";
import { experience, projects, siteConfig } from "@/data/site";

export default function HomePage() {
  const [first, last] = siteConfig.name.split(" ");
  return (
    <>
      <section id="home" className="hero" aria-label="Introduction">
        <Container>
          <div className="intro">
            <p className="availability">Available for work</p>
            <h1>{first} <br />{last}<span className="period" /></h1>
            <p className="role">{siteConfig.title}</p>
            <div className="actions">
              <a className="button primary" href="#projects">View projects <ArrowDown size={18} /></a>
              <a className="button secondary" href={siteConfig.resumeHref} download>Resume <Download size={18} /></a>
            </div>
            <div className="hero-meta">
              <SocialLinks />
              <LocalTime />
            </div>
          </div>
        </Container>
        <div className="hero-art" aria-hidden="true">
          <Image src="/himalayas.webp" width={1536} height={1024} alt="" unoptimized preload />
        </div>
      </section>

      <Container>
        <section id="projects" className="section">
          <SectionHeading title="Selected work" link="All projects" href="/projects" />
          <div className="project-grid">
            {projects.filter((project) => project.featured).map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
        <section id="experience" className="section">
          <SectionHeading title="Experience" link="Full experience" href="/experience" />
          <ExperienceList items={experience} compact />
        </section>
        <section id="about" className="section">
          <SectionHeading title="About me" link="More about me" href="/about" />
          <div className="profile">
            <p>{siteConfig.about}</p>
            <SkillsGrid />
          </div>
        </section>
      </Container>
    </>
  );
}
