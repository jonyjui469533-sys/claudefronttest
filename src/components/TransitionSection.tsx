import type { Transition } from '../types/history';
import { FadeInSection } from './FadeInSection';

type TransitionSectionProps = {
  transition: Transition;
};

export const TransitionSection = ({ transition }: TransitionSectionProps) => {
  return (
    <section className="border-y border-white/10 bg-white/[0.03]">
      <FadeInSection className="mx-auto max-w-4xl px-6 py-16 text-center md:px-10">
        <p className="text-sm uppercase tracking-[0.3em] text-rust">Переход эпох</p>
        <h3 className="mt-4 text-3xl text-parchment md:text-4xl">{transition.title}</h3>
        <p className="mt-6 text-lg leading-8 text-mist">{transition.body}</p>
      </FadeInSection>
    </section>
  );
};
