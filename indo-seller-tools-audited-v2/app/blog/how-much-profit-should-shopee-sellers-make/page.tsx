import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "How Much Profit Should Shopee Sellers Make? A Better Framework",
  description: "There is no universal healthy Shopee margin. Learn how to set a minimum acceptable margin from your own costs, returns, ads, and cash-flow risk.",
  alternates: { canonical: "https://www.indosellertools.com/blog/how-much-profit-should-shopee-sellers-make" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="Shopee profitability"
    title="How Much Profit Should Shopee Sellers Make?"
    intro="A fixed target such as 10%, 20%, or 30% sounds convenient, but it ignores category economics, working capital, return risk, ads, affiliate commission, and how much of the seller's cost base is missing from the calculation."
    quickAnswer="Do not copy a universal margin benchmark. First calculate net profit after every seller-funded cost. Then decide the minimum margin your business needs to absorb volatility and still justify the capital and work involved."
    sections={[
      {
        heading: "Start with net profit, not gross margin",
        paragraphs: ["Gross margin can hide marketplace fees and promotional costs. A seller needs an order-level view that includes the costs actually paid to acquire, fulfill, and support the sale."],
        bullets: ["Product cost", "Marketplace fee entered from your seller dashboard", "Affiliate or creator commission", "Seller-funded discount or voucher", "Ads attributed to the order", "Packaging and seller-funded shipping", "Other variable order costs"],
      },
      {
        heading: "The margin target is a business constraint",
        paragraphs: ["The right minimum margin depends on what can still go wrong after the order is placed. A store with volatile ad costs, failed deliveries, returns, or slow-moving inventory may need more buffer than a store with predictable repeat orders."],
        bullets: ["How much cash is tied up in inventory?", "How often do refunds, failed deliveries, or claims create unrecovered cost?", "How much can ad or affiliate cost rise before the product breaks even?", "Does the margin still cover fixed operating costs after order-level profit is calculated?"],
      },
      {
        heading: "Use a break-even boundary",
        formula: ["Net profit = net sales − all entered variable costs", "Profit margin = net profit ÷ net sales", "Cost buffer = current profit", "Break-even selling price = the minimum price that makes profit equal to zero under the same assumptions"],
        paragraphs: ["The useful number is not whether a margin looks 'healthy' in isolation. The useful number is how far your current economics sit from break-even and whether that buffer is large enough for the risks you actually experience."],
      },
      {
        heading: "Example scenario",
        example: ["Selling price: Rp150,000", "Product cost: Rp60,000", "Marketplace and promotion costs entered by seller: Rp35,000", "Other order costs: Rp10,000", "Net profit: Rp45,000", "Net margin: 30%"],
        paragraphs: ["The 30% result is only the output of these assumptions. It is not proof that 30% is a universal target. Change the affiliate rate, discount, ad cost, or failed-order loss and the required buffer changes too."],
      },
    ]}
    links={[
      { title: "Shopee Calculator", description: "Calculate profit, margin, break-even price, cost buffer, and fee stress scenarios.", href: "/tools/shopee-fee-calculator" },
      { title: "Marketplace Profit Analyzer", description: "Move from one-order economics to a period-level profit view with failed orders and ads.", href: "/tools/marketplace-profit-analyzer" },
    ]}
    faqs={[
      { question: "What is a good Shopee profit margin?", answer: "There is no single margin that is correct for every seller. The minimum acceptable margin should be set after your own product, platform, promotion, fulfillment, and risk costs are included." },
      { question: "Is a positive margin enough?", answer: "Not necessarily. A positive order margin may still be too small to cover fixed operating costs, returns, inventory risk, or capital requirements." },
      { question: "Should I increase sales if the product is profitable?", answer: "Only after checking whether the economics remain profitable at the higher ad spend, affiliate commission, discount level, and operational load required to scale." },
    ]}
  />;
}
