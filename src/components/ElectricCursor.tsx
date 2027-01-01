"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** A faint charged ring that trails the normal cursor on mouse devices. */
export default function ElectricCursor() {
  const [visible, setVisible] = useState(false);
  const [overControl, setOverControl] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const trailX = useSpring(x, { damping: 24, stiffness: 260, mass: 0.6 });
  const trailY = useSpring(y, { damping: 24, stiffness: 260, mass: 0.6 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduceMotion) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setOverControl(e.target instanceof Element && e.target.closest("button, a, input, textarea, select") !== null);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60]"
      style={{ x: trailX, y: trailY, translateX: "-50%", translateY: "-50%" }}
    >
      <div
        className="h-8 w-8 rounded-full border border-primary transition-[opacity,scale] duration-200"
        style={{ opacity: visible ? (overControl ? 0.7 : 0.3) : 0, scale: overControl ? 1.4 : 1 }}
      />
    </motion.div>
  );
}
