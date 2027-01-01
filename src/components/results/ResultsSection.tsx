"use client";

import { useEffect, useRef, useState } from "react";
import FlyingPhotos, { placePhotos } from "@/components/results/FlyingPhotos";
import { RESULTS } from "@/data/portfolioData";
import { cn } from "@/lib/utils";

/**
 * Stays on screen while the visitor scrolls: photos fly out past the text, one
 * result blurs into the next, and the background turns from storm to paper.
 */
export default function ResultsSection() {
  const trackRef = useRef<HTMLElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track || !layerRef.current) return;
      const box = track.getBoundingClientRect();
      if (box.top > window.innerHeight) return;
      const progress = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      setStep(Math.min(RESULTS.length - 1, Math.floor(progress * RESULTS.length)));
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (!still) placePhotos(layerRef.current, progress);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section ref={trackRef} aria-label="Results" className="h-[420svh]">
      <div
        className={cn(
          "blueprint sticky top-0 h-svh overflow-clip bg-bg text-ink transition-colors duration-700",
          step < RESULTS.length / 2 && "storm"
        )}
      >
        <FlyingPhotos layerRef={layerRef} />

        <div aria-hidden="true" className="bevel absolute left-1/2 top-22 z-10 -translate-x-1/2 bg-bg px-4 py-2 text-center text-sm font-semibold">
          Results {String(step + 1).padStart(2, "0")} / {String(RESULTS.length).padStart(2, "0")}
          <span className="mx-auto mt-3 block h-0.5 w-24 bg-line">
            <span ref={barRef} className="block h-full origin-left scale-x-0 bg-primary" />
          </span>
        </div>

        <ul>
          {RESULTS.map((result, index) => (
            <li
              key={result.source}
              className={cn(
                "absolute left-1/2 top-1/2 w-[min(34rem,84vw)] -translate-x-1/2 -translate-y-1/2 text-center transition-[opacity,filter] duration-500 md:w-[min(34rem,36vw)]",
                index === step ? "opacity-100" : "pointer-events-none opacity-0 blur-md"
              )}
            >
              <p className="font-display text-2xl font-black uppercase text-primary">{result.source}</p>
              <p className="mt-4 font-serif text-[clamp(1.75rem,7vw,2.25rem)] leading-tight md:text-[clamp(1.75rem,2.7vw,2.75rem)]">{result.text}</p>
              <p className="mt-5 text-sm text-muted">{result.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
