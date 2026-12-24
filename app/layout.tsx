import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "GigTaxKit — Tax Tools for Gig Workers & Side Hustlers",
  description:
    "Plain-English comparisons of US tax software for Uber drivers, freelancers and side hustlers.",
  other: {
    "fo-verify": "5c3cc308-83eb-4114-933b-74822d678e20",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-200">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-extrabold text-[#2B27AB]">
              Gig<span className="text-[#52C4CF]">Tax</span>Kit
            </Link>
            <nav className="text-sm space-x-4">
            <Link href="/about" className="text-gray-600 hover:underline">
              About
            </Link>
            <Link href="/disclosure" className="text-gray-600 hover:underline">
              Disclosure
            </Link>
            <Link href="/privacy" className="text-gray-600 hover:underline">
              Privacy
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