import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Side Hustle Tax — Tax Tools for Gig Workers & Side Hustlers",
  description:
    "Plain-English comparisons of US tax software for Uber drivers, freelancers, and side hustlers.",
  other: {
    "fo-verify": "5c3cc308-83eb-4114-933b-74822d678e20",
    "google-site-verification": "E64SuHZnBC058EmaR-OvhOmnLUraaWc_A1p4qVDHgWs",
  },
  openGraph: {
    title: "My Side Hustle Tax — Tax Tools for Gig Workers",
    description: "Plain-English tax software comparisons for Uber, DoorDash, and freelancers.",
    url: "https://mysidehustletax.com",
    siteName: "My Side Hustle Tax",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Side Hustle Tax — Tax Tools for Gig Workers",
    description: "Plain-English tax software comparisons for Uber, DoorDash, and freelancers.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {/* BRANDED HEADER */}
        <header className="border-b border-[#2B27AB]/20 bg-gradient-to-r from-[#2B27AB] to-[#1e1b8a]">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="My Side Hustle Tax Logo"
                width={48}
                height={48}
                priority
                className="rounded-md bg-white p-1"
              />
              <span className="text-xl font-extrabold text-white hidden sm:block">
                My<span className="text-[#52C4CF]">SideHustle</span>Tax
              </span>
            </Link>

            <nav className="flex text-sm gap-4 sm:gap-6">
              <Link href="/about" className="text-white/80 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/tools/mileage-calculator" className="text-white/80 hover:text-white transition-colors">
                Tools
              </Link>
              <Link href="/disclosure" className="text-white/80 hover:text-white transition-colors">
                Disclosure
              </Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-16 border-t border-gray-200 bg-gray-50 py-6 text-center text-xs text-gray-500">
          © 2026 My Side Hustle Tax · Affiliate disclosure: we earn
          commissions from some links, at no extra cost to you.
        </footer>
      </body>
    </html>
  );
}
