import RuneRing from "@/components/hero/RuneRing";

const STUDS = Array.from({ length: 12 }, (_, i) => i * 30 + 15);

/** Forged round shield: silver steel rim with dark runes. */
export default function RuneShield({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="shield-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#d3d9e1" />
          <stop offset="0.65" stopColor="#aeb6c2" />
          <stop offset="1" stopColor="#eef1f5" />
        </linearGradient>
        <linearGradient id="shield-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9aa3b0" />
          <stop offset="0.5" stopColor="#4a525e" />
          <stop offset="1" stopColor="#8a93a1" />
        </linearGradient>
      </defs>

      <circle cx="300" cy="300" r="296" fill="url(#shield-rim)" />
      <circle cx="300" cy="300" r="288" fill="url(#shield-steel)" />
      <circle cx="300" cy="300" r="276" fill="none" stroke="url(#shield-rim)" strokeWidth="1.5" opacity="0.6" />

      <RuneRing className="rune-ring text-[#1b2028]" />

      <circle cx="300" cy="300" r="230" fill="url(#shield-rim)" />
      <circle cx="300" cy="300" r="223" fill="#e6e9ee" />
      {STUDS.map((angle) => (
        <path key={angle} d="M300 84L304 90L300 96L296 90Z" fill="#1b2028" opacity="0.55" transform={`rotate(${angle} 300 300)`} />
      ))}
    </svg>
  );
}
