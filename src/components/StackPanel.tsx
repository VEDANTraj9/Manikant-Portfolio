"use client";

import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StackPanelProps {
  /** Link target. It sits outside the pinned box, whose own position changes while scrolling. */
  id?: string;
  /** The first panel has nothing to slide over, the last one nothing to wait for. */
  place?: "first" | "last";
  children: ReactNode;
}

/** A section that stays put once read to its end, so the next one slides up over it. */
export default function StackPanel({ id, place, children }: StackPanelProps) {
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const pinned = place !== "last";

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !pinned) return;
    const measure = () => {
      panel.style.top = `${Math.min(0, window.innerHeight - panel.offsetHeight)}px`;
      panel.style.position = "sticky";
    };
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  // Tabbing back into a pinned section: the browser misjudges where it is, so scroll to its real place.
  const onFocus = ({ target }: FocusEvent<HTMLDivElement>) => {
    const panel = panelRef.current;
    const anchor = anchorRef.current;
    if (!panel || !anchor || !target.matches(":focus-visible") || target.closest("dialog")) return;
    const panelTop = panel.getBoundingClientRect().top;
    const start = anchor.getBoundingClientRect().top;
    if (Math.abs(panelTop - start) < 2) return;
    const top = window.scrollY + start + target.getBoundingClientRect().top - panelTop - window.innerHeight / 2;
    requestAnimationFrame(() => window.scrollTo({ top, behavior: "instant" }));
  };

  return (
    <>
      <div ref={anchorRef} id={id} />
      <div ref={panelRef} onFocus={onFocus} className={cn("stack-panel relative bg-bg", place !== "first" && "stack-edge")}>
        {children}
      </div>
    </>
  );
}
