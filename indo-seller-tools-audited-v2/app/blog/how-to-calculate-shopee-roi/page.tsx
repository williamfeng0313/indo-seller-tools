import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "How to Calculate Shopee ROI Without Mixing It Up With Margin",
  description: "Learn the difference between Shopee profit margin, ROI, and ad ROAS, with formulas and a practical seller example.",
  alternates: { canonical: "https://www.indosellertools.com/blog/how-to-calculate-shopee-roi" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="Shopee metrics"
    title="How to Calculate Shopee ROI Without Mixing It Up With Margin"
    intro="ROI, margin, and ROAS answer different questions. Using the wrong denominator can make a campaign or product look better than it really is."
    quickAnswer="For a simple order model, ROI can be calculated as net profit divided by the total cost invested in that order. Margin is net profit divided by revenue. ROAS is revenue attributed to ads divided by ad spend."
    sections={[
      { heading: "Three different metrics", formula: ["ROI = net profit ÷ total entered cost × 100", "Profit margin = net profit ÷ revenue × 100", "ROAS = attributed revenue ÷ ad spend"], paragraphs: ["A product can have a high ROAS but weak profit if product cost, fees, affiliate commission, or discounts consume the revenue." ] },
      { heading: "Example", example: ["Revenue: Rp150,000", "Total entered order cost: Rp100,000", "Net profit: Rp50,000", "ROI: 50%", "Profit margin: 33.3%"], paragraphs: ["If Rp20,000 of the cost was ad spend and the full Rp150,000 revenue was attributed to those ads, ROAS would be 7.5×. That does not mean the seller earned 7.5× profit." ] },
      { heading: "What belongs in total cost?", bullets: ["Product cost", "Marketplace fee", "Affiliate commission", "Seller-funded shipping and packaging", "Discount or voucher cost", "Advertising cost", "Other variable costs tied to the order"] },
    ]}
    links={[
      { title: "Shopee Calculator", description: "See net profit, margin, ROI, break-even price, and cost buffer in one model.", href: "/tools/shopee-fee-calculator" },
      { title: "Shopee Ads ROI", description: "Separate ad ROAS from actual profit after ads and product costs.", href: "/tools/shopee-ads-roi-calculator" },
    ]}
    faqs={[
      { question: "Is ROI the same as margin?", answer: "No. ROI divides profit by cost; margin divides profit by revenue." },
      { question: "Is ROAS the same as ROI?", answer: "No. ROAS measures attributed revenue against ad spend and does not automatically include the other costs needed to generate the order." },
      { question: "What is a good Shopee ROI?", answer: "There is no universal threshold. Compare the result with your required return on inventory, operating cost, risk, and alternative uses of capital." },
    ]}
  />;
}
