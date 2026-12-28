import type { Metadata } from "next";
import { Fraunces, Geist_Mono, Outfit } from "next/font/google";
import AppProviders from "@/components/providers/AppProviders";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Sohaib Iqbal | Full Stack Developer",
  description:
    "Full Stack Developer building scalable systems that feel simple. React, Next.js, Node.js, TypeScript, MongoDB, and AWS.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "AWS",
    "Portfolio",
    "Signal School",
    "Stategy",
    "Cursor",
  ],
  authors: [{ name: "Muhammad Sohaib Iqbal" }],
  openGraph: {
    title: "Muhammad Sohaib Iqbal | Full Stack Developer",
    description: "Building scalable systems that feel simple. Flagship: Signal School.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
