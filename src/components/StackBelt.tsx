const ROWS = [
  ["React.js", "Node.js", "Java", "PostgreSQL", "Docker", "TypeScript", "Redis", "Razorpay"],
  ["Next.js", "Socket.IO", "Spring Boot", "FastAPI", "AWS", "Claude AI", "MySQL", "Prisma"],
];

/** Tilted belt of tools between two sections. Decorative: the same list is under Skills. */
export default function StackBelt() {
  return (
    <div aria-hidden="true" className="overflow-hidden py-20 uppercase leading-none">
      <div className="relative z-10 -rotate-3 space-y-4">
        {ROWS.map((row, r) => (
          <div key={r} className={`${r ? "marquee-reverse" : "marquee"} flex w-max items-center`}>
            {[...row, ...row, ...row, ...row].map((tech, i) => (
              <span key={i} className="flex items-center">
                <span
                  className={
                    i % 2 === r
                      ? "font-display text-5xl font-black sm:text-7xl"
                      : "font-serif text-5xl tracking-[-0.04em] text-primary sm:text-7xl"
                  }
                >
                  {tech}
                </span>
                <span className="mx-8 h-3 w-3 rotate-45 bg-primary" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
