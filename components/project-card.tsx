"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/site";
import { ProjectDialog } from "./project-dialog";
import { ProjectVisual } from "./project-visual";
import { revealItems } from "./motion";

function ProjectCard({ project, open, highlight }: { project: Project; open: () => void; highlight: boolean }) {
  const image = useRef<HTMLDivElement>(null);

  function track(event: PointerEvent<HTMLElement>) {
    const frame = image.current;
    if (!frame || event.pointerType !== "mouse" ||
      !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    const bounds = frame.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    frame.style.setProperty("--tilt-x", `${(0.5 - y) * 6}deg`);
    frame.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
    frame.style.setProperty("--hot-x", `${x * 100}%`);
    frame.style.setProperty("--hot-y", `${y * 100}%`);
  }

  return (
    <article className={highlight ? "project-card project-lead" : "project-card"} onPointerMove={track}
      onPointerLeave={() => image.current?.removeAttribute("style")}>
      <div ref={image} className="project-frame">
        <ProjectVisual project={project} />
        <span className="view-mark" aria-hidden="true"><ArrowUpRight /></span>
      </div>
      <div className="project-title">
        <h3>
          <button aria-haspopup="dialog" onClick={open}>
            {project.title} <ArrowUpRight size={23} />
          </button>
        </h3>
        <span>{project.category}</span>
      </div>
      <p>{project.summary}</p>
      {highlight && (
        <ul className="tags" aria-label="Key technologies">
          {project.stack.slice(0, 4).map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      )}
    </article>
  );
}

export function ProjectGrid({ projects, highlightFirst = false }: { projects: Project[]; highlightFirst?: boolean }) {
  // The native close event arrives after dismissal. A quick search can change
  // the grid first, so keep the viewer's index and filtered list together.
  const [viewer, setViewer] = useState<{ start: number; projects: Project[] } | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (grid.current) return revealItems(grid.current.querySelectorAll(".project-card"));
  }, [projects]);

  return (
    <>
      <div ref={grid} className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} highlight={highlightFirst && index === 0}
            open={() => setViewer({ start: index, projects })} />
        ))}
      </div>
      {viewer && <ProjectDialog {...viewer} onClose={() => setViewer(null)} />}
    </>
  );
}
