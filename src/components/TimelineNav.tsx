type TimelineItem = {
  id: string;
  label: string;
  years: string;
};

type TimelineNavProps = {
  items: readonly TimelineItem[];
  activeId: string;
};

export const TimelineNav = ({ items, activeId }: TimelineNavProps) => {
  return (
    <nav
      aria-label="Хронология эпох"
      className="sticky top-0 z-20 border-y border-white/10 bg-coal/85 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto px-6 py-4 md:px-10">
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? 'true' : undefined}
              className={[
                'min-w-[180px] rounded-2xl border px-4 py-3 transition',
                isActive
                  ? 'border-rust bg-rust/15 text-parchment'
                  : 'border-white/10 text-mist hover:border-white/30 hover:text-parchment',
              ].join(' ')}
            >
              <span className="block text-xs uppercase tracking-[0.25em]">{item.years}</span>
              <span className="mt-2 block text-sm font-medium uppercase tracking-[0.18em]">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
