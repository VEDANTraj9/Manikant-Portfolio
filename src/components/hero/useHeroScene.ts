import { useEffect, type RefObject } from "react";

/** The photo is 2400 x 1350. The face sits at this share of it; the crop matches .hero-frame in globals.css. */
const PHOTO = { width: 2400, height: 1350, faceX: 0.714, faceY: 0.42, cropX: 0.81, cropY: 0.3 };
const LENS_RADIUS = 135;

interface SceneRefs {
  trackRef: RefObject<HTMLElement | null>;
  behindRef: RefObject<HTMLDivElement | null>;
  photoRef: RefObject<HTMLDivElement | null>;
  shadeRef: RefObject<HTMLDivElement | null>;
  lensRef: RefObject<HTMLDivElement | null>;
  copyRef: RefObject<HTMLDivElement | null>;
}

/** Radius of the round portrait once the photo has closed in. The shield is sized from the same value in CSS. */
export const portraitRadius = (width: number) => Math.min(width * 0.3, 210);

/** Scrolling closes the full-screen photo into a round portrait; the mouse carries a lens over it. */
export function useHeroScene({ trackRef, behindRef, photoRef, shadeRef, lensRef, copyRef }: SceneRefs) {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stage = trackRef.current;
    if (!stage || still) return;

    let scrollFrame = 0;
    let lensFrame = 0;
    let closing = 0;
    const now = { x: 0, y: 0, r: 0 };
    const goal = { x: 0, y: 0, r: 0 };

    const draw = () => {
      scrollFrame = 0;
      if (!photoRef.current || !behindRef.current || !shadeRef.current || !copyRef.current) return;
      const width = photoRef.current.offsetWidth;
      const height = photoRef.current.offsetHeight;
      const screen = copyRef.current.offsetHeight;
      const box = stage.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / (box.height - screen) / 0.8));
      closing = progress * progress * (3 - 2 * progress);

      const cover = Math.max(width / PHOTO.width, height / PHOTO.height);
      const faceX = (width - PHOTO.width * cover) * PHOTO.cropX + PHOTO.faceX * PHOTO.width * cover;
      const faceY = (height - PHOTO.height * cover) * PHOTO.cropY + PHOTO.faceY * PHOTO.height * cover;
      const radius = portraitRadius(width);
      const endScale = radius / (PHOTO.height * cover * 0.4);
      const scale = 1 + (endScale - 1) * closing;
      const open = Math.hypot(Math.max(faceX, width - faceX), Math.max(faceY, height - faceY));
      const circle = open + (radius / endScale - open) * closing;

      photoRef.current.style.transformOrigin = `${faceX}px ${faceY}px`;
      photoRef.current.style.transform = `translate(${(width / 2 - faceX) * closing}px, ${(screen / 2 - photoRef.current.offsetTop - faceY) * closing}px) scale(${scale})`;
      photoRef.current.style.clipPath = closing ? `circle(${circle}px at ${faceX}px ${faceY}px)` : "none";
      behindRef.current.style.opacity = String(Math.min(1, progress * 2.5));
      shadeRef.current.style.opacity = String(1 - closing);
      if (closing > 0.02 && goal.r) {
        goal.r = 0;
        if (!lensFrame) lensFrame = requestAnimationFrame(moveLens);
      }
      const fade = Math.max(0, 1 - progress * 3);
      copyRef.current.style.opacity = String(fade);
      copyRef.current.style.transform = `translateY(${-progress * 160}px)`;
      copyRef.current.style.visibility = fade ? "visible" : "hidden";
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(draw);
    };

    const moveLens = () => {
      now.x += (goal.x - now.x) * 0.16;
      now.y += (goal.y - now.y) * 0.16;
      now.r += (goal.r - now.r) * 0.12;
      if (lensRef.current) lensRef.current.style.clipPath = `circle(${now.r.toFixed(1)}px at ${now.x.toFixed(1)}px ${now.y.toFixed(1)}px)`;
      const settled = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) + Math.abs(goal.r - now.r) < 0.5;
      lensFrame = settled ? 0 : requestAnimationFrame(moveLens);
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const inside = event.type === "pointermove" && closing < 0.02;
      if (inside) {
        const box = stage.getBoundingClientRect();
        goal.x = event.clientX - box.left;
        goal.y = event.clientY;
        if (now.r < 1) {
          now.x = goal.x;
          now.y = goal.y;
        }
      }
      goal.r = inside ? LENS_RADIUS : 0;
      if (!lensFrame) lensFrame = requestAnimationFrame(moveLens);
    };

    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    stage.addEventListener("pointermove", onPointer);
    stage.addEventListener("pointerleave", onPointer);
    return () => {
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(lensFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerleave", onPointer);
    };
  }, [trackRef, behindRef, photoRef, shadeRef, lensRef, copyRef]);
}
