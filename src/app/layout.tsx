import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ConcMenu — Daily Specials Pages for Restaurants & Food Trucks | South Florida",
  description:
    "Publish your daily specials in under 60 seconds. Get a shareable link and QR code instantly — no app, no account, no cost. Built for South Florida restaurants and food trucks.",
  keywords: [
    "daily specials",
    "restaurant specials page",
    "food truck menu",
    "QR code menu",
    "South Florida restaurants",
    "shareable menu",
    "digital specials board",
  ],
  openGraph: {
    title: "ConcMenu — Your Daily Specials, Live in 60 Seconds",
    description:
      "Stop losing customers to disappearing Instagram stories. Publish your specials on a permanent, shareable page with a QR code — free, no signup required.",
    type: "website",
    locale: "en_US",
    siteName: "ConcMenu",
  },
  twitter: {
    card: "summary_large_image",
    title: "ConcMenu — Daily Specials Pages for Restaurants & Food Trucks",
    description:
      "Publish your daily specials in under 60 seconds. Shareable link + QR code, free, no signup.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${outfit.variable}`}>
      <body className="min-h-screen flex flex-col noise-bg">{children}</body>
    </html>
  );
}
