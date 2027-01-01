import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

const GREETING = encodeURIComponent("Hi Manikant, I saw your portfolio and would like to connect.");

/** Round WhatsApp button with its label turning around it. */
export default function RoundCta() {
  const circleId = useId();
  return (
    <a
      href={`https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${GREETING}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message me on WhatsApp"
      className="group relative block h-44 w-44 shrink-0 rounded-full"
    >
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite]">
        <defs>
          <path id={circleId} d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
        </defs>
        <text className="fill-ink text-[17px] font-bold uppercase" textLength="496" lengthAdjust="spacing">
          <textPath href={`#${circleId}`}>Message me on WhatsApp · Let&apos;s talk · </textPath>
        </text>
      </svg>
      <span className="absolute inset-[27%] grid place-items-center rounded-full bg-primary text-bg transition-transform group-hover:scale-110">
        <ArrowUpRight className="h-8 w-8" />
      </span>
    </a>
  );
}
