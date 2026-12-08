import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import ThemePicker, { themeBootScript } from "@/components/ThemePicker";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://satyam.top"),
  title: "Satyam Chauhan, full-stack developer",
  description:
    "Satyam Chauhan builds test harnesses, compilers and web platforms. Google Summer of Code 2025 contributor at OneBusAway.",
  openGraph: {
    title: "Satyam Chauhan",
    description: "Full-stack developer. Google Summer of Code 2025 at OneBusAway.",
    url: "https://satyam.top",
    images: ["/satyam.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#07070b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${geist.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:text-on-accent focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <ThemePicker />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
