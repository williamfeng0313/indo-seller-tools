import Link from "next/link";
import {Details,PageShell} from "@/components/PageShell";

export const metadata={
  title:"Pricing | Indo Seller Tools",
  description:"Compare free seller calculators with IndoSeller Pro. A US$9.99 pass adds 30 days of online access with no automatic renewal.",
  alternates:{canonical:"https://indosellertools.com/pricing"}
};

export default function Pricing(){
  return <PageShell title="Indo Seller Tools pricing" summary="Estimate marketplace fees, check margins and plan promotions in rupiah. Compare the free tools with a 30-day IndoSeller Pro pass.">
    <div className="mb-6 grid gap-4 sm:grid-cols-2">
      <section className="flex flex-col rounded-3xl border border-emerald-900/10 bg-white p-6">
        <h2 className="text-xl font-bold">Free</h2>
        <p className="my-4 text-4xl font-bold">US$0</p>
        <ul className="mb-6 list-disc space-y-3 pl-5 leading-6">
          <li>Unlimited use of the standard calculators</li>
          <li>3 AI tips per day per guest IP address</li>
          <li>10 AI tips per day with a verified account</li>
        </ul>
        <Link className="mt-auto rounded-xl bg-emerald-800 px-4 py-3 text-center font-bold text-white" href="/tools/ai-seller-advisor">Try the free advisor →</Link>
      </section>
      <section className="rounded-3xl bg-[#073f33] p-6 text-white">
        <h2 className="text-xl font-bold">IndoSeller Pro</h2>
        <p className="my-4"><strong className="text-4xl">US$9.99</strong> / 30 days</p>
        <p className="font-semibold text-emerald-100">One payment. No automatic renewal.</p>
        <ul className="my-5 list-disc space-y-2 pl-5 leading-6">
          <li>Compare up to 100 SKUs per batch</li>
          <li>Filter losses and estimate break-even ad budgets</li>
          <li>Export results as CSV</li>
          <li>50 AI tips per day in English or Indonesian</li>
        </ul>
        <p className="rounded-xl bg-white/10 p-3 text-sm"><Link href="/tools/ai-seller-advisor#account">Sign in to check availability and buy a pass →</Link></p>
      </section>
    </div>
    <Details>
      <h2>How access works</h2>
      <p>Sign in with a verified email before checkout. Paddle will show the final total, including applicable taxes, before payment. After payment confirmation, Pro tools appear in your <Link href="/tools/ai-seller-advisor#account">Advisor account</Link>. Nothing is shipped.</p>
      <p>Each purchase adds 30 days to your remaining time. If your pass has expired, a new pass starts at payment confirmation. When access ends, your account returns to the free plan. Daily AI allowances reset at 07:00 WIB. Cached tips count toward the daily limit.</p>
      <h2>What if I change my mind?</h2>
      <p>You can request a refund within 14 days of each purchase. Read the <Link href="/refund-policy">refund policy</Link>, <Link href="/terms">terms of service</Link> and <Link href="/privacy-policy">privacy policy</Link>.</p>
    </Details>
  </PageShell>
}
