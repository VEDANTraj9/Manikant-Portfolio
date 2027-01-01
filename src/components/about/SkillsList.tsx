import Headline from "@/components/Headline";
import SkillIcon from "@/components/about/SkillIcon";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function SkillsList() {
  return (
    <div>
      <Headline strong="Skills" soft="I use in production" />
      <div className="mt-12">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.title} className="rise grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8">
            <h3 className="font-display text-2xl font-black uppercase leading-none md:col-span-4 md:pt-3">{category.title}</h3>
            <ul className="flex flex-wrap gap-2.5 md:col-span-8">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="bevel flex min-h-12 items-center gap-3 bg-surface px-4 py-2 font-semibold shadow-sm transition-colors duration-200 hover:bg-ink hover:text-bg"
                >
                  <SkillIcon name={skill} className="h-5 w-5 shrink-0 text-primary" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
