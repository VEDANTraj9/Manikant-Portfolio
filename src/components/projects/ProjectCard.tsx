import { ArrowUpRight } from "lucide-react";
import ProjectCover, { shortTitle } from "@/components/projects/ProjectCover";
import { INSCRIPTION, RUNES } from "@/lib/runes";
import type { Project } from "@/types/portfolio";

const VISIBLE_TOOLS = 3;

interface ProjectCardProps {
  project: Project;
  number: number;
  onOpen: () => void;
  /** Looped copies are skipped by the keyboard and screen readers. */
  isCopy?: boolean;
}

/** Forged plate: photo on top, a rune band across the middle, and a bar that lights up on hover. */
export default function ProjectCard({ project, number, onOpen, isCopy = false }: ProjectCardProps) {
  const hidden = project.techStack.length - VISIBLE_TOOLS;
  return (
    <button
      type="button"
      onClick={onOpen}
      tabIndex={isCopy ? -1 : undefined}
      aria-haspopup="dialog"
      className="plate group flex h-full w-full flex-col overflow-hidden text-left shadow-lg shadow-ink/10 transition-shadow duration-300 hover:shadow-2xl"
    >
      <span className="relative block">
        <ProjectCover project={project} className="aspect-[16/10]" />
        <span aria-hidden="true" className="bevel absolute left-4 top-4 grid h-11 min-w-11 place-items-center bg-ink px-2 text-bg font-display text-2xl font-black leading-none">
          {String(number).padStart(2, "0")}
        </span>
      </span>

      <svg viewBox="0 0 450 28" aria-hidden="true" className="block w-full bg-ink text-bg/70 transition-colors duration-300 group-hover:text-[#ff4f2b]">
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {INSCRIPTION.map((letter, i) => (
            <path key={i} d={RUNES[letter]} transform={`translate(${i * 15 + 3.5} 8.400) scale(0.7)`} />
          ))}
        </g>
      </svg>

      <span className="flex flex-1 flex-col p-6">
        <span className="text-sm text-muted">{project.category}</span>
        <span className="mt-1 block min-h-[2lh] font-display text-3xl font-black uppercase leading-none">{shortTitle(project)}</span>
        {project.metrics && <span className="mt-3 block text-base font-semibold">{project.metrics}</span>}
        <span className="mt-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, VISIBLE_TOOLS).map((tech) => (
            <span key={tech} className="chip bevel">
              {tech}
            </span>
          ))}
          {hidden > 0 && <span className="chip bevel">+{hidden}</span>}
        </span>
      </span>
      <span className="flex min-h-14 items-center justify-between border-t border-line px-6 font-semibold transition-colors duration-300 group-hover:bg-ink group-hover:text-surface">
        View project <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}
