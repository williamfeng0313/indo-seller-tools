type ToolHeroProps = {
  title: string;
  description: string;
};

export default function ToolHero({ title, description }: ToolHeroProps) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <h1 className="text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
      <p className="mt-5 text-lg leading-8 text-gray-600 md:text-xl">{description}</p>
    </section>
  );
}
