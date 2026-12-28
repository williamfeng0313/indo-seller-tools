import Directory from "@/components/Directory";
import DiscountLimit from "./DiscountLimit";
import Link from "next/link";

export const metadata = {
  title: "Indo Seller Tools | Shopee & TikTok Shop Calculators",
  description:
    "IndoSellerTools helps Indonesian sellers calculate Shopee and TikTok Shop fees, compare profit margins and plan discounts in rupiah.",
  alternates: {
    canonical: "https://indosellertools.com",
    languages: {
      en: "https://indosellertools.com",
      id: "https://indosellertools.com/id",
    },
  },
};
export default function Home() {
  return (
   <>
    

    <main className="min-h-screen bg-white text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebSite",
        name: "Indo Seller Tools", alternateName: ["IndoSellerTools", "indosellertools.com"], url: "https://indosellertools.com/", inLanguage: ["en", "id"]
      }) }} />
    <Directory />
    <div className="px-5"><DiscountLimit /></div>
    <section className="max-w-6xl mx-auto px-6 py-8">

       <h2 className="text-4xl font-bold">
         Latest Ecommerce Guides
       </h2>

       <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6
        mt-10
        ">
      
      <Link
      href="/blog/how-much-profit-should-shopee-sellers-make"
      className="border rounded-2xl p-6 hover:shadow-lg"
     >
      <h3 className="text-xl font-semibold">
        How Much Profit Should Shopee Sellers Make?
      </h3>

      <p className="mt-3 text-gray-600">
        Learn the ideal profit margin and ROI targets for Shopee sellers.
      </p>
     </Link>

     <Link
      href="/blog/how-to-price-products-on-shopee"
      className="border rounded-2xl p-6 hover:shadow-lg"
     >
      <h3 className="text-xl font-semibold">
        How To Price Products On Shopee
      </h3>

      <p className="mt-3 text-gray-600">
        Discover pricing strategies that improve margins.
      </p>
      </Link>
      
      <Link
      href="/blog/shopee-cod-vs-non-cod"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
        Shopee COD vs Non-COD
      </h3>

      <p className="mt-3 text-gray-600">
        Compare COD and prepaid orders for Indonesian sellers.
      </p>
    </Link>

    <Link
      href="/blog/how-to-calculate-shopee-roi"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
       How to calculate Shopee roi
      </h3>

      <p className="mt-3 text-gray-600">
       Learn the Shopee ROI formula and discover how profitable sellers evaluate ecommerce performance.
      </p>
    </Link>

    <Link
      href="/blog/why-tiktok-sellers-lose-money"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
       Why Tiktok sellers lose money
      </h3>

      <p className="mt-3 text-gray-600">
      Learn why many TikTok Shop sellers struggle with profit despite high sales volume.
      </p>
    </Link>

    <Link
      href="/blog/shopee-vs-tiktok-shop"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
        Shopee vs Tiktok shop
      </h3>

      <p className="mt-3 text-gray-600">
      Compare traffic, profit margins and growth opportunities across both platforms.
      </p>
    </Link>

    <Link
      href="/blog/how-to-calculate-tiktok-shop-profit"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
       How to calculate Tiktok shop profit
      </h3>

      <p className="mt-3 text-gray-600">
       Understand TikTok Shop profit calculations including fees, commissions, shipping and advertising costs.
      </p>
    </Link>

    <Link
      href="/blog/tiktok-affiliate-commission-explained"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
       TikTok Affiliate Commission Explained
      </h3>

      <p className="mt-3 text-gray-600">
       Learn how TikTok affiliate commissions work and how they affect seller profitability.
      </p>
    </Link>

    <Link
      href="/blog/how-much-does-tiktok-shop-charge-sellers"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
       How Much Does TikTok Shop Charge Sellers?
      </h3>

      <p className="mt-3 text-gray-600">
       Understand TikTok Shop fees, commissions and seller costs before launching your products.
      </p>
    </Link>

    <Link
      href="/blog/shopee-live-vs-tiktok-live"
      className="border rounded-2xl p-6 hover:shadow-lg"
    >
      <h3 className="text-xl font-semibold">
       Shopee Live vs TikTok Live
      </h3>

      <p className="mt-3 text-gray-600">
      Compare Shopee Live and TikTok Live to find the best channel for sales and customer engagement.
      </p>
    </Link>

     </div>

    </section>

    <footer className="mt-24 border-t">
    <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-500 flex gap-4 flex-wrap justify-between">
    <div>
      © 2026 Indo Seller Tools (IndoSellerTools)
    </div>

    <div className="flex gap-4 flex-wrap">
      <Link href="/about" className="hover:text-black">
        About
      </Link>
      <Link href="/contact" className="hover:text-black">
        Contact
      </Link>
      <Link href="/privacy-policy" className="hover:text-black">
        Privacy Policy
      </Link>
    </div>
  </div>
  </footer>
    </main>
    </>
  );
}
