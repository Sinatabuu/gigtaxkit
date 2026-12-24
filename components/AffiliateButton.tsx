export default function AffiliateButton({ href, label = "Check price" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener"
      className="inline-block rounded-lg bg-[#2B27AB] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
    >
      {label}
    </a>
  );
}
