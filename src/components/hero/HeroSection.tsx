"use client";

import { useRef } from "react";
import Image from "next/image";
import HeroCopy from "@/components/hero/HeroCopy";
import RuneShield from "@/components/hero/RuneShield";
import { useHeroScene } from "@/components/hero/useHeroScene";
import { PERSONAL_INFO, PHOTOS, STATS } from "@/data/portfolioData";
import { BOLT_PATH } from "@/lib/runes";

const FACTS = STATS.map((stat) => `${stat.value} ${stat.label}`);
const BOLT = "absolute h-[46%] rotate-[24deg] fill-primary";

/** Full-screen photo with the title. On scroll it closes into the rune shield with the facts running behind. */
export default function HeroSection() {
  const trackRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const shadeRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const behindRef = useRef<HTMLDivElement | null>(null);
  useHeroScene({ trackRef, behindRef, photoRef, shadeRef, lensRef, copyRef });

  return (
    <section ref={trackRef} aria-label="Introduction" className="storm h-[230svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-clip">
        {/* Appears as the photo closes in */}
        <div ref={behindRef} aria-hidden="true" className="absolute inset-0 opacity-0">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-2 uppercase leading-none">
            {[false, true].map((reverse) => (
              <div
                key={String(reverse)}
                className={`flex w-max text-6xl sm:text-8xl ${reverse ? "marquee-reverse font-display font-black" : "marquee font-serif text-primary"}`}
              >
                {[...FACTS, ...FACTS, ...FACTS, ...FACTS].map((fact, i) => (
                  <span key={i} className="pr-16">
                    {fact}
                  </span>
                ))}
              </div>
            ))}
          </div>
          {/* 2.69 = shield size (600) over its field radius (223) */}
          <div className="absolute left-1/2 top-1/2 aspect-square w-[calc(min(30vw,210px)*2.69)] -translate-x-1/2 -translate-y-1/2">
            <svg viewBox="0 0 110 200" className={`${BOLT} -right-[5%] -top-[7%]`}>
              <path d={BOLT_PATH} />
            </svg>
            <svg viewBox="0 0 110 200" className={`${BOLT} -bottom-[7%] -left-[5%]`}>
              <path d={BOLT_PATH} />
            </svg>
            <RuneShield className="absolute inset-0 h-full w-full" />
          </div>
        </div>

        <div ref={photoRef} className="absolute inset-x-0 top-14 h-[62svh] will-change-transform [container-type:size] lg:top-0 lg:h-full">
          <div className="hero-frame">
            <Image src={PHOTOS.heroPerson} alt={PERSONAL_INFO.name} fill priority quality={90} sizes="(max-width: 768px) 300vw, 130vw" />
          </div>
          <div ref={lensRef} aria-hidden="true" className="absolute inset-0 [clip-path:circle(0px)]">
            <div className="hero-frame">
              <Image src={PHOTOS.heroLines} alt="" fill sizes="130vw" />
            </div>
          </div>
        </div>
        <div
          ref={shadeRef}
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,var(--background)_34%,transparent_62%)] lg:bg-[linear-gradient(to_top,var(--background),transparent_32%)]"
        />

        <div ref={copyRef} className="absolute inset-0">
          <HeroCopy />
        </div>
      </div>
    </section>
  );
}
