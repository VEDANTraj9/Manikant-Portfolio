"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { cn } from "@/lib/utils";

const GREETING = encodeURIComponent("Hi Manikant, I saw your portfolio and would like to connect.");

/** Stays in the corner between the hero and the contact section, which has its own button. */
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      setVisible(window.scrollY > 500 && contact > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${GREETING}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={cn(
        "bevel fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center bg-(--fire) text-ink transition-[opacity,translate,visibility] duration-300 hover:-translate-y-1",
        !visible && "invisible translate-y-4 opacity-0"
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
