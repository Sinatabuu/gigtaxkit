import { products } from "@/data/products";
import AffiliateButton from "./AffiliateButton";

export default function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#2B27AB] text-white">
          <tr>
            <th className="p-3">Software</th>
            <th className="p-3">Price</th>
            <th className="p-3">Best for</th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t border-gray-200">
              <td className="p-3 font-semibold">{p.name}</td>
              <td className="p-3">{p.price}</td>
              <td className="p-3">{p.bestFor}</td>
              <td className="p-3"><AffiliateButton href={p.affiliateUrl} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
