import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

import { SmoothScroll } from "@/components/smooth-scroll";

// Display — headings, hero lockup, numbers.
// latin-ext is mandatory: without it Serbian č ć š ž đ fall back to a system font.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Body — everything else.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Živinarska farma Laće | Sveža jaja, isporuka širom Srbije",
  description:
    "Proizvodnja, pakovanje i isporuka svežih jaja iz Tešice kod Aleksinca. Preko 50.000 grla, 20+ godina porodičnog iskustva, isporuka od Novog Sada do Vranja.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr-RS"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
