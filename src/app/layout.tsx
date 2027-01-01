import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces } from "next/font/google";
import { PERSONAL_INFO } from "@/data/portfolioData";
import "./globals.css";

// Same pair as the reference design: a heavy narrow grotesque and a light serif.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manikantportfolio-drab.vercel.app"),
  title: "Manikant Kumar | Full Stack Developer | React, Next.js, Node.js & Java Spring Boot",
  description:
    "Portfolio of Manikant Kumar - Full Stack Engineer at Appspine Technologies. Expert in React.js, Next.js 16, TypeScript, Node.js, Express.js, Java Spring Boot, Python FastAPI, PostgreSQL, and Socket.IO real-time high-concurrency systems.",
  keywords: [
    "Manikant Kumar",
    "Full Stack Developer",
    "Full Stack Engineer",
    "Appspine Technologies",
    "React.js Developer",
    "Next.js Developer",
    "Next.js 16 App Router",
    "TypeScript Engineer",
    "Node.js Backend Developer",
    "Express.js REST APIs",
    "Java Spring Boot Developer",
    "Python FastAPI Developer",
    "PostgreSQL Developer",
    "MySQL Database Optimization",
    "Socket.IO Real-Time Systems",
    "Redis In-Memory Caching",
    "Razorpay Payment Gateway",
    "Microservices Architecture",
    "Full Stack Developer Noida",
    "Software Engineer India",
    "Web Developer Portfolio",
    "Scalable Web Applications",
    "High Concurrency Systems",
    "ACID Transaction Engine",
  ],
  authors: [{ name: "Manikant Kumar", url: "https://manikantportfolio-drab.vercel.app/" }],
  creator: "Manikant Kumar",
  publisher: "Manikant Kumar",
  alternates: {
    canonical: "https://manikantportfolio-drab.vercel.app/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://manikantportfolio-drab.vercel.app/",
    title: "Manikant Kumar | Full Stack Engineer & Real-Time System Architect",
    description:
      "Full Stack Engineer at Appspine Technologies. Crafting high-concurrency web platforms, transactional billing engines, and real-time Socket.IO architectures.",
    siteName: "Manikant Kumar Portfolio",
    images: [
      {
        url: PERSONAL_INFO.profileImage,
        width: 1254,
        height: 1254,
        alt: "Manikant Kumar - Full Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Manikant Kumar | Full Stack Engineer & Real-Time Architect",
    description:
      "Full Stack Engineer at Appspine Technologies. Building high-concurrency web systems with React, Next.js, Node.js, Spring Boot & Socket.IO.",
    creator: "@VEDANTraj9",
    images: [PERSONAL_INFO.profileImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#16141b",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://manikantportfolio-drab.vercel.app/#person",
      name: "Manikant Kumar",
      jobTitle: "Full Stack Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Appspine Technologies",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "KK University",
      },
      url: "https://manikantportfolio-drab.vercel.app/",
      image: "https://manikantportfolio-drab.vercel.app/profile1.png",
      sameAs: [
        "https://github.com/VEDANTraj9",
        PERSONAL_INFO.linkedinUrl,
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        addressCountry: "India",
      },
      knowsAbout: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "Java Spring Boot",
        "Python FastAPI",
        "PostgreSQL",
        "MySQL",
        "Socket.IO",
        "Redis",
        "RESTful APIs",
        "Microservices Architecture",
        "Full-Stack Web Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://manikantportfolio-drab.vercel.app/#website",
      name: "Manikant Kumar - Portfolio",
      url: "https://manikantportfolio-drab.vercel.app/",
      description:
        "Full Stack Engineer portfolio of Manikant Kumar showcasing scalable web apps, real-time architectures, and production systems.",
      publisher: {
        "@id": "https://manikantportfolio-drab.vercel.app/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${fraunces.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
