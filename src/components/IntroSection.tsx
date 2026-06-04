type IntroSectionProps = {
  title: string;
  body: string;
};

export const IntroSection = ({ title, body }: IntroSectionProps) => {
  return (
    <section id="intro" className="mx-auto max-w-4xl px-6 py-24 md:px-10">
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-rust">Вступление</p>
      <h2 className="text-3xl font-semibold text-parchment md:text-5xl">{title}</h2>
      <p className="mt-6 text-lg leading-8 text-mist">{body}</p>
    </section>
  );
};
