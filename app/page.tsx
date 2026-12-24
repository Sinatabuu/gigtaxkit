import { products } from "@/data/products";
import ComparisonTable from "@/components/ComparisonTable";
import AffiliateButton from "@/components/AffiliateButton";
import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold text-[#2B27AB]">
          File your side-hustle taxes without the headache
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Plain-English tax software comparisons for Uber drivers, freelancers
          and weekend hustlers. Written by a teacher, not a tax salesperson.
        </p>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {products.slice(0, 3).map((p) => (
          <div key={p.id} className="rounded-xl border border-gray-200 p-5">
            <div className="text-xs font-bold uppercase text-[#52C4CF]">{p.bestFor}</div>
            <h2 className="mt-1 text-lg font-bold">{p.name}</h2>
            <p className="mt-1 text-sm text-gray-600">{p.tagline}</p>
            <p className="mt-3 font-semibold">{p.price}</p>
            <div className="mt-4"><AffiliateButton href={p.affiliateUrl} /></div>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold">2027 comparison at a glance</h2>
        <ComparisonTable />
      </section>

            <section className="mt-10 rounded-xl bg-[#52C4CF]/10 p-6">
        <h2 className="text-xl font-bold text-[#2B27AB]">
          Driving for Uber or DoorDash?
        </h2>
        <p className="mt-2 text-gray-700">
          Read our full 2027 guide — including the mid-year mileage rate change
          most drivers will miss.
        </p>
        <Link
          href="/best/uber-doordash"
          className="mt-4 inline-block rounded-lg bg-[#2B27AB] px-5 py-2 font-semibold text-white"
        >
          Read the guide →
        </Link>
      </section>
      <p className="mt-10 text-xs italic text-gray-500">
        We may earn a commission when you buy through links on this site, at no
        extra cost to you. Prices verified January 2027 — always confirm on the
        provider&apos;s site.
      </p>
    </div>
  );
}
