import Image from "next/image";
import Headline from "@/components/Headline";
import PhotoCaption from "@/components/PhotoCaption";
import { Download, Eye, Mail, MapPin, Phone } from "lucide-react";
import { PERSONAL_INFO, PHOTOS } from "@/data/portfolioData";

const ROW = "flex min-h-11 items-center gap-3 text-base text-ink";

export default function ProfileCard() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-12">
      <figure className="rise space-y-4 md:col-span-5">
        <Image
          src={PHOTOS.suit}
          alt={`Portrait of ${PERSONAL_INFO.name}`}
          width={1500}
          height={2000}
          quality={90}
          sizes="(max-width: 768px) 100vw, 40vw"
          className="plate aspect-[4/5] w-full object-cover object-top"
        />
        <PhotoCaption title={PERSONAL_INFO.name} text={`${PERSONAL_INFO.title} at ${PERSONAL_INFO.company}`} />
      </figure>
      <div className="md:col-span-7">
        <Headline strong="From intern" soft="to full-time engineer" className="lg:text-7xl" />
        <p className="rise mt-5 text-lg leading-relaxed text-ink/85">{PERSONAL_INFO.about}</p>
        <ul className="rise mt-6">
          <li className={ROW}>
            <MapPin className="h-5 w-5 shrink-0 text-primary" /> {PERSONAL_INFO.location}
          </li>
          <li>
            <a href={`tel:${PERSONAL_INFO.phone}`} className={`${ROW} underline-offset-4 hover:underline`}>
              <Phone className="h-5 w-5 shrink-0 text-primary" /> {PERSONAL_INFO.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${PERSONAL_INFO.email}`} className={`${ROW} break-all underline-offset-4 hover:underline`}>
              <Mail className="h-5 w-5 shrink-0 text-primary" /> {PERSONAL_INFO.email}
            </a>
          </li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={PERSONAL_INFO.resumePdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet bevel">
            <Eye className="h-4 w-4" /> View resume
          </a>
          <a href={PERSONAL_INFO.resumeDownloadUrl} download className="btn btn-quiet bevel">
            <Download className="h-4 w-4" /> Download PDF
          </a>
        </div>
      </div>
    </div>
  );
}
