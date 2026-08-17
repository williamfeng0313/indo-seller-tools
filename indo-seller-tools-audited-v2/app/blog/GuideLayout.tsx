import Link from "next/link";

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  formula?: string[];
  example?: string[];
};

export type GuideLink = {
  title: string;
  description: string;
  href: string;
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export default function GuideLayout({
  eyebrow,
  title,
  intro,
  quickAnswer,
  sections,
  links,
  faqs,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  quickAnswer: string;
  sections: GuideSection[];
  links: GuideLink[];
  faqs: GuideFaq[];
}) {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-black">
      <article className="mx-auto max-w-4xl">
        <Link href="/blog" className="text-sm text-gray-500 hover:text-black">
          ← Back to blog
        </Link>

        <header className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">{intro}</p>
          <p className="mt-5 text-xs text-gray-500">Last reviewed: August 2026 · Examples use user-entered rates, not a universal marketplace fee.</p>
        </header>

        <section className="mt-12 rounded-3xl bg-gray-50 p-8">
          <h2 className="text-2xl font-bold">Quick answer</h2>
          <p className="mt-5 leading-8 text-gray-700">{quickAnswer}</p>
        </section>

        {sections.map((section) => (
          <section key={section.heading} className="mt-16">
            <h2 className="text-3xl font-bold">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-5 leading-8 text-gray-700">{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul className="mt-6 list-disc space-y-3 pl-6 leading-8 text-gray-700">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            ) : null}
            {section.formula ? (
              <div className="mt-6 space-y-3 rounded-2xl bg-gray-50 p-6 font-semibold leading-8">
                {section.formula.map((line) => <p key={line}>{line}</p>)}
              </div>
            ) : null}
            {section.example ? (
              <div className="mt-6 rounded-2xl border p-6 leading-8 text-gray-700">
                {section.example.map((line) => <p key={line}>{line}</p>)}
              </div>
            ) : null}
          </section>
        ))}

        <section className="mt-16">
          <h2 className="text-3xl font-bold">Use the numbers in a tool</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-2xl border p-6 transition hover:shadow-lg">
                <h3 className="text-2xl font-semibold">{link.title}</h3>
                <p className="mt-4 leading-7 text-gray-600">{link.description}</p>
                <p className="mt-6 text-sm font-medium">Open →</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl bg-gray-50 p-8">
          <h2 className="text-2xl font-bold">Methodology note</h2>
          <p className="mt-4 leading-8 text-gray-700">
            Marketplace rates and campaign charges can change. Use the rate shown in your own seller dashboard, keep the assumptions documented, and compare the estimate with actual settlement reports.
          </p>
          <Link href="/methodology" className="mt-5 inline-block font-medium underline">Read the methodology →</Link>
        </section>

        <section className="mt-20 border-t pt-12">
          <h2 className="text-3xl font-bold">Frequently asked questions</h2>
          <div className="mt-10 space-y-8">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-xl font-semibold">{faq.question}</h3>
                <p className="mt-3 leading-7 text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
