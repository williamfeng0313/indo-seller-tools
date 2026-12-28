import Link from "next/link";
import {Details,PageShell} from "@/components/PageShell";

export const metadata={
  title:"Refund Policy | Indo Seller Tools",
  description:"How to request a refund for a 30-day IndoSeller Pro pass within 14 days of purchase.",
  alternates:{canonical:"https://indosellertools.com/refund-policy"}
};

export default function Refunds(){
  return <PageShell title="Refund policy" summary="You can request a refund for an IndoSeller Pro pass within 14 days of purchase. Each purchase has its own 14-day window, even when passes are stacked.">
    <Details>
      <h2>How to request a refund</h2>
      <ol className="list-decimal space-y-3 pl-5">
        <li>Find your Paddle receipt for the purchase you want refunded.</li>
        <li>Open <a href="https://paddle.net/">Paddle buyer support</a> and locate the transaction using the email used at checkout.</li>
        <li>Choose the order and request a refund. If you need help finding your order, <Link href="/contact">contact Indo Seller Tools</Link> with the transaction reference. Never send passwords or full payment card details.</li>
      </ol>
      <h2>What happens next</h2>
      <p>Paddle reviews refund requests and processes approved refunds. A request does not guarantee approval. The time it takes for funds to appear depends on the payment provider. After a full refund, the 30 days associated with that order are removed and the remaining access period is recalculated.</p>
      <p>Passes do not renew automatically. If you simply want to stop, let the pass expire. No further payment will be taken.</p>
      <h2>Test transactions and statutory rights</h2>
      <p>Public sales have not opened. Test transactions do not move money and have no payment to refund. This policy applies to real purchases once available. It does not limit any mandatory consumer rights, including applicable withdrawal rights.</p>
      <p><Link href="/pricing">View pricing</Link> · <Link href="/terms">Terms of service</Link> · <a href="https://www.paddle.com/legal/buyer-terms">Paddle buyer terms</a></p>
    </Details>
  </PageShell>
}
