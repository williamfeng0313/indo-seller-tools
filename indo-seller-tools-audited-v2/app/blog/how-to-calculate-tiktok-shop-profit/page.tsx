import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "How to Calculate TikTok Shop Profit After Affiliate, Ads & Fees",
  description: "Calculate TikTok Shop profit after product cost, platform fee, affiliate commission, ads, discount, shipping support, and other seller costs.",
  alternates: { canonical: "https://www.indosellertools.com/blog/how-to-calculate-tiktok-shop-profit" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="TikTok Shop profitability"
    title="How to Calculate TikTok Shop Profit After Affiliate, Ads & Fees"
    intro="Sales volume can hide weak unit economics. The useful calculation starts with what the seller keeps after every cost required to create and fulfill the order."
    quickAnswer="Subtract product cost, the fee rate shown in your seller dashboard, affiliate commission, ads, seller-funded discounts, shipping support, packaging, and other variable costs from net sales. Then calculate margin and the break-even boundary."
    sections={[
      { heading: "Build the complete cost stack", bullets: ["Product cost", "TikTok Shop fee entered by the seller", "Affiliate / creator commission", "Ads attributed to the order", "Seller-funded discount or voucher", "Packaging", "Seller-funded shipping subsidy", "Other variable costs"] },
      { heading: "Core formulas", formula: ["Platform fee = selling price × entered fee rate", "Affiliate payout = selling price × entered affiliate rate", "Net profit = net sales − all entered costs", "Margin = net profit ÷ net sales", "Break-even affiliate rate = remaining contribution before affiliate ÷ selling price"] },
      { heading: "Example scenario", example: ["Selling price: Rp150,000", "Product cost: Rp60,000", "Platform fee entered: Rp7,500", "Affiliate payout: Rp15,000", "Other seller costs: Rp22,500", "Net profit: Rp45,000", "Margin: 30%"], paragraphs: ["The example uses assumed inputs for teaching. Replace each rate and cost with the numbers that apply to your seller account and campaign." ] },
      { heading: "Stress-test before increasing affiliate or ads", paragraphs: ["The question is not only whether the current setup is profitable. Test what happens if the affiliate rate rises, ads cost more per order, or a larger discount is required. If a small change wipes out profit, the SKU has little decision buffer." ] },
    ]}
    links={[
      { title: "TikTok Shop Profit Calculator", description: "Calculate profit, margin, ROI, break-even price, cost buffer, and affiliate ceiling.", href: "/tools/tiktok-profit-calculator" },
      { title: "TikTok Affiliate Impact", description: "Isolate creator commission and see how much room remains before break-even.", href: "/tools/tiktok-affiliate-calculator" },
    ]}
    faqs={[
      { question: "What TikTok Shop fee should I enter?", answer: "Use the fee rate that is actually shown for your seller account, category, and program. The calculator does not assume one universal rate." },
      { question: "Does affiliate commission count as a selling cost?", answer: "Yes for profitability analysis. If a creator receives a percentage of the sale, that payout reduces the seller's remaining contribution." },
      { question: "Why can sales rise while profit falls?", answer: "If the additional orders require a higher affiliate rate, more ad spend, deeper discounts, or higher fulfillment costs, incremental revenue can carry lower or negative profit." },
    ]}
  />;
}
