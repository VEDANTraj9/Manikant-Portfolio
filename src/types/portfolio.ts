export interface Project {
  id: string;
  title: string;
  description: string;
  /** Points shown when the card is opened. */
  details: string[];
  techStack: string[];
  githubUrl: string;
  /** Leave out when there is no public demo; the button is hidden. */
  liveUrl?: string;
  /** Leave out to show a lettered cover instead. */
  image?: string;
  category: "Full Stack" | "Frontend & UI" | "AI & Cloud";
  metrics?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  note?: string;
  location: string;
  type: "Work" | "Education";
  current?: boolean;
  achievements: string[];
  technologies: string[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  username?: string;
}
