import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmail, LocalTime } from "@/components/connect";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} about mobile and full-stack development opportunities.`,
};

export default function ContactPage() {
  return (
    <Container className="page contact-page">
      <p className="availability">Available for work</p>
      <h1>Let’s talk<span className="period" /></h1>
      <div className="profile">
        <div>
          <p>Have a role or project in mind? I’m open to mobile and full-stack development opportunities, including remote work.</p>
          <div className="actions">
            <a href={`mailto:${siteConfig.email}`} className="button primary">Email me <ArrowUpRight size={18} /></a>
            <a href={siteConfig.resumeHref} className="button secondary" download>Resume <Download size={18} /></a>
          </div>
        </div>
        <dl className="contact-details">
          <div>
            <dt>Email</dt>
            <dd className="email-line"><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><CopyEmail /></dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>{siteConfig.phone}</a></dd>
          </div>
          <div><dt>Local time</dt><dd><LocalTime /></dd></div>
          <div>
            <dt>Social</dt>
            <dd>
              <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a>
            </dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}
