"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "./container";
import { CopyEmail } from "./connect";

export function SiteFooter() {
  const showContact = usePathname() !== "/contact";
  return (
    <footer>
      <Container>
        {showContact && (
          <section id="contact" className="section contact-invite">
            <h2><Link href="/contact">Let’s talk <ArrowUpRight /></Link></h2>
            <div className="email-line">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <CopyEmail />
            </div>
          </section>
        )}
        <div className="footnote">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          {showContact && <div className="foot-links">
            <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
            <a href={siteConfig.resumeHref} download>Resume <ArrowUpRight /></a>
          </div>}
          <a href="#top">Back to top <ArrowUp /></a>
        </div>
      </Container>
    </footer>
  );
}
