"use client";

import { useState } from "react";
import { Check, Copy, Download, FileText, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";

const GREETING = encodeURIComponent("Hi Manikant, I saw your portfolio and would like to connect.");

const LINKS = [
  {
    label: "WhatsApp",
    value: PERSONAL_INFO.phone,
    href: `https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${GREETING}`,
    Icon: WhatsAppIcon,
    external: true,
  },
  { label: "Call", value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone}`, Icon: Phone, external: false },
  { label: "Email", value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}`, Icon: Mail, external: false },
];

export default function ContactDetails() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard blocked: the value is on screen and can be selected by hand.
    }
  };

  return (
    <div className="plate divide-y divide-line px-6 py-2">
      {LINKS.map(({ label, value, href, Icon, external }) => (
        <div key={label} className="flex items-center gap-2 py-2">
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-h-14 min-w-0 flex-1 items-center gap-4"
          >
            <Icon className="h-5 w-5 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="block font-semibold underline-offset-4 group-hover:underline">{label}</span>
              <span className="block truncate text-sm text-muted">{value}</span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => copy(label, value)}
            aria-label={copied === label ? "Copied" : `Copy ${label} details`}
            className="bevel grid h-11 w-11 shrink-0 place-items-center text-muted hover:bg-raised hover:text-ink"
          >
            {copied === label ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      ))}
      <div className="flex items-center gap-2 py-2">
        <a
          href={PERSONAL_INFO.resumePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-14 flex-1 items-center gap-4"
        >
          <FileText className="h-5 w-5 shrink-0 text-primary" />
          <span>
            <span className="block font-semibold underline-offset-4 group-hover:underline">Resume</span>
            <span className="block text-sm text-muted">Open the PDF</span>
          </span>
        </a>
        <a
          href={PERSONAL_INFO.resumeDownloadUrl}
          download
          aria-label="Download resume"
          className="bevel grid h-11 w-11 shrink-0 place-items-center text-muted hover:bg-raised hover:text-ink"
        >
          <Download className="h-4 w-4" />
        </a>
      </div>
      <p className="flex min-h-14 items-center gap-4 py-2 text-base">
        <MapPin className="h-5 w-5 shrink-0 text-primary" /> {PERSONAL_INFO.location}
      </p>
    </div>
  );
}
