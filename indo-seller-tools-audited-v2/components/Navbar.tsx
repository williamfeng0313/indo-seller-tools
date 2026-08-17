import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="text-xl font-bold tracking-tight md:text-2xl">
          Indo Seller Tools
        </Link>
        <div className="flex flex-wrap items-center gap-5 text-sm font-medium md:gap-8">
          <Link href="/" className="hover:text-gray-600">Home</Link>
          <Link href="/tools" className="hover:text-gray-600">Tools</Link>
          <Link href="/blog" className="hover:text-gray-600">Blog</Link>
        </div>
      </div>
    </nav>
  );
}
