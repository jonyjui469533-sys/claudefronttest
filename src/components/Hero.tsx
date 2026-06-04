import type { ChronicleContent } from '../types/history';

type HeroProps = {
  hero: ChronicleContent['hero'];
};

export const Hero = ({ hero }: HeroProps) => {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-grain opacity-60" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[linear-gradient(130deg,rgba(180,60,47,0.18),transparent_38%,rgba(255,255,255,0.02))]"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20 md:px-10">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-parchment/70">
          {hero.eyebrow}
        </p>
        <h1 className="max-w-4xl font-display text-6xl uppercase tracking-[0.08em] text-parchment md:text-8xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-mist md:text-xl">{hero.thesis}</p>
        <a
          href="#intro"
          className="mt-10 inline-flex w-fit rounded-full border border-rust bg-rust/10 px-6 py-3 text-sm uppercase tracking-[0.2em] text-parchment shadow-glow transition hover:bg-rust/20"
        >
          {hero.ctaLabel}
        </a>
      </div>
    </section>
  );
};
