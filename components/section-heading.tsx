import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionHeading({ title, href, link }: { title: string; href?: string; link?: string }) {
  return (
    <div className="section-heading">
      <h2>
        <svg className="star" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3.4" aria-hidden="true">
          <path d="M16 0v32M0 16h32M8 2.14l16 27.72M2.14 8l27.72 16M2.14 24L29.86 8M8 29.86L24 2.14" />
        </svg>
        {title}
      </h2>
      {href && <Link href={href} className="text-link">{link} <ArrowUpRight size={18} /></Link>}
    </div>
  );
}
