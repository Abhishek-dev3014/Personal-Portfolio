import { HeroArt } from "@/components/hero-art";
import { ArrowDown, Download } from "lucide-react";
import { Container } from "@/components/container";
import { LocalTime, SocialLinks } from "@/components/connect";
import { ExperienceList } from "@/components/experience-list";
import { ProjectGrid } from "@/components/project-card";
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
            <h1>
              <span className="name-line">{first}</span>{" "}
              <span className="name-line">{last}<span className="period" /></span>
            </h1>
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
        <HeroArt />
      </section>

      <Container>
        <section id="projects" className="section">
          <SectionHeading title="Selected work" link="All projects" href="/projects" />
          <ProjectGrid projects={projects.filter((project) => project.featured)} highlightFirst />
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
