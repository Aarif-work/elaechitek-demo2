import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/lib/smooth-scroll";
import Navbar from "@/components/navbar";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "ELARCHITEK | Modern Architecture Studio",
  description: "Bespoke architectural design and interior curation for visionaries. Minimalist, sustainable, and timeless spaces.",
  keywords: ["architecture", "modern design", "interior design", "sustainable building", "minimalist architecture"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
