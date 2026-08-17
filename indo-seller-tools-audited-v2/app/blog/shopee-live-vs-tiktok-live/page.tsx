import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "Shopee Live vs TikTok Live: Compare Session Profit",
  description: "Compare Shopee Live and TikTok Live at session level using revenue, completed orders, product cost, fees, affiliate, ads, host costs, and break-even revenue.",
  alternates: { canonical: "https://www.indosellertools.com/blog/shopee-live-vs-tiktok-live" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="Live-selling economics"
    title="Shopee Live vs TikTok Live: Compare Session Profit"
    intro="A live session is not just a product order with another fee. It can have host, crew, production, ad, affiliate, and promotion costs that should be measured across the whole session."
    quickAnswer="Compare the two channels at session level. Track completed-order revenue, completed orders, cost of goods, platform and affiliate rates, live ads, host or crew cost, shipping support, and other session costs. Then compare session profit, profit per completed order, ROI, and break-even live revenue."
    sections={[
      { heading: "Use session-level P&L", bullets: ["Completed-order revenue", "Completed orders", "Cost of goods for completed orders", "Platform percentage cost", "Affiliate percentage cost", "Live ads", "Host / crew / production cost", "Seller-funded shipping and other session costs"] },
      { heading: "Key session metrics", formula: ["Session profit = completed revenue − all session costs", "Profit per completed order = session profit ÷ completed orders", "Session ROI = session profit ÷ session cost", "Break-even live revenue = fixed session costs ÷ contribution rate before fixed live costs"] },
      { heading: "Compare like with like", paragraphs: ["If one live session runs longer, uses more ads, or has a different product mix, a simple revenue comparison is misleading. Normalize by completed orders, profit per order, or cost per profitable session." ] },
      { heading: "The winner can change by SKU and format", paragraphs: ["A live channel should be judged from your own session data. Avoid assuming one platform is categorically better; compare the economics of the format and products you actually run." ] },
    ]}
    links={[
      { title: "Shopee Live Profit", description: "Calculate session profit, profit per order, ROI, and break-even live revenue.", href: "/tools/shopee-live-profit-calculator" },
      { title: "TikTok Live Profit", description: "Run the same session-level model for TikTok Live.", href: "/tools/tiktok-live-profit-calculator" },
    ]}
    faqs={[
      { question: "Should I compare live channels by GMV?", answer: "GMV alone does not include the cost required to create the session. Compare profit after host, ads, affiliate, platform, product, and fulfillment costs." },
      { question: "What is profit per completed order?", answer: "It is session profit divided by completed orders. It helps compare sessions of different size without looking at revenue alone." },
      { question: "Which live platform is better?", answer: "The answer depends on your own session economics, product mix, acquisition cost, and conversion. Use the same measurement framework for both." },
    ]}
  />;
}
