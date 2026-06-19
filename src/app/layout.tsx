import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileStickyBar from "@/components/layout/MobileStickyBar";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Distinctive Dental Implants | Wisconsin's Premier Implant & Restoration Center",
  description:
    "Restore your smile and reclaim your confidence with advanced dental implants, IV sedation, facial aesthetics, and smile restoration in Middleton, WI. Led by Dr. April Tressler, DDS, AFAAID.",
  keywords: [
    "dental implants Middleton WI",
    "implant dentist Wisconsin",
    "IV sedation dentistry",
    "smile restoration",
    "Dr April Tressler",
    "facial aesthetics Middleton",
  ],
  openGraph: {
    title: "Distinctive Dental Implants — Restore Your Smile. Reclaim Your Confidence.",
    description:
      "Wisconsin's premier implant and restoration center. Free consultations, IV sedation, and life-changing smile transformations.",
    type: "website",
    locale: "en_US",
    siteName: "Distinctive Dental Implants",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-body">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
