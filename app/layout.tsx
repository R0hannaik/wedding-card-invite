import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { coupleNames, wedding } from "@/lib/wedding";
import "./globals.css";

const script = localFont({
  src: "./fonts/pinyon-script-latin-400-normal.woff2",
  variable: "--font-script",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const deva = localFont({
  src: [
    { path: "./fonts/tiro-devanagari-hindi-devanagari-400-normal.woff2", weight: "400" },
    { path: "./fonts/tiro-devanagari-hindi-latin-400-normal.woff2", weight: "400" },
  ],
  variable: "--font-deva",
  display: "swap",
});

const description = `Join the ${wedding.families} families to celebrate ${coupleNames}, ${wedding.dateRange} at ${wedding.venueLine}.`;

// Absolute base for the share image. Set SITE_URL to your custom domain once you have one.
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${coupleNames}’s Wedding`,
  description,
  openGraph: { title: `${coupleNames}’s Wedding`, description, type: "website" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#3d0a10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${serif.variable} ${deva.variable}`}>
      <body className="locked">{children}</body>
    </html>
  );
}
