import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
import Image from "next/image";

export const metadata: Metadata = {
  title: "GigTaxKit — Tax Tools for Gig Workers & Side Hustlers",
  description:
    "Plain-English comparisons of US tax software for Uber drivers, freelancers and side hustlers.",
  other: {
    "fo-verify": "5c3cc308-83eb-4114-933b-74822d678e20",
    "google-site-verification": "E64SuHZnBC058EmaR-OvhOmnLUraaWc_A1p4qVDHgWs", // ✅ Added
  },
  openGraph: {
    title: "GigTaxKit — Tax Tools for Gig Workers",
    description: "Plain-English tax software comparisons for Uber, DoorDash, and freelancers.",
    url: "https://mysidehustletax.com",
    siteName: "GigTaxKit",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GigTaxKit — Tax Tools for Gig Workers",
    description: "Plain-English tax software comparisons for Uber, DoorDash, and freelancers.",
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            
            {/* LOGO SECTION */}
            <Link href="/" className="flex items-center gap-2">
            <Image 
              src="/logo.png" 
              alt="GigTaxKit Logo" 
              width={120} 
              height={120}
              priority
            />
            <span className="text-xl font-extrabold text-[#2B27AB] hidden sm:block">
              Gig<span className="text-[#52C4CF]">Tax</span>Kit
            </span>
          </Link>

            {/* NAVIGATION */}
            <nav className="flex text-sm gap-4 sm:gap-6">
              <Link href="/about" className="text-gray-600 hover:text-[#2B27AB] transition-colors">
                About
              </Link>
              <Link href="/tools/mileage-calculator" className="text-gray-600 hover:text-[#2B27AB] transition-colors">
                Tools
              </Link>
              <Link href="/disclosure" className="text-gray-600 hover:text-[#2B27AB] transition-colors">
                Disclosure
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t border-gray-200 py-6 text-center text-xs text-gray-500">
          © 2026 GigTaxKit · Affiliate disclosure: we earn
          commissions from some links, at no extra cost to you.
        </footer>
      </body>
    </html>
  );
}