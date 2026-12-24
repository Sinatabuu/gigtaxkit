import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About GigTaxKit | Plain-English Tax Help for Gig Workers",
  description: "Learn about GigTaxKit's mission to simplify taxes for Uber drivers, freelancers, and side hustlers.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-[#2B27AB] hover:underline">
        ← Back to Home
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold text-[#2B27AB]">
        About GigTaxKit
      </h1>

      <p className="mt-6 text-lg text-gray-700">
        GigTaxKit was created to cut through the confusion of gig economy taxes.
        No jargon, no scare tactics — just clear, actionable guidance for people
        who drive for Uber, deliver for DoorDash, freelance, or run side
        hustles.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Who We Are</h2>
        <p className="mt-3 text-gray-700">
          GigTaxKit is run by Sammy, a teacher, mentor, and longtime resident of
          Roysambu, Nairobi. With a background in education and technology, Sammy
          believes that understanding your taxes shouldn&apos;t require a degree
          in accounting.
        </p>
        <p className="mt-3 text-gray-700">
          As CEO of St Joseph House of Hope and a supporter of technical and
          vocational education, Sammy is passionate about empowering people with
          practical skills — including financial literacy.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Our Mission</h2>
        <p className="mt-3 text-gray-700">
          We believe gig workers deserve straightforward, honest information
          about their tax obligations. Our goal is to:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
          <li>Explain complex tax rules in plain English</li>
          <li>Compare tax software honestly, highlighting trade-offs</li>
          <li>Help you maximize deductions (especially mileage)</li>
          <li>Save you time and money during tax season</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Why Trust Us?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
          <li>
            <strong>Independent reviews:</strong> We research and test every
            product we recommend
          </li>
          <li>
            <strong>No bias:</strong> Affiliate commissions don&apos;t influence
            our rankings
          </li>
          <li>
            <strong>Teacher mindset:</strong> We explain things step-by-step,
            like we would in a classroom
          </li>
          <li>
            <strong>Gig worker focus:</strong> Content tailored specifically for
            1099 income, not generic advice
          </li>
        </ul>
      </section>

      <section className="mt-8 rounded-xl border-l-4 border-[#52C4CF] bg-gray-50 p-5">
        <h2 className="font-bold text-[#2B27AB]">Get in Touch</h2>
        <p className="mt-2 text-gray-700">
          Have questions, suggestions, or feedback? We&apos;d love to hear from
          you.
        </p>
        <p className="mt-2">
          Email:{" "}
          <a
            href="mailto:hello@mysidehustletax.com"
            className="text-[#2B27AB] underline"
          >
            hello@mysidehustletax.com
          </a>
        </p>
      </section>
    </article>
  );
}
