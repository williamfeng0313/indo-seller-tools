import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-white px-6 py-24 text-black">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">404</p>
        <h1 className="mt-4 text-4xl font-bold">This page is not available</h1>
        <p className="mt-5 leading-8 text-gray-600">
          The tool may have been consolidated into a more complete calculator. Use the tool directory
          to find the current version.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/tools" className="rounded-xl bg-black px-5 py-3 font-medium text-white">
            Browse tools
          </Link>
          <Link href="/" className="rounded-xl border px-5 py-3 font-medium">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
