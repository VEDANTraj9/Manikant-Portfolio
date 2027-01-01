import { ArrowUp, Download } from "lucide-react";
import RoundCta from "@/components/contact/RoundCta";
import RideCard from "@/components/footer/RideCard";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/data/portfolioData";

const PAGES = [
  { name: "Home", url: "#hero" },
  { name: "About", url: "#about" },
  { name: "Projects", url: "#projects" },
  { name: "Contact", url: "#contact" },
  { name: "Resume", url: PERSONAL_INFO.resumePdfUrl },
];

function LinkList({ title, links }: { title: string; links: { name: string; url: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="text-sm font-semibold text-muted">{title}</p>
      <ul className="mt-2">
        {links.map(({ name, url }) => (
          <li key={name}>
            <a
              href={url}
              {...(url.startsWith("#") || url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="flex min-h-11 items-center font-display text-2xl font-black uppercase transition-colors hover:text-primary"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="storm relative">
      {/* The dark panel swells up over the section above, edged in orange */}
      <div aria-hidden="true" className="sand h-[9vw] overflow-hidden">
        <div className="footer-swell mx-[-8%] h-[200%] rounded-[50%] border-t-[10px] border-(--fire) bg-[#16141b]" />
      </div>
      <div className="blueprint px-4 pb-8 pt-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div>
              <p className="rise text-[clamp(2.6rem,11vw,6rem)] uppercase leading-[0.98]">
                <span className="font-display font-black">I build</span> <span className="font-serif tracking-[-0.04em] text-primary">platforms</span>
                <br />
                <span className="font-display font-black">people</span> <span className="font-serif tracking-[-0.04em] text-primary">rely on.</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-primary bevel">
                  Hire me
                </a>
                <a href={PERSONAL_INFO.resumeDownloadUrl} download className="btn btn-quiet bevel">
                  <Download className="h-4 w-4" /> Download resume
                </a>
              </div>
            </div>
            <RoundCta />
          </div>

          <div className="mt-16 grid items-end gap-12 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-6 self-start lg:col-span-6">
              <LinkList title="Pages" links={PAGES} />
              <LinkList title="Social" links={SOCIAL_LINKS} />
            </div>
            <div className="mx-auto w-full max-w-xl px-2 lg:col-span-6">
              <RideCard />
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-sm text-muted">
            <p>
              © {new Date().getFullYear()} {PERSONAL_INFO.name}
            </p>
            <a href="#hero" className="flex min-h-11 items-center gap-2 font-semibold hover:text-ink">
              Back to top <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
