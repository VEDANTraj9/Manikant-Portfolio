"use client";

import { useState } from "react";
import Image from "next/image";
import { Briefcase, GraduationCap } from "lucide-react";
import FilterTabs from "@/components/FilterTabs";
import Headline from "@/components/Headline";
import PhotoCaption from "@/components/PhotoCaption";
import { EXPERIENCES, PERSONAL_INFO, PHOTOS } from "@/data/portfolioData";

const FILTERS = ["All", "Work", "Education"] as const;

export default function ExperienceTimeline() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const items = EXPERIENCES.filter((item) => filter === "All" || item.type === filter);

  return (
    <div>
      <div className="grid items-end gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <Headline strong="Experience" soft="and education" className="mb-10" />
          <FilterTabs label="Filter experience" options={FILTERS} value={filter} onChange={setFilter} />
        </div>
        <figure className="rise order-first space-y-4 md:order-none md:col-span-4">
          <Image
            src={PHOTOS.office}
            alt={`${PERSONAL_INFO.name} at the office`}
            width={941}
            height={1672}
            quality={90}
            sizes="(max-width: 768px) 100vw, 360px"
            className="plate aspect-[4/3] w-full object-cover object-[50%_48%] md:aspect-[4/5]"
          />
          <PhotoCaption title="At the office" text="Where the real-time systems get built." />
        </figure>
      </div>
      <ol className="mt-10">
        {items.map((item) => {
          const Icon = item.type === "Work" ? Briefcase : GraduationCap;
          return (
            <li key={item.id} className="rise grid gap-x-8 gap-y-5 border-t border-line py-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-serif text-3xl leading-tight">{item.role}</h3>
                <p className="mt-1 text-base text-ink/85">{item.company}</p>
                <p className="mt-3 text-sm text-muted">{item.period}</p>
                <p className="text-sm text-muted">{item.location}</p>
                {item.note && <p className="mt-2 text-sm text-muted">{item.note}</p>}
                {item.current && <p className="mt-3 text-sm font-semibold text-ink">Current role</p>}
              </div>
              <div className="lg:col-span-8">
                <ul className="space-y-3">
                  {item.achievements.map((text) => (
                    <li key={text} className="relative pl-5 text-base leading-relaxed text-ink/85">
                      <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rotate-45 bg-primary" />
                      {text}
                    </li>
                  ))}
                </ul>
                {item.technologies.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {item.technologies.map((tech) => (
                      <li key={tech} className="chip bevel">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
