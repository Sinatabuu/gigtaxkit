import type { Metadata } from "next";
import { products } from "@/data/products";
import AffiliateButton from "@/components/AffiliateButton";
import ComparisonTable from "@/components/ComparisonTable";

// Add this helper function before the main component
function generateStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Tax Software for Uber & DoorDash Drivers (2027)",
    description: "A teacher's plain-English guide to filing 2026 gig-work taxes.",
    author: {
      "@type": "Person",
      name: "Sammy",
      jobTitle: "Teacher & Mentor",
    },
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    publisher: {
      "@type": "Organization",
      name: "GigTaxKit",
      logo: {
        "@type": "ImageObject",
        url: "https://mysidehustletax.com/logo.png", // Update when you have a logo
      },
    },
  };
}
export const metadata: Metadata = {
  title: "Best Tax Software for Uber & DoorDash Drivers (2027) | GigTaxKit",
  description:
    "A teacher's plain-English guide to filing 2026 gig-work taxes: which software fits your budget, the mid-year mileage rate change, and the $400 rule.",
};

const byId = (id: string) => products.find((p) => p.id === id)!;

export default function UberDoorDashGuide() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs italic text-gray-500">
        We may earn a commission from links on this page, at no extra cost to
        you. It never changes our rankings.
      </p>

      <h1 className="mt-3 text-3xl font-extrabold text-[#2B27AB]">
        Best Tax Software for Uber &amp; DoorDash Drivers (2027)
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Updated December 2026 · By Sammy, teacher &amp; mentor · 8 min read
      </p>

      <p className="mt-6 text-lg">
        Driving for Uber or delivering for DoorDash means nobody withholds
        taxes from your pay — you are the payroll department now. The good
        news: the right software handles the scary forms (Schedule C and
        Schedule SE) for you, and the biggest deduction — your miles — is
        worth real money this year.
      </p>

      <div className="mt-8 rounded-xl border-l-4 border-[#52C4CF] bg-gray-50 p-5">
        <h2 className="font-bold text-[#2B27AB]">Quick answer</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li>
            <strong>Tightest budget:</strong> FreeTaxUSA — free federal filing,
            even with self-employment income.
          </li>
          <li>
            <strong>Most hand-holding:</strong> TurboTax Self-Employed — best
            guided experience, highest price.
          </li>
          <li>
            <strong>Middle ground:</strong> TaxSlayer Self-Employed — low flat
            price with full Schedule C support.
          </li>
        </ul>
      </div>

      <h2 className="mt-10 text-2xl font-bold">
        Why gig taxes are different (in plain English)
      </h2>
      <p className="mt-3">
        Three rules explain almost everything:
      </p>
      <ol className="mt-3 list-decimal space-y-3 pl-6">
        <li>
          <strong>No form does not mean no tax.</strong> Platforms only send a
          1099-K if you earned over $20,000 with more than 200 transactions.
          Earned less? You still owe tax on every dollar — the form threshold
          is about paperwork, not liability.{" "}
          <a
            href="https://www.irs.gov/newsroom/filing-tips-and-updates-for-gig-economy-workers"
            className="text-[#2B27AB] underline"
            target="_blank"
            rel="noopener"
          >
            (IRS gig-worker guidance)
          </a>
        </li>
        <li>
          <strong>The $400 rule.</strong> If your net gig profit is $400 or
          more, you must file and pay self-employment tax (about 15.3% for
          Social Security and Medicare) on top of regular income tax.{" "}
          <a
            href="https://www.irs.gov/businesses/small-businesses-self-employed/manage-taxes-for-your-gig-work"
            className="text-[#2B27AB] underline"
            target="_blank"
            rel="noopener"
          >
            (IRS: manage taxes for gig work)
          </a>
        </li>
        <li>
          <strong>Deductions are your friend.</strong> Every legitimate
          business expense — miles, phone mount, insulated bags, a share of
          your phone bill — lowers the profit you are taxed on.
        </li>
      </ol>

      <h2 className="mt-10 text-2xl font-bold">
        The 2026 mileage twist most drivers will miss
      </h2>
      <p className="mt-3">
        The IRS changed the business mileage rate <em>mid-year</em> in 2026:
        <strong> 72.5 cents per mile from January 1 to June 30</strong>, then{" "}
        <strong>76 cents per mile from July 1 onward</strong>. When you file in
        2027, you will need your miles split into two buckets. If you use a
        mileage-tracking app, check that it handles the split — and confirm
        the final numbers on the{" "}
        <a
          href="https://www.irs.gov/tax-professionals/standard-mileage-rates"
          className="text-[#2B27AB] underline"
          target="_blank"
          rel="noopener"
        >
          official IRS mileage page
        </a>
        . At 20,000 business miles, this deduction is worth roughly $15,000 off
        your taxable profit — do not skip it.
      </p>

      <h2 className="mt-10 text-2xl font-bold">The comparison at a glance</h2>
      <div className="mt-4">
        <ComparisonTable />
      </div>

      <h2 className="mt-10 text-2xl font-bold">Our picks, with honest trade-offs</h2>

      <section className="mt-6 rounded-xl border border-gray-200 p-5">
        <h3 className="text-xl font-bold">1. FreeTaxUSA — best for most drivers</h3>
        <p className="mt-2 text-sm text-gray-600">
          {byId("freetaxusa")?.price} · {byId("freetaxusa")?.bestFor}
        </p>
        <p className="mt-3">
          Free federal filing that actually includes Schedule C — the form gig
          drivers need. The trade-off: no live phone hand-holding, and state
          returns cost a small fee. If you are comfortable answering questions
          on screen, this is the value pick.
        </p>
        <div className="mt-4">
          <AffiliateButton href={byId("freetaxusa").affiliateUrl} label="Try FreeTaxUSA free" />
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-gray-200 p-5">
        <h3 className="text-xl font-bold">2. TurboTax Self-Employed — best guidance</h3>
        <p className="mt-2 text-sm text-gray-600">
          {byId("turbotax").price} · {byId("turbotax").bestFor}
        </p>
        <p className="mt-3">
          The interview-style flow is the calmest first filing experience, and
          its expense finder is built for gig work. The trade-off: it is the
          most expensive option by far, and watch for upsells at checkout.
        </p>
        <div className="mt-4">
          <AffiliateButton href={byId("turbotax").affiliateUrl} label="Check TurboTax price" />
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-gray-200 p-5">
        <h3 className="text-xl font-bold">3. TaxSlayer Self-Employed — best middle ground</h3>
        <p className="mt-2 text-sm text-gray-600">
          {byId("taxslayer").price} · {byId("taxslayer").bestFor}
        </p>
        <p className="mt-3">
          A low flat price with full self-employment support. Less guidance
          than TurboTax, more structure than a spreadsheet. Good if you have
          filed once before.
        </p>
        <div className="mt-4">
          <AffiliateButton href={byId("taxslayer").affiliateUrl} label="Check TaxSlayer price" />
        </div>
      </section>

      <h2 className="mt-10 text-2xl font-bold">FAQ</h2>
      <div className="mt-4 space-y-5">
        <div>
          <h3 className="font-bold">I earned under $20,000 and got no 1099. Do I still file?</h3>
          <p className="mt-1">
            If your net gig profit is $400 or more, yes — no form is required
            for the income to be taxable.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Do I pay the 15.3% on everything I earned?</h3>
          <p className="mt-1">
            No — on your <em>profit</em> after deductions. That is why tracking
            miles matters so much.
          </p>
        </div>
        <div>
          <h3 className="font-bold">When are quarterly estimated taxes due?</h3>
          <p className="mt-1">
            Typically April 15, June 15, September 15, and January 15. If you
            expect to owe $1,000 or more, plan for these.
          </p>
        </div>
      </div>

      <p className="mt-10 rounded-xl bg-gray-50 p-5 text-sm">
        <strong>Bottom line:</strong> most drivers should start with FreeTaxUSA
        and keep a mileage log from day one. Pay for TurboTax only if you want
        the guided experience. Prices change during filing season — always
        confirm on the provider&apos;s site.
      </p>

      <p className="mt-6 text-xs italic text-gray-500">
        Educational content, not tax advice. Consult a CPA for your situation.
      </p>
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(generateStructuredData()),
  }}
/>
    </article>
  );
}