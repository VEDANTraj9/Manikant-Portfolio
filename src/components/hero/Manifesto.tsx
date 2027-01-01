"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const WORDS = [
  ..."I build scalable platforms".split(" ").map((text) => ({ text, soft: false })),
  ..."and own them from database to deployment.".split(" ").map((text) => ({ text, soft: true })),
];

function Word({ text, soft, index, progress }: { text: string; soft: boolean; index: number; progress: MotionValue<number> }) {
  const reduceMotion = useReducedMotion();
  const start = index / WORDS.length;
  const opacity = useTransform(progress, [start, start + 1 / WORDS.length], [0.2, 1]);
  return (
    <motion.span
      style={{ opacity: reduceMotion ? 1 : opacity }}
      className={soft ? "font-serif tracking-[-0.04em] text-primary" : "font-display font-black"}
    >
      {text}{" "}
    </motion.span>
  );
}

/** One sentence whose words light up as the visitor scrolls. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.9"] });

  return (
    <p ref={ref} className="mx-auto mt-28 max-w-6xl px-4 text-center text-5xl uppercase leading-[1.02] sm:px-6 sm:text-7xl lg:text-8xl">
      {WORDS.map((word, index) => (
        <Word key={index} {...word} index={index} progress={scrollYProgress} />
      ))}
    </p>
  );
}
