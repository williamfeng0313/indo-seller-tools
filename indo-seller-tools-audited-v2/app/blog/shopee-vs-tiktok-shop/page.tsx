import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "Shopee vs TikTok Shop for Sellers: Compare Unit Economics",
  description: "Compare Shopee and TikTok Shop using the same product assumptions: fee rate, affiliate, ads, discounts, fulfillment, profit, and break-even price.",
  alternates: { canonical: "https://www.indosellertools.com/blog/shopee-vs-tiktok-shop" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="Marketplace comparison"
    title="Shopee vs TikTok Shop for Sellers: Compare Unit Economics"
    intro="Platform debates often start with traffic or popularity. A seller decision should start with a controlled comparison: what happens to the same product after each platform's actual seller costs and the promotion strategy you plan to use?"
    quickAnswer="Do not choose a platform from a generic winner list. Run the same SKU through both scenarios using your actual fee rate, affiliate plan, ads, discounts, and fulfillment costs. Compare net profit, margin, break-even price, and the amount of extra cost each scenario can absorb."
    sections={[
      { heading: "Keep the product assumptions constant", bullets: ["Same product cost", "Same base selling price when testing", "Same packaging and fulfillment assumptions", "Then change only platform-specific fee, affiliate, ad, or promotion assumptions"] },
      { heading: "Compare more than fee percentage", bullets: ["Net profit per completed order", "Profit margin", "Break-even selling price", "Affiliate or creator payout", "Ads required to create the order", "Seller-funded discount", "Failed-order or return loss if material"] },
      { heading: "Separate acquisition model from platform fee", paragraphs: ["If one scenario relies heavily on affiliate or paid ads and the other relies on different acquisition channels, the acquisition cost may matter more than the headline platform fee. Model the full route to the order." ] },
      { heading: "Run a stress test", paragraphs: ["After comparing the base case, increase the major variable cost in each scenario. A platform setup with slightly lower current profit but much larger buffer may be safer than one sitting close to break-even." ] },
    ]}
    links={[
      { title: "Marketplace Fee Comparison", description: "Compare the same product across Shopee, TikTok Shop, Tokopedia, and Lazada using your own rates.", href: "/tools/marketplace-fee-comparison" },
      { title: "Marketplace Profit Analyzer", description: "Validate the winner with period-level orders, failed orders, and ad spend.", href: "/tools/marketplace-profit-analyzer" },
    ]}
    faqs={[
      { question: "Which platform is more profitable?", answer: "There is no universal answer. Profitability depends on your SKU, actual seller rate, promotion strategy, customer-acquisition cost, and fulfillment economics." },
      { question: "Should I compare only marketplace fees?", answer: "No. Affiliate commission, ads, seller-funded discounts, shipping support, and operational loss can outweigh a small difference in platform fee." },
      { question: "Can I sell on both?", answer: "You can model both separately. The important step is to avoid assuming that the same price and promotion structure produces the same contribution on each platform." },
    ]}
  />;
}
