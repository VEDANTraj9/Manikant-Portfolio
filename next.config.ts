import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    // 90 is for the portraits; everything else uses the default.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/Manikant_Kumar_CV.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Manikant_Kumar_CV.pdf"',
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
    ];
  },
  // Links shared before the files were renamed must keep opening.
  async rewrites() {
    return [
      { source: "/resume.pdf", destination: "/Manikant_Kumar_CV.pdf" },
      { source: "/Manikant_Kumar.pdf", destination: "/Manikant_Kumar_CV.pdf" },
      { source: "/profile.png", destination: "/profile1.png" },
    ];
  },
};

export default nextConfig;
