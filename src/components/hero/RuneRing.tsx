import { INSCRIPTION, RUNES } from "@/lib/runes";

const STEP = 360 / INSCRIPTION.length;

/** The name in runes set around a circle, for a 600 x 600 viewBox. Takes the text colour. */
export default function RuneRing({ className }: { className?: string }) {
  return (
    <g className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {INSCRIPTION.map((letter, i) => (
        <path key={i} d={RUNES[letter]} transform={`rotate(${i * STEP} 300 300) translate(293.5 42) scale(1.3)`} />
      ))}
    </g>
  );
}
