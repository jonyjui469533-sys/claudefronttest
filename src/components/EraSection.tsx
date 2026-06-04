import type { Era } from '../types/history';
import { FadeInSection } from './FadeInSection';

type EraSectionProps = {
  era: Era;
  accentClassName: string;
};

export const EraSection = ({ era, accentClassName }: EraSectionProps) => {
  return (
    <section id={era.id} className="mx-auto max-w-6xl px-6 py-24 md:px-10">
      <FadeInSection className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-rust">{era.years}</p>
          <h2 className="mt-3 text-4xl font-semibold text-parchment md:text-6xl">{era.label}</h2>
          <p className={`mt-6 max-w-xl text-xl ${accentClassName}`}>{era.thesis}</p>
          <p className="mt-6 max-w-xl text-base leading-8 text-mist">{era.summary}</p>
          <blockquote className="mt-8 border-l border-rust pl-4 italic text-parchment/85">
            “{era.quote.text}”
            <footer className="mt-3 text-sm not-italic uppercase tracking-[0.2em] text-mist">
              {era.quote.source}
            </footer>
          </blockquote>
        </div>
        <div className="grid gap-4">
          {era.events.map((event) => (
            <article
              key={`${era.id}-${event.year}-${event.title}`}
              className="rounded-3xl border border-white/10 bg-graphite/80 p-6"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-rust">{event.year}</p>
              <h3 className="mt-3 text-2xl text-parchment">{event.title}</h3>
              <p className="mt-3 text-base leading-7 text-mist">{event.description}</p>
              <p className="mt-4 text-sm leading-7 text-parchment/80">{event.significance}</p>
            </article>
          ))}
        </div>
      </FadeInSection>
    </section>
  );
};
