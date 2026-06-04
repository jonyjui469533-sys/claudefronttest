import type { Reflection } from '../types/history';
import { FadeInSection } from './FadeInSection';

type ReflectionSectionProps = {
  reflection: Reflection;
};

export const ReflectionSection = ({ reflection }: ReflectionSectionProps) => {
  return (
    <section className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]">
      <FadeInSection className="mx-auto max-w-4xl px-6 py-24 md:px-10">
        <p className="text-sm uppercase tracking-[0.3em] text-rust">Финальный вывод</p>
        <h2 className="mt-4 text-4xl text-parchment md:text-5xl">{reflection.title}</h2>
        <p className="mt-6 text-lg leading-8 text-mist">{reflection.body}</p>
        <p className="mt-8 border-l border-rust pl-4 text-xl text-parchment">
          {reflection.closingLine}
        </p>
        <a
          href="#top"
          className="mt-10 inline-flex rounded-full border border-white/15 px-5 py-3 text-sm uppercase tracking-[0.2em] text-parchment transition hover:border-rust hover:bg-rust/10"
        >
          Вернуться к началу
        </a>
      </FadeInSection>
    </section>
  );
};
