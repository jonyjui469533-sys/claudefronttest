import { useEffect, useMemo, useState } from 'react';
import { chronicle } from './content/chronicle';
import { EraSection } from './components/EraSection';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { ReflectionSection } from './components/ReflectionSection';
import { TimelineNav } from './components/TimelineNav';
import { TransitionSection } from './components/TransitionSection';
import { getActiveEraId } from './lib/getActiveEraId';

const accentByEra = {
  'narodnaya-volya': 'text-parchment',
  lenin: 'text-rust',
  stalin: 'text-[#d9d2c1]',
} as const;

const App = () => {
  const [activeId, setActiveId] = useState<string>(chronicle.eras[0].id);

  const timelineItems = useMemo(
    () => chronicle.eras.map(({ id, label, years }) => ({ id, label, years })),
    [],
  );

  useEffect(() => {
    const onScroll = () => {
      const offsets = chronicle.eras.map((era) => ({
        id: era.id,
        top: document.getElementById(era.id)?.offsetTop ?? 0,
      }));

      setActiveId(getActiveEraId(window.scrollY, offsets));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-coal text-white">
      <Hero hero={chronicle.hero} />
      <IntroSection title={chronicle.intro.title} body={chronicle.intro.body} />
      <TimelineNav items={timelineItems} activeId={activeId} />

      {chronicle.eras.map((era, index) => (
        <div key={era.id}>
          <EraSection era={era} accentClassName={accentByEra[era.id]} />
          {chronicle.transitions[index] ? (
            <TransitionSection transition={chronicle.transitions[index]} />
          ) : null}
        </div>
      ))}

      <ReflectionSection reflection={chronicle.reflection} />
    </main>
  );
};

export default App;
