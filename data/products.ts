export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: string;      // TODO: verify current pricing before launch
  bestFor: string;
  pros: string[];
  affiliateUrl: string; // TODO: paste your CJ/ShareASale link after approval
};

export const products: Product[] = [
  {
    id: "freetaxusa",
    name: "FreeTaxUSA",
    tagline: "Free federal filing, even with self-employment income",
    price: "Federal $0 · State ~$15",
    bestFor: "Budget filers with 1099 income",
    pros: ["Free federal Schedule C", "Handles 1099-NEC & 1099-K", "90-day cookie (best tracking window)"],
    affiliateUrl: "#", // via CJ
  },
  {
    id: "turbotax",
    name: "TurboTax Self-Employed",
    tagline: "The most guided experience for gig workers",
    price: "from ~$129",
    bestFor: "First-time filers who want hand-holding",
    pros: ["Best interview-style UX", "Gig-worker expense finder", "Strong brand trust"],
    affiliateUrl: "#", // via CJ
  },
  {
    id: "taxslayer",
    name: "TaxSlayer Self-Employed",
    tagline: "Cheapest paid option for Schedule C",
    price: "~$47",
    bestFor: "Confident filers who want value",
    pros: ["Low flat price", "Full Schedule C support", "Priority US-based support"],
    affiliateUrl: "#", // via ShareASale
  },
  {
    id: "hrblock",
    name: "H&R Block Online",
    tagline: "Software plus optional in-person help",
    price: "from ~$85",
    bestFor: "People who want a human backup",
    pros: ["Physical offices if stuck", "Solid self-employment tier", "Frequent discounts"],
    affiliateUrl: "#", // via FlexOffers
  },
];
