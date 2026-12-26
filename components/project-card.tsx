"use client";

import { useId, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/site";
import { ProjectVisual } from "./project-visual";

export function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-title">
        <h3>
          <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {project.title} <ArrowUpRight size={23} />
          </button>
        </h3>
        <span>{project.category}</span>
      </div>
      <p>{project.summary}</p>

      <dialog className="project-dialog" ref={dialog} aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div>
          <button className="close icon-button" aria-label="Close project" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
          <ProjectVisual project={project} />
          <div className="project-details">
            <p className="eyebrow">{project.category}</p>
            <h2 id={titleId}>{project.title}</h2>
            <p>{project.description}</p>
            <ul className="tags" aria-label="Technology stack">
              {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <div className="actions">
              {project.liveUrl && (
                <a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                  {project.liveLabel} <ArrowUpRight size={18} />
                </a>
              )}
              {project.githubUrl && (
                <a className={`button ${project.liveUrl ? "secondary" : "primary"}`}
                  href={project.githubUrl} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </article>
  );
}
