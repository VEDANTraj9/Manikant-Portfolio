"use client";

import { useState } from "react";
import FilterTabs from "@/components/FilterTabs";
import Headline from "@/components/Headline";
import ProjectDialog from "@/components/projects/ProjectDialog";
import ProjectTrack from "@/components/projects/ProjectTrack";
import { PROJECTS } from "@/data/portfolioData";
import type { Project } from "@/types/portfolio";

const FILTERS = ["All", "Full Stack", "Frontend & UI", "AI & Cloud"] as const;

export default function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const projects = PROJECTS.filter((project) => filter === "All" || project.category === filter);

  const move = (direction: 1 | -1) => {
    if (!open) return;
    const index = projects.findIndex((project) => project.id === open.id);
    setOpen(projects[(index + direction + projects.length) % projects.length]);
  };

  return (
    <section aria-label="Projects" className="sand blueprint overflow-x-clip py-24">
      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Headline strong="Projects" soft="people really use" className="mb-10" />
          <FilterTabs label="Filter projects" options={FILTERS} value={filter} onChange={setFilter} />
        </div>
        <div className="rise mt-6">
          <ProjectTrack key={filter} projects={projects} paused={open !== null} onOpen={setOpen} />
        </div>
      </div>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} onMove={move} canMove={projects.length > 1} />}
    </section>
  );
}
