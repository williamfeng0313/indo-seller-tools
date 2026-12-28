import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indo Seller Tools - AI Tools for Indonesian Ecommerce Sellers",
  description:
    "Free AI tools for Shopee, TikTok Shop, Tokopedia and Lazada sellers in Indonesia.",

  verification: {
    google: "DJu4CM9sGEbV_G6jnBH45KncnUay2qK9dHZ2cT8UHWs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6279091849881318"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {children}
        <footer className="mt-auto border-t border-emerald-900/10 bg-white text-sm text-emerald-950">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-8">
            <Link className="font-bold" href="/">Indo Seller Tools</Link>
            <nav aria-label="Pricing and policies" className="flex flex-wrap gap-x-5 gap-y-3 [&_a:hover]:underline">
              <Link href="/pricing">Pricing</Link>
              <Link href="/terms">Terms of Service</Link>
              <Link href="/refund-policy">Refund Policy</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </footer>
        <Script src="/site-analytics.js" strategy="afterInteractive" />

      </body>
    </html>
  );
}
