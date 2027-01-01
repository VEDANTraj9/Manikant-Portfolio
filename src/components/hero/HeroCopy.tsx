import type { CSSProperties } from "react";
import { ArrowRight, Download } from "lucide-react";
import Laurel from "@/components/hero/Laurel";
import { BRAND_ICONS } from "@/data/brandIcons";
import { PERSONAL_INFO } from "@/data/portfolioData";

const CORE_STACK = [
  { name: "React", icon: "React.js" },
  { name: "Next.js", icon: "Next.js (SSR/SSG)" },
  { name: "Node.js", icon: "Node.js" },
  { name: "Java", icon: "Java" },
  { name: "PostgreSQL", icon: "PostgreSQL" },
];

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/** Thin crossed lines with plus marks, and a few drawing arcs. */
function DraftLines() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-ink" fill="none" stroke="currentColor">
      <defs>
        <pattern id="draft" width="300" height="370" patternUnits="userSpaceOnUse" x="144" y="-246">
          <path d="M150 0v370M0 185h300" strokeOpacity="0.1" />
          <path d="M150 174v22M139 185h22" strokeOpacity="0.45" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#draft)" stroke="none" />
      <circle cx="58%" cy="50%" r="360" strokeOpacity="0.12" />
      <circle cx="26%" cy="54%" r="190" strokeOpacity="0.08" />
    </svg>
  );
}

export default function HeroCopy() {
  return (
    <div className="relative flex h-full flex-col justify-end px-4 pb-8 pt-24 sm:px-6 lg:justify-center lg:px-10 lg:pb-10">
      <DraftLines />
      <div className="relative">
        <h1 className="uppercase">
          <span className="hero-rise mb-3 block text-xl font-bold normal-case sm:text-2xl">{PERSONAL_INFO.name}</span>
          <span style={delay(0.08)} className="hero-rise block font-display text-[clamp(3.2rem,16vw,5.5rem)] font-black leading-[0.94] lg:text-[clamp(4.5rem,6.6vw,8rem)]">
            Full Stack
            <br />
            Engineer
          </span>
          <span style={delay(0.16)} className="hero-rise block font-serif whitespace-nowrap text-[clamp(1.5rem,8.6vw,4.4rem)] leading-[1.05] tracking-[-0.035em] [word-spacing:0.12em] text-primary lg:text-[clamp(3.4rem,5vw,6rem)]">
            for real-time web
          </span>
        </h1>
        <p style={delay(0.24)} className="hero-rise mt-5 flex items-center gap-4 text-sm font-bold">
          <span aria-hidden="true" className="h-0.5 w-9 shrink-0 bg-primary" /> Building at {PERSONAL_INFO.company}, Noida
        </p>
        {/* Left out on short phones, where it would push the title over the face */}
        <ul style={delay(0.3)} className="hero-rise mt-6 flex flex-wrap gap-x-6 gap-y-3 max-lg:[@media(max-height:720px)]:hidden lg:gap-x-9" aria-label="Core stack">
          {CORE_STACK.map(({ name, icon }) => (
            <li key={name} className="flex items-center gap-2 text-base font-bold lg:text-lg">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-5 w-5 lg:h-6 lg:w-6">
                <path d={BRAND_ICONS[icon]} />
              </svg>
              {name}
            </li>
          ))}
        </ul>
        <div style={delay(0.36)} className="hero-rise mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary bevel">
            View projects <ArrowRight className="h-4 w-4" />
          </a>
          <a href={PERSONAL_INFO.resumeDownloadUrl} download className="btn btn-quiet bevel">
            <Download className="h-4 w-4" />
            <span>
              <span className="max-sm:hidden">Download </span>Resume
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-9 right-10 hidden items-center gap-8 lg:flex">
        <Laurel title="8.10 CGPA" text="B.Tech CSE" source="KK University" />
        <p className="bevel border border-ink/40 px-5 py-3 text-sm font-bold leading-tight">
          Java Full Stack
          <br />
          Certified
          <span className="mt-1 block text-xs font-semibold text-muted">Ducat School of AI</span>
        </p>
      </div>
    </div>
  );
}
