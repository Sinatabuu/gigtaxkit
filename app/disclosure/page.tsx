import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | GigTaxKit",
  description: "Full disclosure about our affiliate partnerships and how we earn commissions.",
};

export default function DisclosurePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-[#2B27AB] hover:underline">
        ← Back to Home
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold text-[#2B27AB]">
        Affiliate Disclosure
      </h1>

      <p className="mt-4 text-gray-700">
        <strong>Last updated:</strong> December 2026
      </p>

      <section className="mt-6">
        <h2 className="text-xl font-bold">How We Earn Money</h2>
        <p className="mt-3 text-gray-700">
          GigTaxKit is supported by affiliate partnerships. When you click on
          links to tax software providers on our site and make a purchase, we
          may earn a commission at no additional cost to you.
        </p>
        <p className="mt-3 text-gray-700">
          These commissions help us maintain the site, research tax software,
          and create helpful content for gig workers and side hustlers.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Our Commitment to You</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
          <li>
            <strong>Honest reviews:</strong> We test and research every product
            we recommend. Our opinions are our own.
          </li>
          <li>
            <strong>No pay-to-play:</strong> Affiliate commissions do not
            influence our rankings or recommendations.
          </li>
          <li>
            <strong>Transparency:</strong> We clearly mark affiliate links so
            you know when we may earn a commission.
          </li>
          <li>
            <strong>Your cost never changes:</strong> You pay the same price
            whether you use our links or not.
          </li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">FTC Compliance</h2>
        <p className="mt-3 text-gray-700">
          In accordance with the Federal Trade Commission (FTC) guidelines, we
          disclose that we have affiliate relationships with the companies whose
          products we review and recommend. This means we may receive
          compensation when you click on links and make purchases.
        </p>
        <p className="mt-3 text-gray-700">
          We only recommend products we genuinely believe will help our readers.
          Our goal is to provide honest, valuable information to help you make
          informed decisions about your tax software.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Questions?</h2>
        <p className="mt-3 text-gray-700">
          If you have any questions about our affiliate disclosures or how we
          operate, please contact us at{" "}
          <a
            href="mailto:hello@gigataxkitt.com"
            className="text-[#2B27AB] underline"
          >
            hello@gigataxkitt.com
          </a>
          .
        </p>
      </section>
    </article>
  );
}