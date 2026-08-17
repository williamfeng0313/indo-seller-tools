import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "TikTok Affiliate Commission Explained for Sellers",
  description: "Understand TikTok affiliate commission from the seller side: creator payout, profit impact, break-even commission, and how to test a campaign before scaling.",
  alternates: { canonical: "https://www.indosellertools.com/blog/tiktok-affiliate-commission-explained" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="TikTok affiliate"
    title="TikTok Affiliate Commission Explained for Sellers"
    intro="A higher creator commission can improve campaign attractiveness, but it also transfers more of each sale away from the seller. The right question is not 'what rate is typical?' but 'what rate can this SKU afford?'"
    quickAnswer="Calculate creator payout as selling price multiplied by your chosen affiliate rate. Then subtract product cost, platform fee, and every other seller-funded cost. The commission rate at which profit reaches zero is your mathematical break-even ceiling, not a recommended commission."
    sections={[
      { heading: "Creator payout and seller profit are linked", formula: ["Creator payout = selling price × affiliate rate", "Seller profit = selling price − product cost − platform fee − other seller costs − creator payout"], paragraphs: ["A commission rate cannot be judged in isolation because two products with the same selling price can have completely different product cost and promotion economics." ] },
      { heading: "Calculate the break-even commission", formula: ["Break-even affiliate rate = (selling price − non-affiliate costs) ÷ selling price"], paragraphs: ["If your planned commission is close to that ceiling, there is little room for extra discount, ad cost, returns, or fulfillment variance." ] },
      { heading: "Test commission as a scenario", bullets: ["Current commission", "A higher commission offered to recruit creators", "A lower commission for products with thin contribution", "Commission plus ad spend", "Commission plus seller-funded voucher"] },
      { heading: "Do not optimize for orders alone", paragraphs: ["An affiliate campaign should be evaluated on incremental profitable sales. More creator-driven orders are not automatically better if the additional payout pushes the SKU close to or below break-even." ] },
    ]}
    links={[
      { title: "TikTok Affiliate Impact", description: "Calculate creator payout, seller profit, margin, and the commission ceiling before break-even.", href: "/tools/tiktok-affiliate-calculator" },
      { title: "TikTok Shop Profit Calculator", description: "Combine affiliate commission with platform fee, ads, discount, shipping, and other costs.", href: "/tools/tiktok-profit-calculator" },
    ]}
    faqs={[
      { question: "What is the normal TikTok affiliate commission?", answer: "This guide does not use a universal market rate. The sustainable commission depends on your own SKU economics and the rate you choose for the campaign." },
      { question: "How do I know the maximum commission I can afford?", answer: "Calculate the rate at which selling price equals all non-affiliate costs plus creator payout. That is the mathematical break-even ceiling under the entered assumptions." },
      { question: "Should I always offer the highest commission below break-even?", answer: "No. Break-even is a boundary, not a target. You still need enough profit to cover business overhead, risk, and capital." },
    ]}
  />;
}
