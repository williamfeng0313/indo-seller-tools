import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "How to Price Products on Shopee Without Guessing",
  description: "Build a Shopee selling price from product cost, seller-funded costs, percentage fees, and target profit instead of copying a competitor price.",
  alternates: { canonical: "https://www.indosellertools.com/blog/how-to-price-products-on-shopee" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="Shopee pricing"
    title="How to Price Products on Shopee Without Guessing"
    intro="Competitor prices tell you what the market displays. They do not tell you whether that price works with your own cost structure. Start from unit economics, then use market prices as a constraint."
    quickAnswer="Calculate the price required to cover fixed order costs, percentage deductions, and the profit you want. If that required price is not competitive, fix the economics instead of hiding the problem with a lower margin."
    sections={[
      {
        heading: "Separate fixed and percentage costs",
        bullets: ["Fixed per-order costs: product cost, packaging, seller-funded shipping, fixed handling", "Percentage costs: marketplace fee, affiliate commission, seller-funded percentage discount", "Target: either a rupiah profit amount or a margin percentage"],
        paragraphs: ["Percentage deductions make simple cost-plus pricing inaccurate because the fee itself changes as the selling price changes."],
      },
      {
        heading: "Pricing formula",
        formula: ["Price for target profit = (fixed costs + target profit) ÷ (1 − total percentage deductions)", "Price for target margin = fixed costs ÷ (1 − total percentage deductions − target margin)"],
        paragraphs: ["Only combine percentages that are applied to the same price base. If a program uses a different base or a capped fee, model it separately."],
      },
      {
        heading: "Example scenario",
        example: ["Fixed order costs: Rp70,000", "Combined percentage deductions: 10%", "Target profit: Rp30,000", "Required price = Rp100,000 ÷ 0.90 = Rp111,111"],
        paragraphs: ["If competing listings sell far below that number, the problem is not the formula. It is a signal to investigate sourcing cost, packaging, promotion structure, product differentiation, or whether the SKU should be sold at all."],
      },
      {
        heading: "Do not copy competitor pricing blindly",
        bullets: ["A competitor may have lower sourcing cost.", "They may be using the SKU as a loss leader.", "They may have different seller-program rates.", "Their displayed price may be supported by a temporary voucher or campaign.", "You cannot see their real net profit from the listing price."],
      },
    ]}
    links={[
      { title: "Selling Price Calculator", description: "Solve for a price from fixed costs, percentage deductions, target profit, or target margin.", href: "/tools/marketplace-price-calculator" },
      { title: "Shopee Calculator", description: "Stress-test an existing Shopee price and see the break-even boundary.", href: "/tools/shopee-fee-calculator" },
    ]}
    faqs={[
      { question: "What profit margin should I use?", answer: "Use a margin that fits your own operating risk and fixed-cost needs. The calculator deliberately does not impose a universal benchmark." },
      { question: "Should I match the cheapest competitor?", answer: "Not unless your economics support it. A competitor's price is market information, not proof that the same price is profitable for you." },
      { question: "When should I recalculate price?", answer: "Recalculate whenever your product cost, applicable marketplace rate, affiliate rate, discount policy, fulfillment cost, or target profit changes." },
    ]}
  />;
}
