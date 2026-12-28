import Link from "next/link";
import type {ReactNode} from "react";

export function PageShell({title,summary,children}:{title:string,summary:string,children:ReactNode}){
  return <main className="flex-1 bg-[#f2f6f3] px-5 py-9 text-[#103c31] sm:py-14">
    <article className="mx-auto max-w-3xl">
      <Link href="/" className="font-bold text-emerald-800 hover:underline">← Indo Seller Tools</Link>
      <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mb-8 mt-4 max-w-2xl text-lg leading-8 text-slate-700">{summary}</p>
      {children}
    </article>
  </main>
}

export function Details({children}:{children:ReactNode}){
  return <div className="space-y-4 rounded-3xl border border-emerald-950/10 bg-white p-6 leading-7 text-slate-700 sm:p-9 [&_a]:font-semibold [&_a]:text-emerald-800 [&_a]:underline [&_h2]:pt-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-emerald-950 [&_h2:first-child]:pt-0">
    {children}
  </div>
}
