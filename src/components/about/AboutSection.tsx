import ProfileCard from "@/components/about/ProfileCard";
import SkillsList from "@/components/about/SkillsList";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";

export default function AboutSection() {
  return (
    <section aria-label="About" className="blueprint px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl space-y-28">
        <ProfileCard />
        <ExperienceTimeline />
        <SkillsList />
      </div>
    </section>
  );
}
