"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/site";
import { ProjectVisual } from "./project-visual";

type Props = {
  projects: Project[];
  start: number;
  onClose: () => void;
};

export function ProjectDialog({ projects, start, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null);
  const titleId = useId();
  const [{ index, direction }, select] = useState({ index: start, direction: 0 });
  const project = projects[index];
  const multiple = projects.length > 1;

  useLayoutEffect(() => {
    dialog.current?.showModal();
  }, []);

  useLayoutEffect(() => {
    if (scrollArea.current) scrollArea.current.scrollTop = 0;
  }, [index]);

  function move(step: number) {
    if (!multiple) return;
    select((current) => ({
      index: (current.index + step + projects.length) % projects.length,
      direction: step,
    }));
  }

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!multiple || !event.isPrimary || event.button !== 0) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const from = gesture.current;
    if (!from || from.id !== event.pointerId) return;
    const dx = event.clientX - from.x;
    if (Math.abs(dx) > Math.abs(event.clientY - from.y)) {
      const offset = Math.max(-80, Math.min(80, dx * 0.48));
      event.currentTarget.style.setProperty("--drag", `${offset}px`);
    }
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const from = gesture.current;
    if (!from || from.id !== event.pointerId) return;
    gesture.current = null;
    event.currentTarget.style.removeProperty("--drag");
    if (event.type !== "pointerup") return;
    const dx = event.clientX - from.x;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(event.clientY - from.y) * 1.35) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby={titleId}
      data-lenis-prevent="" onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <div className="viewer-toolbar">
        {multiple && (
          <>
            <button className="icon-button" aria-label="Previous project" onClick={() => move(-1)}>
              <ArrowLeft size={19} />
            </button>
            <span className="viewer-count">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <button className="icon-button" aria-label="Next project" onClick={() => move(1)}>
              <ArrowRight size={19} />
            </button>
          </>
        )}
        <button className="icon-button close" aria-label="Close project" onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
      </div>
      <div ref={scrollArea} className="viewer-body" tabIndex={0} role="region" aria-label="Project details">
        <div className="slide" data-direction={direction} key={project.visual}>
          <div className="swipe-zone" data-draggable={multiple}
            onPointerDown={begin} onPointerMove={drag} onPointerUp={finish}
            onPointerCancel={finish} onLostPointerCapture={finish}>
            <ProjectVisual project={project} />
          </div>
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
      </div>
      <span className="sr-only" role="status">{project.title}, {index + 1} of {projects.length}</span>
    </dialog>
  );
}
