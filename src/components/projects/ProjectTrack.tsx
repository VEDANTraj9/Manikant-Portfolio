"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import type { Project } from "@/types/portfolio";

const PIXELS_PER_SECOND = 45;
const MIN_TO_LOOP = 4;
const CONTROL = "bevel grid h-11 w-11 place-items-center bg-ink text-bg transition-colors hover:bg-primary";

interface ProjectTrackProps {
  projects: Project[];
  paused: boolean;
  onOpen: (project: Project) => void;
}

/** A row that keeps moving by itself. It waits while the visitor hovers, touches or tabs into it. */
export default function ProjectTrack({ projects, paused, onOpen }: ProjectTrackProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const currentRef = useRef<HTMLSpanElement | null>(null);
  const holdUntil = useRef(0);
  const [stopped, setStopped] = useState(false);
  const loops = projects.length >= MIN_TO_LOOP;

  // Cards swing into place as they reach the middle and lean away at the sides.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const flat = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(track.children) as HTMLElement[];

    const arrange = () => {
      const middle = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let nearestGap = Infinity;
      cards.forEach((card, index) => {
        const gap = card.offsetLeft + card.offsetWidth / 2 - middle;
        if (Math.abs(gap) < nearestGap) {
          nearestGap = Math.abs(gap);
          nearest = index;
        }
        if (flat || !loops) return;
        const d = Math.max(-1, Math.min(1, gap / Math.max(track.clientWidth * 0.6, 420)));
        card.style.transform = `perspective(1200px) translateY(${Math.abs(d) * 44}px) rotateY(${d * -24}deg) rotate(${d * 7}deg)`;
        card.style.opacity = String(1 - Math.abs(d) * 0.35);
      });
      const position = (nearest % projects.length) + 1;
      if (currentRef.current) currentRef.current.textContent = String(position).padStart(2, "0");
      if (barRef.current) barRef.current.style.transform = `scaleX(${position / projects.length})`;
    };
    arrange();
    track.addEventListener("scroll", arrange, { passive: true });
    window.addEventListener("resize", arrange);
    return () => {
      track.removeEventListener("scroll", arrange);
      window.removeEventListener("resize", arrange);
    };
  }, [loops, projects.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !loops || paused || stopped) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = performance.now();
    let position = track.scrollLeft;

    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const elapsed = Math.min(now - last, 50);
      last = now;
      const busy = track.matches(":hover") || track.querySelector(":focus-visible") !== null || now < holdUntil.current;
      // The visitor scrolled it by hand: carry on from there.
      if (busy || Math.abs(track.scrollLeft - position) > 2) position = track.scrollLeft;
      if (!busy) position += (PIXELS_PER_SECOND * elapsed) / 1000;
      // The second copy starts exactly here, so the jump back cannot be seen.
      const copy = track.querySelector<HTMLElement>("[data-copy]");
      const loopAt = copy ? copy.offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft : 0;
      if (loopAt && position >= loopAt) position -= loopAt;
      if (!busy || Math.abs(track.scrollLeft - position) > 2) track.scrollLeft = position;
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [loops, paused, stopped]);

  const hold = () => {
    holdUntil.current = performance.now() + 2500;
  };
  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    hold();
    const card = track.firstElementChild as HTMLElement;
    const copy = track.querySelector<HTMLElement>("[data-copy]");
    // Going back from the start: hop to the identical copy first.
    if (direction < 0 && copy && track.scrollLeft < card.offsetWidth) track.scrollLeft += copy.offsetLeft - card.offsetLeft;
    track.scrollBy({ left: direction * (card.offsetWidth + 32), behavior: "smooth" });
  };

  const cards = loops ? [...projects, ...projects] : projects;

  return (
    <div>
      <div
        ref={trackRef}
        onTouchStart={hold}
        onTouchMove={hold}
        onWheel={hold}
        className="relative flex justify-center-safe gap-8 overflow-x-auto overflow-y-hidden px-4 pb-16 pt-4 [scrollbar-width:none] sm:px-6"
      >
        {cards.map((project, index) => {
          const isCopy = index >= projects.length;
          return (
            <div
              key={`${project.id}-${isCopy ? "copy" : "main"}`}
              data-copy={index === projects.length ? "" : undefined}
              aria-hidden={isCopy || undefined}
              className="w-[min(26rem,82vw)] shrink-0"
            >
              <ProjectCard project={project} number={(index % projects.length) + 1} isCopy={isCopy} onOpen={() => onOpen(project)} />
            </div>
          );
        })}
      </div>
      {loops && (
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 sm:px-6 lg:px-8">
          <button type="button" aria-label="Previous project" className={CONTROL} onClick={() => move(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next project" className={CONTROL} onClick={() => move(1)}>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={stopped ? "Start moving" : "Stop moving"}
            className={`${CONTROL} motion-reduce:hidden`}
            onClick={() => setStopped((value) => !value)}
          >
            {stopped ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
          </button>
          <div aria-hidden="true" className="ml-4 flex flex-1 items-center gap-4 font-semibold">
            <span ref={currentRef}>01</span>
            <span className="h-0.5 flex-1 bg-line">
              <span ref={barRef} className="block h-full origin-left bg-primary transition-transform duration-300" />
            </span>
            <span>{String(projects.length).padStart(2, "0")}</span>
          </div>
        </div>
      )}
    </div>
  );
}
