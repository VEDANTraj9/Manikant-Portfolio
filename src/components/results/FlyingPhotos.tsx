import type { RefObject } from "react";
import Image from "next/image";
import { PHOTOS } from "@/data/portfolioData";

/** Where each photo ends up (share of the screen from its middle) and when it sets off (0 to 1). */
const FLIGHTS = [
  { src: PHOTOS.office, x: -0.38, y: -0.2, tilt: -3, start: -0.1 },
  { src: PHOTOS.blueSuit, x: 0.38, y: 0.18, tilt: 4, start: -0.02 },
  { src: PHOTOS.desk, x: -0.37, y: 0.24, tilt: 3, start: 0.1 },
  { src: PHOTOS.lobby, x: 0.37, y: -0.22, tilt: -4, start: 0.2 },
  { src: PHOTOS.stoneWall, x: -0.38, y: -0.18, tilt: 4, start: 0.32, wide: true },
  { src: PHOTOS.hoodie, x: 0.38, y: 0.22, tilt: -3, start: 0.42 },
  { src: PHOTOS.nightWalk, x: -0.37, y: 0.22, tilt: -4, start: 0.52 },
  { src: PHOTOS.denim, x: 0.38, y: -0.2, tilt: 3, start: 0.62, wide: true },
  { src: PHOTOS.suit, x: -0.38, y: -0.2, tilt: -3, start: 0.72 },
  { src: PHOTOS.focus, x: 0.38, y: 0.2, tilt: 4, start: 0.8 },
];

const FLIGHT_LENGTH = 0.36;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Moves every photo to its place for a scroll position between 0 and 1. */
export function placePhotos(layer: HTMLElement, progress: number) {
  const phone = window.innerWidth < 768;
  Array.from(layer.children).forEach((child, index) => {
    const photo = child as HTMLElement;
    const { x, y, tilt, start } = FLIGHTS[index];
    const t = (progress - start) / FLIGHT_LENGTH;
    if (t <= 0 || t >= 1) {
      photo.style.visibility = "hidden";
      return;
    }
    const ease = t ** 1.6;
    const reach = 0.62 + ease * 0.6;
    // On a phone the text fills the width, so photos pass above and below it.
    const left = x * (phone ? 0.6 : 1) * reach * window.innerWidth;
    const top = (phone ? Math.sign(y) * 0.36 : y) * reach * window.innerHeight;
    photo.style.visibility = "visible";
    photo.style.opacity = String(clamp(t / 0.2) * clamp((1 - t) / 0.18));
    photo.style.transform = `translate(-50%, -50%) translate(${left}px, ${top}px) rotate(${tilt}deg) scale(${0.28 + ease * 0.95})`;
  });
}

/** Decorative: the same photos are described elsewhere on the page. */
export default function FlyingPhotos({ layerRef }: { layerRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={layerRef} aria-hidden="true" className="absolute inset-0">
      {FLIGHTS.map(({ src, wide }) => (
        <div
          key={src}
          className={`invisible absolute left-1/2 top-1/2 overflow-hidden rounded-lg shadow-2xl will-change-transform ${
            wide ? "aspect-[4/3] w-[46vw] md:w-[27vw]" : "aspect-[3/4] w-[36vw] md:w-[21vw]"
          }`}
        >
          <Image src={src} alt="" fill quality={90} loading="eager" fetchPriority="low" sizes="(max-width: 768px) 50vw, 34vw" className="object-cover object-top" />
        </div>
      ))}
    </div>
  );
}
