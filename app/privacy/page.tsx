import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | GigTaxKit",
  description: "How GigTaxKit collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-[#2B27AB] hover:underline">
        ← Back to Home
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold text-[#2B27AB]">
        Privacy Policy
      </h1>

      <p className="mt-4 text-gray-700">
        <strong>Last updated:</strong> December 2026
      </p>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Information We Collect</h2>
        <p className="mt-3 text-gray-700">
          GigTaxKit is an informational website. We do not collect personal
          information from visitors unless you voluntarily contact us via email.
        </p>
        <p className="mt-3 text-gray-700">
          We may use analytics tools (such as Google Analytics) to collect
          anonymous data about site usage, including:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-700">
          <li>Pages visited</li>
          <li>Time spent on site</li>
          <li>Referral sources</li>
          <li>Device and browser information</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Cookies</h2>
        <p className="mt-3 text-gray-700">
          We may use cookies to improve your browsing experience and analyze
          site traffic. You can disable cookies in your browser settings, but
          this may affect site functionality.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Affiliate Links</h2>
        <p className="mt-3 text-gray-700">
          Our site contains affiliate links. When you click these links, third-party
          sites may place cookies on your device to track referrals. We do not
          control these third-party cookies. Please review their privacy policies
          for more information.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Data Security</h2>
        <p className="mt-3 text-gray-700">
          We take reasonable measures to protect any information we collect.
          However, no method of transmission over the Internet is 100% secure.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Your Rights</h2>
        <p className="mt-3 text-gray-700">
          Depending on your location, you may have rights regarding your personal
          data, including the right to access, correct, or delete information.
          Contact us at{" "}
          <a
            href="mailto:hello@gigataxkitt.com"
            className="text-[#2B27AB] underline"
          >
            hello@gigataxkitt.com
          </a>{" "}
          with any requests.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Changes to This Policy</h2>
        <p className="mt-3 text-gray-700">
          We may update this privacy policy from time to time. Changes will be
          posted on this page with an updated revision date.
        </p>
      </section>
    </article>
  );
}