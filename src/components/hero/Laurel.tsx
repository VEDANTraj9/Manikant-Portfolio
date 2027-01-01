const LEAVES = [0, 1, 2, 3, 4, 5];

function Branch({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 30 70" aria-hidden="true" className={`h-16 fill-ink ${flip ? "-scale-x-100" : ""}`}>
      <path d="M26 67C10 58 4 38 11 8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {LEAVES.map((i) => {
        const y = 58 - i * 10;
        const x = 15 - Math.sin((i / 5) * Math.PI) * 6.5;
        return (
          <g key={i}>
            <ellipse cx={x - 5} cy={y - 2} rx="6" ry="2.7" transform={`rotate(${38 + i * 7} ${x - 5} ${y - 2})`} />
            <ellipse cx={x + 6} cy={y - 5} rx="5.4" ry="2.5" transform={`rotate(${-62 + i * 3} ${x + 6} ${y - 5})`} />
          </g>
        );
      })}
    </svg>
  );
}

/** A result held between two laurel branches. */
export default function Laurel({ title, text, source }: { title: string; text: string; source: string }) {
  return (
    <div className="flex items-center gap-2 text-center">
      <Branch />
      <p className="leading-tight">
        <span className="block font-serif text-2xl italic">{title}</span>
        <span className="block font-serif text-lg italic">{text}</span>
        <span className="mt-1 block text-xs font-semibold text-muted">{source}</span>
      </p>
      <Branch flip />
    </div>
  );
}
