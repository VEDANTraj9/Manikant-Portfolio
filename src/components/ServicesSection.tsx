import { Bot, LayoutDashboard, RadioTower, ShieldCheck, type LucideIcon } from "lucide-react";
import Headline from "@/components/Headline";
import { SERVICES } from "@/data/portfolioData";

const ICONS: Record<string, LucideIcon> = { web: LayoutDashboard, realtime: RadioTower, ai: Bot, secure: ShieldCheck };

/** What a recruiter or client can hire for, in four cards. */
export default function ServicesSection() {
  return (
    <section aria-label="What I do" className="sand blueprint px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Headline strong="What" soft="I can build for you" className="mb-12" />
        <ul className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id];
            return (
              <li key={service.id} className="rise">
                <div className="plate group flex h-full flex-col p-7 transition-shadow duration-300 hover:shadow-2xl sm:p-9">
                  <span className="bevel grid h-14 w-14 place-items-center bg-ink text-bg transition-colors duration-300 group-hover:bg-(--fire) group-hover:text-ink">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-display text-4xl font-black uppercase leading-none">{service.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-ink/85">{service.text}</p>
                  <p className="mt-auto pt-6 text-sm font-semibold text-muted">{service.tools.join(" · ")}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
