import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sudarsanam Ganesan — Full Stack Developer",
    template: "%s — Sudarsanam Ganesan",
  },
  description:
    "Full Stack Developer building scalable web applications with Next.js, TypeScript, Node.js, Prisma, and PostgreSQL. Explore interactive 3D work, engineering case studies, and projects.",
  keywords: [
    "Sudarsanam Ganesan",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Prisma",
    "PostgreSQL",
    "Three.js Portfolio",
  ],
  authors: [{ name: "Sudarsanam Ganesan" }],
  creator: "Sudarsanam Ganesan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sudarsanam Ganesan",
    title: "Sudarsanam Ganesan — Full Stack Developer",
    description:
      "Full Stack Developer building scalable web applications and meaningful digital products. Interactive 3D portfolio with engineering case studies.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sudarsanam Ganesan — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sudarsanam Ganesan — Full Stack Developer",
    description:
      "Full Stack Developer building scalable web applications and meaningful digital products.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-white px-5 py-3 text-sm font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
