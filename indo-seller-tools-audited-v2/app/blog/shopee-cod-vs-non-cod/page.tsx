import type { Metadata } from "next";
import GuideLayout from "../GuideLayout";

export const metadata: Metadata = {
  title: "Shopee COD vs Prepaid: Compare Profit Risk, Not Assumptions",
  description: "Compare COD and prepaid orders using successful-order profit, failed-delivery loss, cash-flow risk, and your own operational data.",
  alternates: { canonical: "https://www.indosellertools.com/blog/shopee-cod-vs-non-cod" },
};

export default function Page() {
  return <GuideLayout
    eyebrow="Shopee COD economics"
    title="Shopee COD vs Prepaid: Compare Profit Risk, Not Assumptions"
    intro="COD is not automatically better or worse for a seller. The decision depends on your conversion gain, failed-delivery rate, unrecovered cost per failure, cash-flow timing, and profit on successful orders."
    quickAnswer="Compare the expected profit of a COD order attempt with the profit of a prepaid order. Use your own failed-delivery rate and unrecovered loss rather than assuming a universal COD penalty."
    sections={[
      { heading: "Model successful and failed COD orders separately", formula: ["Profit if COD succeeds = selling price − all costs on a delivered order", "Expected COD profit per attempt = success rate × successful profit − failure rate × failed-order loss"], paragraphs: ["A failed order may not lose the full product cost if inventory is returned, but it can still create unrecovered shipping, packaging, handling, or delay cost. Enter only what you actually lose." ] },
      { heading: "Compare the break-even failed-order rate", paragraphs: ["The break-even failed-order rate is the point where expected COD profit becomes zero under the assumptions entered. It gives you a boundary to compare against historical operations." ] },
      { heading: "Also check non-financial constraints", bullets: ["Cash conversion cycle", "Inventory tied up during delivery and return", "Customer-service workload", "Operational capacity for return-to-sender cases", "Whether COD changes conversion enough to justify the additional risk"] },
      { heading: "Example scenario", example: ["Profit on a delivered COD order: Rp30,000", "Unrecovered loss on a failed COD order: Rp20,000", "Estimated failure rate: 10%", "Expected profit per attempt = 90% × Rp30,000 − 10% × Rp20,000 = Rp25,000"], paragraphs: ["This example is a scenario, not a claim about Shopee-wide failure rates or COD fees." ] },
    ]}
    links={[
      { title: "Shopee COD Profit Risk", description: "Model failed-order risk and calculate the break-even failed-delivery rate.", href: "/tools/shopee-cod-calculator" },
      { title: "Shopee Calculator", description: "Calculate the economics of the successfully delivered order first.", href: "/tools/shopee-fee-calculator" },
    ]}
    faqs={[
      { question: "Does this calculator assume a Shopee COD fee?", answer: "No. Enter the seller-funded successful-order costs and failed-order loss that apply to your own operation." },
      { question: "When is COD worth testing?", answer: "When the expected incremental profit from additional converted orders exceeds the additional failed-order, cash-flow, and operational cost under your own data." },
      { question: "What data should I track?", answer: "At minimum: COD attempts, successful deliveries, failed or refused deliveries, unrecovered cost per failure, and profit on successful COD orders." },
    ]}
  />;
}
