import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "How Much Does TikTok Shop Take From Sellers? Count the Full Cost",
  description: "TikTok Shop seller cost is more than one fee. Learn how to combine the rate from your seller dashboard with affiliate, ads, discounts, shipping support, and product cost.",
  alternates: { canonical: "https://www.indosellertools.com/blog/how-much-does-tiktok-shop-charge-sellers" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="TikTok Shop seller costs"
    title="How Much Does TikTok Shop Take From Sellers? Count the Full Cost"
    intro="There is no useful single answer if the seller also uses affiliate creators, paid ads, vouchers, or shipping support. The amount that matters is the total seller-funded cost stack for the order."
    quickAnswer="Take the marketplace fee shown in your own seller dashboard, then add the costs you choose to fund: affiliate commission, ads, discounts, shipping support, packaging, and other variable costs. Subtract the full stack from net sales to see real seller profit."
    sections={[
      { heading: "Separate platform cost from seller decisions", bullets: ["Marketplace fee or seller fee shown by the platform", "Affiliate commission selected for creators", "Advertising spend", "Seller-funded voucher or discount", "Shipping subsidy", "Packaging and handling", "Product cost"] },
      { heading: "Why a single fee percentage is incomplete", paragraphs: ["Two sellers with the same platform fee can have very different net profit if one also pays a high creator commission or needs more ad spend per order. That is why this site uses seller-entered rates instead of presenting one fee as universal." ] },
      { heading: "Example scenario", example: ["Selling price: Rp150,000", "Product cost: Rp60,000", "Platform fee entered by seller: Rp7,500", "Affiliate payout: Rp15,000", "Ads and other seller costs: Rp22,500", "Net profit: Rp45,000"], paragraphs: ["The percentages in this scenario are examples only. Replace them with the rate and costs that actually apply to your account." ] },
      { heading: "Use break-even instead of guessing", paragraphs: ["Once the base case is calculated, test how much additional affiliate commission, ad spend, or discount can be added before profit reaches zero. That boundary is more actionable than a generic list of fees." ] },
    ]}
    links={[
      { title: "TikTok Shop Profit Calculator", description: "Combine platform fee, affiliate, ads, discounts, shipping, and product cost in one model.", href: "/tools/tiktok-profit-calculator" },
      { title: "TikTok Affiliate Impact", description: "Isolate creator payout and calculate the affiliate ceiling before break-even.", href: "/tools/tiktok-affiliate-calculator" },
    ]}
    faqs={[
      { question: "What TikTok Shop fee rate should I use?", answer: "Use the current rate shown for your seller account, category, and relevant program. Marketplace rates can vary and change." },
      { question: "Does the marketplace fee include affiliate commission?", answer: "For profitability analysis, keep them as separate inputs unless your own settlement statement combines them. That makes it easier to see which decision is consuming margin." },
      { question: "Why not publish one automatic fee table?", answer: "A universal table can become wrong for a specific category, program, or seller account. The calculators instead make the rate an explicit seller input and focus on decision boundaries." },
    ]}
  />;
}
