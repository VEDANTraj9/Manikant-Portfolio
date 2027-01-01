import { cn } from "@/lib/utils";

interface HeadlineProps {
  strong: string;
  /** Second half, set in a thin serif in the accent colour. */
  soft: string;
  className?: string;
}

/** Section title: heavy condensed letters answered by a light serif. */
export default function Headline({ strong, soft, className }: HeadlineProps) {
  return (
    <h2 className={cn("rise text-[clamp(2.4rem,12.8vw,3rem)] uppercase leading-[0.95] sm:text-7xl lg:text-[5.5rem]", className)}>
      <span className="font-display font-black">{strong}</span>{" "}
      <span className="font-serif tracking-[-0.04em] text-primary">{soft}</span>
    </h2>
  );
}
