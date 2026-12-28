import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - Indo Seller Tools",
  description:
    "Privacy Policy for Indo Seller Tools, a free tool website for online sellers.",
  alternates: {
    canonical: "https://indosellertools.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-black px-6 py-16">
      <article className="max-w-4xl mx-auto">
        <Link href="/" className="text-sm text-gray-500 hover:text-black">
          ← Back to Home
        </Link>

        <h1 className="mt-10 text-4xl md:text-5xl font-bold">
          Privacy Policy
        </h1>

        <p className="mt-6 text-gray-600 leading-8">
          Last updated: December 2026
        </p>

        <p className="mt-8 text-gray-700 leading-8">
          Indo Seller Tools provides free calculators and tools for online
          sellers. This Privacy Policy explains how we collect, use, and protect
          information when you use our website.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Information We Collect</h2>
        <p className="mt-4">During an optional test checkout, Paddle receives your account email and a random purchase reference. We store the account link, transaction reference, payment time and reversal status to calculate test membership access. We do not store card details. Batch profit analysis runs in your browser. We do not upload your SKU rows to Paddle or the AI service.</p><p className="mt-4">Optional accounts use Google Firebase Authentication for email, password, verification and recovery. Sign-in persists in this browser until you sign out or clear site data. Cloudflare processes your IP for guest limits or a verified account ID for member limits. Daily counters use salted hashes and are cleared on the next active UTC day. Verification emails are required once for membership.</p>
        <p className="mt-4">AI Seller Advisor calculates locally. When you request an AI tip, Cloudflare Workers AI receives your language, marketplace, product category and a general business scenario. We do not send your entered amounts to the model. Similar scenarios can reuse a cached tip for a day.</p>

        <p className="mt-4 text-gray-700 leading-8">
          With your permission, we use Google Analytics and Microsoft Clarity cookies to measure visits. Clarity records interactions such as clicks and scrolling for session replays and heatmaps. We mask page text before recording. You can change your choice using Analytics settings at the bottom of the page. Data may include page views, referrers,
          device type, browser type, and general usage information. Standard calculators work without an account. Pro requires a verified account.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Cookies and Advertising</h2>

        <p className="mt-4 text-gray-700 leading-8">
          We may use cookies or similar technologies to understand website usage
          and to display advertisements. Third-party vendors, including Google,
          may use cookies to serve ads based on a user&apos;s prior visits to
          this website or other websites.
        </p>

        <p className="mt-4 text-gray-700 leading-8">
          Google&apos;s use of advertising cookies enables it and its partners to
          serve ads to users based on their visit to this site and/or other sites
          on the internet.
        </p>

        <p className="mt-4 text-gray-700 leading-8">
          Users may opt out of personalized advertising by visiting Google Ads
          Settings.
        </p>

        <h2 className="mt-10 text-2xl font-bold">How We Use Information</h2>

        <p className="mt-4 text-gray-700 leading-8">
          We use information to improve our tools, understand website
          performance, fix issues, and improve user experience.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Third-Party Links</h2>

        <p className="mt-4 text-gray-700 leading-8">
          Our website may contain links to third-party websites. We are not
          responsible for the privacy practices or content of those websites.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Contact</h2>

        <p className="mt-4 text-gray-700 leading-8">
          If you have questions about this Privacy Policy, please contact us at:
          fengwilliam45@gmail.com
        </p>
      </article>
    </main>
  );
}
