"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { cn } from "@/lib/utils";

// In page order: the active link is the last one scrolled past
const NAV_ITEMS = [
  { name: "Home", id: "hero" },
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Testimonials", id: "testimonials" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];
// On wide screens Contact is the button on the right
const CENTRE_ITEMS = NAV_ITEMS.filter(({ id }) => id !== "contact");

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const line = window.innerHeight * 0.35;
      const current = NAV_ITEMS.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= line;
      }).pop();
      setActive(current?.id ?? "hero");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  return (
    // Clear over the top of the hero, solid once content passes under it
    <header
      className={cn(
        "storm fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        !scrolled && !menuOpen && "bg-transparent"
      )}
    >
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary" />
      <nav aria-label="Main" className="flex h-18 items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a href="#hero" aria-label="Manikant Kumar, back to top" className="justify-self-start" onClick={() => setMenuOpen(false)}>
          <BrandLogo />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {CENTRE_ITEMS.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "flex h-11 items-center border-b-2 px-3 text-[0.8125rem] font-extrabold uppercase tracking-[0.07em] transition-colors",
                active === id ? "border-primary text-ink" : "border-transparent text-ink/75 hover:text-ink"
              )}
            >
              {name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href="#contact"
            aria-current={active === "contact" ? "true" : undefined}
            className="btn btn-primary bevel"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="bevel grid h-11 w-11 place-items-center bg-ink text-bg lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-bg px-4 py-6 sm:px-6 lg:hidden">
          {NAV_ITEMS.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "block border-b border-line py-4 font-display text-4xl font-extrabold uppercase",
                active === id ? "text-ink" : "text-muted"
              )}
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
