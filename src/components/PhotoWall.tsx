import Image from "next/image";
import Headline from "@/components/Headline";
import PhotoCaption from "@/components/PhotoCaption";
import { PERSONAL_INFO, PHOTOS } from "@/data/portfolioData";

const TALL = "lg:row-span-2 lg:row-start-1";
const FILL = "aspect-[3/4] lg:aspect-auto lg:flex-1";

const WALL = [
  {
    src: PHOTOS.denim,
    alt: "by an old stone wall",
    title: "Old walls, new ideas",
    text: "Exploring stone carvings between builds.",
    place: "col-span-2 lg:col-start-2 lg:row-start-1",
    shape: "aspect-video",
  },
  {
    src: PHOTOS.lobby,
    alt: "in a garden lobby",
    title: "Good energy",
    text: "Good work starts with a good mood.",
    place: `lg:col-start-1 ${TALL}`,
    shape: FILL,
  },
  {
    src: PHOTOS.focus,
    alt: "wearing earphones at work",
    title: "Deep focus",
    text: "Earphones in, distractions out.",
    place: `lg:col-start-4 ${TALL}`,
    shape: FILL,
  },
  {
    src: PHOTOS.cafe,
    alt: "in a cafe",
    title: "Cafe break",
    text: "Stepping away often solves the bug.",
    place: "",
    shape: "aspect-[3/4]",
  },
  {
    src: PHOTOS.nightWalk,
    alt: "on an evening walk",
    title: "Evening reset",
    text: "A long walk after a long day.",
    place: "",
    shape: "aspect-[3/4]",
  },
];

/** Personal photos with captions. Loaded early so no empty frames show while scrolling. */
export default function PhotoWall() {
  return (
    <section aria-label="Photos" className="px-4 pb-28 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Headline strong="Behind" soft="the code" className="mb-10" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {WALL.map((photo) => (
            <figure key={photo.src} className={`rise group flex flex-col gap-3 ${photo.place}`}>
              <div className={`plate relative overflow-hidden ${photo.shape}`}>
                <Image
                  src={photo.src}
                  alt={`${PERSONAL_INFO.name} ${photo.alt}`}
                  fill
                  quality={90}
                  loading="eager"
                  sizes="(max-width: 1024px) 50vw, 560px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <PhotoCaption title={photo.title} text={photo.text} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
