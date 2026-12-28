import Link from "next/link";
import {Details,PageShell} from "@/components/PageShell";

export const metadata={
  title:"Terms of Service | Indo Seller Tools",
  description:"Terms for Indo Seller Tools calculators, AI Seller Advisor and the 30-day IndoSeller Pro pass.",
  alternates:{canonical:"https://indosellertools.com/terms"}
};

export default function Terms(){
  return <PageShell title="Terms of service" summary="These terms cover the web tools provided under the Indo Seller Tools brand at indosellertools.com, including IndoSeller Pro.">
    <Details>
      <h2>Using the service</h2>
      <p>Use our calculators and reporting tools to evaluate your own listings and business decisions. You may use your exported reports for your business. Only enter information you have permission to use. Do not submit customer identifiers, share account credentials, bypass usage limits or disrupt the service.</p>
      <h2>Accounts and estimates</h2>
      <p>Standard calculators work without registration. Verify your email for account features and keep your password secure. Contact us if you suspect unauthorized access. Our <Link href="/privacy-policy">privacy policy</Link> explains how we handle information.</p>
      <p>Calculations depend on your inputs. Example fees may differ from your marketplace agreement. AI suggestions can be inaccurate. Check your settlement statements and marketplace rules before changing prices or ad spending. We do not guarantee sales or profit.</p>
      <h2>Pro access and payment</h2>
      <p>Pro is currently in testing. No real purchases are available. When sales open, Paddle will act as the merchant of record for checkout and payment under its <a href="https://www.paddle.com/legal/buyer-terms">buyer terms</a>. You will see the final total before paying.</p>
      <p>A US$9.99 pass gives the verified account 30 days of online Pro access after payment confirmation. Further purchases extend active time by 30 days each. There is no automatic renewal or cancellation step. After expiry you retain free access. See <Link href="/pricing">pricing and included features</Link>.</p>
      <h2>Refunds and support</h2>
      <p>You may request a refund within 14 days of each purchase under our <Link href="/refund-policy">refund policy</Link>. Nothing in these terms limits rights that cannot be excluded under applicable law.</p>
      <p>For account, access or product questions, <Link href="/contact">contact Indo Seller Tools</Link>.</p>
    </Details>
  </PageShell>
}
