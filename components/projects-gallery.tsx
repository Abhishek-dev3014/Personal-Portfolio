"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { Project } from "@/data/site";
import { ProjectCard } from "./project-card";

export function ProjectsGallery({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", "iOS", "Android", "Web", "AI/ML"];
  const matches = projects.filter((project) => {
    if (category !== "All" && !project.category.startsWith(category)) return false;
    const text = [project.title, project.category, project.summary, ...project.stack].join(" ").toLowerCase();
    return text.includes(query.toLowerCase().trim());
  });

  return (
    <>
      <div className="tools">
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((label) => (
            <button key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>
              {label}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={18} />
          <input type="search" value={query} placeholder="Search projects or tech" aria-label="Search projects or technology"
            onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      <h2 className="sr-only">Project results</h2>
      <span className="sr-only" role="status">{matches.length} projects found</span>
      {matches.length ? (
        <div className="project-grid">
          {matches.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      ) : (
        <div className="empty">
          <p>No projects match your filters.</p>
          <button className="button secondary" onClick={() => { setCategory("All"); setQuery(""); }}>Reset filters</button>
        </div>
      )}
    </>
  );
}
