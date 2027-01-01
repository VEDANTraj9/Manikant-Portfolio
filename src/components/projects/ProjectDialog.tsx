"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import ProjectCover from "@/components/projects/ProjectCover";
import { PERSONAL_INFO } from "@/data/portfolioData";
import type { Project } from "@/types/portfolio";

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
  onMove: (direction: 1 | -1) => void;
  canMove: boolean;
}

export default function ProjectDialog({ project, onClose, onMove, canMove }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const hasOwnRepo = project.githubUrl !== PERSONAL_INFO.githubUrl;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog?.close();
    };
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo(0, 0);
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="project-title"
      className="project-dialog plate text-ink m-auto w-[min(46rem,calc(100vw-2rem))] overflow-hidden p-0"
    >
      <div ref={bodyRef} className="flex max-h-[88dvh] flex-col overflow-y-auto">
        <ProjectCover project={project} className="h-52" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="bevel absolute right-4 top-4 grid h-11 w-11 place-items-center bg-ink text-bg transition-colors hover:bg-primary"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6 sm:p-8">
          <p className="text-sm text-muted">{project.category}</p>
          <h3 id="project-title" className="mt-1 text-2xl font-semibold leading-snug">
            {project.title}
          </h3>
          {project.metrics && <p className="mt-2 text-lg font-semibold text-ink">{project.metrics}</p>}
          <p className="mt-4 text-base leading-relaxed text-ink/85">{project.description}</p>

          <h4 className="mt-6 text-lg font-semibold">What I did</h4>
          <ul className="mt-3 space-y-3">
            {project.details.map((text) => (
              <li key={text} className="relative pl-5 text-base leading-relaxed text-ink/85">
                <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rotate-45 bg-primary" />
                {text}
              </li>
            ))}
          </ul>

          <h4 className="mt-6 text-lg font-semibold">Built with</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li key={tech} className="chip bevel">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary bevel">
                <ExternalLink className="h-4 w-4" /> Live demo
              </a>
            )}
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet bevel">
              <GithubIcon className="h-4 w-4" /> {hasOwnRepo ? "Source code" : "GitHub profile"}
            </a>
            {canMove && (
              <div className="flex gap-2 sm:ml-auto">
                <button type="button" onClick={() => onMove(-1)} aria-label="Previous project" className="btn btn-quiet bevel px-3">
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => onMove(1)} aria-label="Next project" className="btn btn-quiet bevel px-3">
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
