import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import AffiliateButton from "@/components/AffiliateButton";
import ComparisonTable from "@/components/ComparisonTable";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Best Tax Software for Uber & DoorDash Drivers (2027) | My Side Hustle Tax",
  description:
    "A teacher's plain-English guide to filing 2026 gig-work taxes: which software fits your budget, the mid-year mileage rate change, and the $400 rule.",
};

const byId = (id: string) => products.find((p) => p.id === id);

export default function UberDoorDashGuide() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      {/* AFFILIATE DISCLOSURE BANNER */}
      <div className="rounded-lg bg-[#2B27AB]/5 border-l-4 border-[#2B27AB] p-4 text-sm text-gray-700 mb-8">
        <p>
          <strong>Transparency:</strong> We may earn a commission from links on this page at no extra cost to you. 
          This never influences our rankings or recommendations.{" "}
          <Link href="/disclosure" className="text-[#2B27AB] underline font-medium">
            Read full disclosure
          </Link>
        </p>
      </div>

      <h1 className="text-4xl font-extrabold text-[#2B27AB] leading-tight">
        Best Tax Software for Uber &amp; DoorDash Drivers (2027)
      </h1>
      
      <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
        <span>Updated December 2026</span>
        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
        <span>By Sammy, Teacher & Mentor</span>
        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
        <span>8 min read</span>
      </div>

      <p className="mt-8 text-xl text-gray-700 leading-relaxed">
        Driving for Uber or delivering for DoorDash means nobody withholds
        taxes from your pay — <strong>you are the payroll department now.</strong> The good
        news: the right software handles the scary forms (Schedule C and
        Schedule SE) for you, and the biggest deduction — your miles — is
        worth real money this year.
      </p>

      {/* QUICK ANSWER BOX */}
      <div className="mt-10 rounded-xl border border-[#52C4CF]/30 bg-gradient-to-br from-white to-[#52C4CF]/5 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#2B27AB] flex items-center gap-2">
          <span className="text-2xl">⚡</span> Quick Answer
        </h2>
        <ul className="mt-4 space-y-3 text-gray-700">
          <li className="flex gap-3">
            <span className="font-bold text-[#2B27AB] min-w-[140px]">Tightest Budget:</span>
            <span><strong>FreeTaxUSA</strong> — free federal filing, even with self-employment income.</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-[#2B27AB] min-w-[140px]">Most Hand-Holding:</span>
            <span><strong>TurboTax Self-Employed</strong> — best guided experience, highest price.</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-[#2B27AB] min-w-[140px]">Middle Ground:</span>
            <span><strong>TaxSlayer Self-Employed</strong> — low flat price with full Schedule C support.</span>
          </li>
        </ul>
      </div>

      {/* COMPARISON TABLE */}
      <h2 className="mt-12 text-2xl font-bold text-[#2B27AB]">The Comparison at a Glance</h2>
      <div className="mt-4 overflow-x-auto">
        <ComparisonTable />
      </div>

      {/* DETAILED REVIEWS */}
      <h2 className="mt-12 text-2xl font-bold text-[#2B27AB]">Our Picks, With Honest Trade-offs</h2>

      {[
        {
          id: "freetaxusa",
          rank: 1,
          badge: "Best for Most Drivers",
          highlight: "Free federal filing that actually includes Schedule C",
          cta: "Try FreeTaxUSA Free",
        },
        {
          id: "turbotax",
          rank: 2,
          badge: "Best Guidance",
          highlight: "The interview-style flow is the calmest first-filing experience",
          cta: "Check TurboTax Price",
        },
        {
          id: "taxslayer",
          rank: 3,
          badge: "Best Middle Ground",
          highlight: "A low flat price with full self-employment support",
          cta: "Check TaxSlayer Price",
        },
      ].map((product) => {
        const data = byId(product.id);
        if (!data) return null;

        return (
          <section
            key={product.id}
            className="mt-8 rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            {/* PRODUCT HEADER */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#52C4CF] bg-[#52C4CF]/10 px-2 py-1 rounded mb-2">
                  #{product.rank} Pick · {product.badge}
                </span>
                <h3 className="text-xl font-bold text-[#2B27AB]">{data.name}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {data.price} · {data.bestFor}
                </p>
              </div>
              <AffiliateButton href={data.affiliateUrl} label={product.cta} />
            </div>

            {/* PRODUCT BODY */}
            <div className="px-6 py-5">
              <p className="text-gray-700 leading-relaxed">
                {product.highlight}. The trade-off:{" "}
                {product.id === "freetaxusa" &&
                  "no live phone hand-holding, and state returns cost a small fee. If you are comfortable answering questions on screen, this is the value pick."}
                {product.id === "turbotax" &&
                  "it is the most expensive option by far, and watch for upsells at checkout."}
                {product.id === "taxslayer" &&
                  "less guidance than TurboTax, more structure than a spreadsheet. Good if you have filed once before."}
              </p>

              {/* PROS LIST */}
              <div className="mt-4">
                <h4 className="text-sm font-bold text-gray-900 mb-2">Why We Recommend It:</h4>
                <ul className="space-y-1.5">
                  {data.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-[#52C4CF] mt-0.5">✓</span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      {/* FAQ SECTION */}
      <h2 className="mt-12 text-2xl font-bold text-[#2B27AB]">Frequently Asked Questions</h2>
      <div className="mt-6 space-y-6">
        {[
          {
            q: "I earned under $20,000 and got no 1099. Do I still file?",
            a: "If your net gig profit is $400 or more, yes — no form is required for the income to be taxable.",
          },
          {
            q: "Do I pay the 15.3% on everything I earned?",
            a: "No — on your profit after deductions. That is why tracking miles matters so much.",
          },
          {
            q: "When are quarterly estimated taxes due?",
            a: "Typically April 15, June 15, September 15, and January 15. If you expect to owe $1,000 or more, plan for these.",
          },
        ].map((faq, i) => (
          <div key={i} className="border-b border-gray-200 pb-5 last:border-0">
            <h3 className="font-bold text-[#2B27AB]">{faq.q}</h3>
            <p className="mt-2 text-gray-700">{faq.a}</p>
          </div>
        ))}
      </div>

      {/* BOTTOM LINE CTA */}
      <div className="mt-10 rounded-xl bg-gradient-to-r from-[#2B27AB] to-[#1e1b8a] p-6 text-white text-center">
        <h3 className="text-xl font-bold">Bottom Line</h3>
        <p className="mt-2 text-white/90 max-w-2xl mx-auto">
          Most drivers should start with FreeTaxUSA and keep a mileage log from day one. 
          Pay for TurboTax only if you want the guided experience. Prices change during filing season — always confirm on the provider&apos;s site.
        </p>
        <div className="mt-4">
          <AffiliateButton 
            href={byId("freetaxusa")?.affiliateUrl || "#"} 
            label="Start Filing for Free →" 
            variant="light"
          />
        </div>
      </div>

      <p className="mt-8 text-xs italic text-gray-500 text-center">
        Educational content, not tax advice. Consult a CPA for your specific situation.
      </p>
    </article>
  );
}