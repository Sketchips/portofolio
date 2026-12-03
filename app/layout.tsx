import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Software Engineer (Full Stack & AI) | Muhamad Ariel Gunawan",
  description:
    "Portfolio of Muhamad Ariel Gunawan, a Software Engineer (Full Stack & AI) focused on web development and AI integration.",
  keywords: [
    "Muhamad Ariel Gunawan",
    "Ariel Gunawan",
    "sketchips",
    "Software Engineer (Full Stack & AI)",
    "Python",
    "AI Integration",
    "Next.js Developer",
    "Backend Developer",
    "RESTful API",
    "PostgreSQL",
    "AI Integration",
    "Web Developer",
  ],
  authors: [{ name: "Muhamad Ariel Gunawan", url: "https://github.com/sketchips" }],
  creator: "Muhamad Ariel Gunawan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sketchips.github.io",
    title: "Software Engineer (Full Stack & AI)",
    description:
      "Software Engineer (Full Stack & AI) portfolio featuring Laravel, Next.js, React, Python, and AI integration.",
    siteName: "Portfolio Muhamad Ariel Gunawan",
  },
  twitter: {
    card: "summary",
    title: "Software Engineer (Full Stack & AI)",
    description: "Laravel, Next.js, React, Python, and AI integration portfolio.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#fbf8f1] text-[#111111] selection:bg-[#111111] selection:text-[#fbf8f1]">
        {children}
      </body>
    </html>
  );
}
