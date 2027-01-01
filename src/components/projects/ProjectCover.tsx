import Image from "next/image";
import { BOLT_PATH } from "@/lib/runes";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

export function shortTitle(project: Project) {
  return project.title.split(/ [–-] /)[0];
}

/** Photo cover. Projects without an image get a bolt. Decorative: the name is always written next to it. */
export default function ProjectCover({ project, className }: { project: Project; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative block shrink-0 overflow-hidden bg-(--fire)", className)}>
      {project.image ? (
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 768px) 90vw, 740px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <svg viewBox="0 0 110 200" className="absolute left-1/2 top-[14%] h-[72%] -translate-x-1/2 rotate-12 fill-[#16141b] transition-transform duration-500 group-hover:scale-110">
          <path d={BOLT_PATH} />
        </svg>
      )}
    </span>
  );
}
