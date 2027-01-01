import Image from "next/image";
import Headline from "@/components/Headline";
import RoundCta from "@/components/contact/RoundCta";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";
import { PERSONAL_INFO, PHOTOS } from "@/data/portfolioData";

export default function ContactSection() {
  return (
    <section aria-label="Contact" className="sand blueprint px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <Headline strong="Let's build" soft="something that lasts." className="max-w-3xl" />
            <p className="mt-6 max-w-xl text-lg text-muted">
              Open to full stack roles, freelance projects and technical consultations, in India (IST) or remote.
            </p>
          </div>
          <div className="rise relative w-full max-w-sm shrink-0 pb-16 pl-10 lg:w-96">
            <Image
              src={PHOTOS.desk}
              alt={`${PERSONAL_INFO.name} at the work desk`}
              width={1254}
              height={1254}
              quality={90}
              sizes="384px"
              className="plate aspect-square w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 rounded-full bg-bg">
              <RoundCta />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="rise lg:col-span-5">
            <ContactDetails />
          </div>
          <div className="rise lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
