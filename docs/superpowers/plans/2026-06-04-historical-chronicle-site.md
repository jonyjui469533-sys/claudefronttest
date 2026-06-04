# Historical Chronicle Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive single-page historical website with a cinematic hero, interactive timeline, three era sections (`Народная воля`, `Ленин`, `Сталин`), transition blocks, and a reflective ending.

**Architecture:** Build a client-rendered Vite + React + TypeScript application. Keep all historical copy in typed content files and render it through small presentational components so visual styling and narrative structure stay easy to evolve. Use an anchor-based timeline plus scroll-aware active-state logic, with restrained motion and a shared dark editorial design system.

**Tech Stack:** Vite, React, TypeScript, Tailwind CSS, Framer Motion, Vitest, React Testing Library, Playwright

---

## File Structure

- Create: `package.json` — scripts, dependencies, project metadata
- Create: `tsconfig.json` — TypeScript compiler settings for app code
- Create: `tsconfig.node.json` — TypeScript settings for tooling files
- Create: `vite.config.ts` — Vite dev/build config plus Vitest config
- Create: `tailwind.config.ts` — theme tokens for colors, fonts, spacing, shadows
- Create: `postcss.config.cjs` — Tailwind + Autoprefixer wiring
- Create: `index.html` — Vite entry document
- Create: `src/main.tsx` — React bootstrap
- Create: `src/App.tsx` — top-level page composition
- Create: `src/styles/index.css` — Tailwind directives and global visual baseline
- Create: `src/test/setup.ts` — Testing Library matchers and test cleanup
- Create: `src/types/history.ts` — typed interfaces for eras, events, transitions, reflection
- Create: `src/content/chronicle.ts` — historical content payload
- Create: `src/lib/getActiveEraId.ts` — pure helper for scroll-aware timeline state
- Create: `src/components/Hero.tsx` — opening scene with title, thesis, and CTA
- Create: `src/components/IntroSection.tsx` — framing copy before chronology starts
- Create: `src/components/TimelineNav.tsx` — sticky timeline navigation with active era highlight
- Create: `src/components/EraSection.tsx` — reusable era renderer with events and quote card
- Create: `src/components/TransitionSection.tsx` — bridges between eras
- Create: `src/components/ReflectionSection.tsx` — closing synthesis block
- Create: `src/components/FadeInSection.tsx` — reusable motion wrapper
- Create: `src/App.test.tsx` — top-level integration coverage
- Create: `src/content/chronicle.test.ts` — content-shape coverage
- Create: `src/lib/getActiveEraId.test.ts` — timeline-state logic coverage
- Create: `src/components/TimelineNav.test.tsx` — navigation behavior coverage
- Create: `playwright.config.ts` — browser E2E configuration
- Create: `e2e/chronicle.spec.ts` — end-to-end smoke coverage
- Modify: `README.md` — setup, scripts, and project summary

### Task 1: Bootstrap the app shell and test tooling

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `tailwind.config.ts`
- Create: `postcss.config.cjs`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles/index.css`
- Create: `src/test/setup.ts`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the project and tooling files**

```json
// package.json
{
  "name": "historical-chronicle-site",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "e2e": "playwright test"
  },
  "dependencies": {
    "framer-motion": "^12.17.0",
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  },
  "devDependencies": {
    "@playwright/test": "^1.54.1",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/node": "^24.0.10",
    "@types/react": "^19.1.8",
    "@types/react-dom": "^19.1.6",
    "@vitejs/plugin-react": "^4.4.1",
    "autoprefixer": "^10.4.20",
    "jsdom": "^26.1.0",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.8.3",
    "vite": "^6.3.5",
    "vitest": "^3.2.4"
  }
}
```

```json
// tsconfig.json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.node.json" }
  ],
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

```json
// tsconfig.node.json
{
  "compilerOptions": {
    "composite": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true,
    "types": ["node"]
  },
  "include": [
    "vite.config.ts",
    "tailwind.config.ts",
    "playwright.config.ts"
  ]
}
```

```ts
// vite.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
```

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: '#0f0f12',
        graphite: '#17171d',
        ember: '#8f1d1d',
        rust: '#b43c2f',
        parchment: '#d7c8ad',
        mist: '#9da0aa',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Arial Narrow"', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 48px rgba(180, 60, 47, 0.18)',
      },
      backgroundImage: {
        grain: 'radial-gradient(circle at top, rgba(255,255,255,0.06), transparent 45%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
```

```js
// postcss.config.cjs
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 2: Install dependencies**

Run: `npm install`
Expected: PASS with packages installed and no `npm ERR!` lines.

- [ ] **Step 3: Write the failing smoke test**

```ts
// src/test/setup.ts
import '@testing-library/jest-dom';
```

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the opening title and CTA', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /народная воля → ленин → сталин/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /начать хронику/i }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 4: Run the test to verify it fails**

Run: `npm run test -- src/App.test.tsx`
Expected: FAIL because `src/App.tsx` does not exist yet.

- [ ] **Step 5: Write the minimal app shell that makes the smoke test pass**

```html
<!-- index.html -->
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Народная воля → Ленин → Сталин</title>
    <meta
      name="description"
      content="Интерактивная историческая хроника о трансформации революционного импульса в систему власти."
    />
  </head>
  <body class="bg-coal text-white">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

```tsx
// src/App.tsx
const App = () => {
  return (
    <main className="min-h-screen bg-coal text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-parchment/70">
          Историческая интерактивная хроника
        </p>
        <h1 className="font-display text-6xl uppercase tracking-[0.08em] text-parchment md:text-8xl">
          Народная воля → Ленин → Сталин
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-mist">
          Сайт о том, как подпольный революционный импульс менял форму и превращался в государственную машину.
        </p>
        <a
          href="#intro"
          className="mt-10 inline-flex w-fit rounded-full border border-rust px-6 py-3 text-sm uppercase tracking-[0.2em] text-parchment transition hover:bg-rust/20"
        >
          Начать хронику
        </a>
      </section>
    </main>
  );
};

export default App;
```

```css
/* src/styles/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color: #f5f1e8;
  background-color: #0f0f12;
  font-family: Inter, system-ui, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  background:
    radial-gradient(circle at top, rgba(180, 60, 47, 0.18), transparent 35%),
    #0f0f12;
}

* {
  box-sizing: border-box;
}

#root {
  min-height: 100vh;
}
```

- [ ] **Step 6: Run tests and build to verify the baseline app**

Run: `npm run test -- src/App.test.tsx && npm run build`
Expected: PASS with `1 passed` from Vitest and a successful Vite build.

- [ ] **Step 7: Commit the baseline**

```bash
git add package.json tsconfig.json tsconfig.node.json vite.config.ts tailwind.config.ts postcss.config.cjs index.html src/main.tsx src/App.tsx src/styles/index.css src/test/setup.ts src/App.test.tsx
git commit -m "feat: bootstrap historical chronicle site"
```

### Task 2: Add the typed historical content model

**Files:**
- Create: `src/types/history.ts`
- Create: `src/content/chronicle.ts`
- Test: `src/content/chronicle.test.ts`

- [ ] **Step 1: Write a failing content-shape test**

```ts
// src/content/chronicle.test.ts
import { chronicle } from './chronicle';

describe('chronicle content', () => {
  it('contains the three approved eras in order', () => {
    expect(chronicle.eras.map((era) => era.id)).toEqual([
      'narodnaya-volya',
      'lenin',
      'stalin',
    ]);
  });

  it('provides at least three events for each era', () => {
    chronicle.eras.forEach((era) => {
      expect(era.events.length).toBeGreaterThanOrEqual(3);
    });
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm run test -- src/content/chronicle.test.ts`
Expected: FAIL because `src/content/chronicle.ts` does not exist yet.

- [ ] **Step 3: Implement the type definitions and historical data**

```ts
// src/types/history.ts
export type EventCard = {
  year: string;
  title: string;
  description: string;
  significance: string;
};

export type Era = {
  id: 'narodnaya-volya' | 'lenin' | 'stalin';
  label: string;
  years: string;
  thesis: string;
  summary: string;
  events: EventCard[];
  quote: {
    text: string;
    source: string;
  };
};

export type Transition = {
  id: string;
  from: Era['id'];
  to: Era['id'];
  title: string;
  body: string;
};

export type Reflection = {
  title: string;
  body: string;
  closingLine: string;
};

export type ChronicleContent = {
  hero: {
    eyebrow: string;
    title: string;
    thesis: string;
    ctaLabel: string;
  };
  intro: {
    title: string;
    body: string;
  };
  eras: Era[];
  transitions: Transition[];
  reflection: Reflection;
};
```

```ts
// src/content/chronicle.ts
import type { ChronicleContent } from '../types/history';

export const chronicle: ChronicleContent = {
  hero: {
    eyebrow: 'Историческая интерактивная хроника',
    title: 'Народная воля → Ленин → Сталин',
    thesis:
      'Путь от подпольной революционной воли к централизованной государственной машине.',
    ctaLabel: 'Начать хронику',
  },
  intro: {
    title: 'Линия перехода',
    body:
      'Этот проект рассматривает не три разрозненных сюжета, а одну историческую дугу: от подполья и террора, через партию и революционную власть, к монументальной системе централизованного контроля.',
  },
  eras: [
    {
      id: 'narodnaya-volya',
      label: 'Народная воля',
      years: '1879–1887',
      thesis: 'Подполье формирует язык политического удара по государству.',
      summary:
        'Революционное действие мыслится как точечный удар по самодержавию, где заговор и жертва становятся частью политической этики.',
      events: [
        {
          year: '1879',
          title: 'Раскол "Земли и воли"',
          description: 'Радикальное крыло оформляется в организацию "Народная воля".',
          significance: 'Появляется самостоятельная стратегия политического насилия.',
        },
        {
          year: '1881',
          title: 'Убийство Александра II',
          description: 'Организация достигает своей самой громкой цели.',
          significance: 'Террор становится не только методом, но и символом политической воли.',
        },
        {
          year: '1887',
          title: 'Разгром сети',
          description: 'Репрессии уничтожают организационную опору движения.',
          significance: 'Подпольная модель выживает как миф и опыт, а не как устойчивая структура.',
        },
      ],
      quote: {
        text: 'История движется не ожиданием, а волей к действию.',
        source: 'Смысловой пересказ логики радикального подполья',
      },
    },
    {
      id: 'lenin',
      label: 'Ленин',
      years: '1903–1924',
      thesis: 'Подпольная решимость соединяется с партией и захватом власти.',
      summary:
        'Революционная энергия перестаёт быть локальным ударом и превращается в организующую силу, которая претендует на переустройство государства целиком.',
      events: [
        {
          year: '1903',
          title: 'Оформление большевистского крыла',
          description: 'Партия начинает мыслиться как дисциплинированный политический инструмент.',
          significance: 'Подпольная логика переводится в форму кадровой организации.',
        },
        {
          year: '1917',
          title: 'Октябрьский переворот',
          description: 'Захват власти становится центральным историческим событием эпохи.',
          significance: 'Революционный импульс получает государственный масштаб.',
        },
        {
          year: '1918–1921',
          title: 'Гражданская война и красный террор',
          description: 'Насилие становится инструментом удержания и централизации власти.',
          significance: 'Политическая борьба оформляется как управление через чрезвычайность.',
        },
      ],
      quote: {
        text: 'Революция побеждает тогда, когда организация умеет удержать власть.',
        source: 'Смысловой пересказ ленинской политической логики',
      },
    },
    {
      id: 'stalin',
      label: 'Сталин',
      years: '1924–1953',
      thesis: 'Революция застывает в монументальной системе управления, страха и мобилизации.',
      summary:
        'Логика исключения и централизации перестаёт быть временной мерой и становится устройством повседневной государственной власти.',
      events: [
        {
          year: '1928',
          title: 'Поворот к форсированной модернизации',
          description: 'Коллективизация и индустриализация запускаются как проект мобилизации страны.',
          significance: 'Государство требует тотального подчинения историческому проекту.',
        },
        {
          year: '1936–1938',
          title: 'Большой террор',
          description: 'Репрессивный аппарат становится всеохватывающим механизмом.',
          significance: 'Насилие окончательно институционализируется и нормализуется.',
        },
        {
          year: '1945–1953',
          title: 'Поздний сталинизм',
          description: 'Монументальная власть закрепляет собственный ритуал и язык.',
          significance: 'Революционная динамика сменяется долговечной архитектурой контроля.',
        },
      ],
      quote: {
        text: 'Государство говорит уже не голосом подполья, а голосом вечности и приказа.',
        source: 'Авторская формулировка для финального исторического акцента',
      },
    },
  ],
  transitions: [
    {
      id: 'from-volya-to-lenin',
      from: 'narodnaya-volya',
      to: 'lenin',
      title: 'От заговора к партии',
      body:
        'Подпольная решимость не исчезает — она меняет форму. Вместо точечного удара появляется аппарат, способный вести борьбу за власть системно.',
    },
    {
      id: 'from-lenin-to-stalin',
      from: 'lenin',
      to: 'stalin',
      title: 'От революционной власти к машине контроля',
      body:
        'Чрезвычайность, дисциплина и централизация перестают быть переходным режимом и превращаются в норму государственного существования.',
    },
  ],
  reflection: {
    title: 'Итог хроники',
    body:
      'Эта линия показывает, как политическая воля, рождённая в подполье, проходит путь от радикального жеста к административной системе, которая претендует на полное управление историей и человеком.',
    closingLine:
      'История здесь раскрывается не как набор фигур, а как изменение самой логики власти.',
  },
};
```

- [ ] **Step 4: Run the tests to verify the content model**

Run: `npm run test -- src/content/chronicle.test.ts`
Expected: PASS with `2 passed`.

- [ ] **Step 5: Commit the typed content layer**

```bash
git add src/types/history.ts src/content/chronicle.ts src/content/chronicle.test.ts
git commit -m "feat: add chronicle content model"
```

### Task 3: Build the hero and introduction components

**Files:**
- Create: `src/components/Hero.tsx`
- Create: `src/components/IntroSection.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Extend the app test with the introduction requirement**

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the opening title, CTA, and framing introduction', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /народная воля → ленин → сталин/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /начать хронику/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /линия перехода/i }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm run test -- src/App.test.tsx`
Expected: FAIL because the introduction heading is not rendered yet.

- [ ] **Step 3: Implement the hero and introduction components**

```tsx
// src/components/Hero.tsx
import type { ChronicleContent } from '../types/history';

type HeroProps = {
  hero: ChronicleContent['hero'];
};

export const Hero = ({ hero }: HeroProps) => {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-grain opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(180,60,47,0.18),transparent_38%,rgba(255,255,255,0.02))]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20 md:px-10">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-parchment/70">
          {hero.eyebrow}
        </p>
        <h1 className="max-w-4xl font-display text-6xl uppercase tracking-[0.08em] text-parchment md:text-8xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-mist md:text-xl">
          {hero.thesis}
        </p>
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
```

```tsx
// src/components/IntroSection.tsx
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
```

```tsx
// src/App.tsx
import { chronicle } from './content/chronicle';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';

const App = () => {
  return (
    <main className="min-h-screen bg-coal text-white">
      <Hero hero={chronicle.hero} />
      <IntroSection title={chronicle.intro.title} body={chronicle.intro.body} />
    </main>
  );
};

export default App;
```

- [ ] **Step 4: Run the updated test**

Run: `npm run test -- src/App.test.tsx`
Expected: PASS with `1 passed`.

- [ ] **Step 5: Commit the opening sequence**

```bash
git add src/App.tsx src/components/Hero.tsx src/components/IntroSection.tsx src/App.test.tsx
git commit -m "feat: add cinematic hero and intro"
```

### Task 4: Build timeline state and sticky navigation

**Files:**
- Create: `src/lib/getActiveEraId.ts`
- Create: `src/lib/getActiveEraId.test.ts`
- Create: `src/components/TimelineNav.tsx`
- Create: `src/components/TimelineNav.test.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Write failing tests for active-era selection and navigation rendering**

```ts
// src/lib/getActiveEraId.test.ts
import { getActiveEraId } from './getActiveEraId';

describe('getActiveEraId', () => {
  it('returns the era whose top has been crossed most recently', () => {
    const offsets = [
      { id: 'narodnaya-volya', top: 0 },
      { id: 'lenin', top: 600 },
      { id: 'stalin', top: 1200 },
    ];

    expect(getActiveEraId(10, offsets)).toBe('narodnaya-volya');
    expect(getActiveEraId(750, offsets)).toBe('lenin');
    expect(getActiveEraId(1600, offsets)).toBe('stalin');
  });
});
```

```tsx
// src/components/TimelineNav.test.tsx
import { render, screen } from '@testing-library/react';
import { TimelineNav } from './TimelineNav';

const items = [
  { id: 'narodnaya-volya', label: 'Народная воля', years: '1879–1887' },
  { id: 'lenin', label: 'Ленин', years: '1903–1924' },
  { id: 'stalin', label: 'Сталин', years: '1924–1953' },
] as const;

describe('TimelineNav', () => {
  it('marks the active era link with aria-current', () => {
    render(<TimelineNav items={items} activeId="lenin" />);

    expect(screen.getByRole('link', { name: /ленин/i })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm run test -- src/lib/getActiveEraId.test.ts src/components/TimelineNav.test.tsx`
Expected: FAIL because the helper and navigation component do not exist yet.

- [ ] **Step 3: Implement scroll-state logic and sticky navigation**

```ts
// src/lib/getActiveEraId.ts
type Offset = {
  id: string;
  top: number;
};

export const getActiveEraId = (scrollY: number, offsets: Offset[]) => {
  const threshold = scrollY + 180;
  let activeId = offsets[0]?.id ?? '';

  offsets.forEach((offset) => {
    if (threshold >= offset.top) {
      activeId = offset.id;
    }
  });

  return activeId;
};
```

```tsx
// src/components/TimelineNav.tsx
type TimelineItem = {
  id: string;
  label: string;
  years: string;
};

type TimelineNavProps = {
  items: TimelineItem[];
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
```

```tsx
// src/App.tsx
import { useEffect, useMemo, useState } from 'react';
import { chronicle } from './content/chronicle';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { TimelineNav } from './components/TimelineNav';
import { getActiveEraId } from './lib/getActiveEraId';

const App = () => {
  const [activeId, setActiveId] = useState(chronicle.eras[0].id);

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

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <main className="min-h-screen bg-coal text-white">
      <Hero hero={chronicle.hero} />
      <IntroSection title={chronicle.intro.title} body={chronicle.intro.body} />
      <TimelineNav items={timelineItems} activeId={activeId} />
    </main>
  );
};

export default App;
```

- [ ] **Step 4: Run the navigation tests**

Run: `npm run test -- src/lib/getActiveEraId.test.ts src/components/TimelineNav.test.tsx`
Expected: PASS with `2 passed`.

- [ ] **Step 5: Commit the timeline navigation layer**

```bash
git add src/lib/getActiveEraId.ts src/lib/getActiveEraId.test.ts src/components/TimelineNav.tsx src/components/TimelineNav.test.tsx src/App.tsx
git commit -m "feat: add sticky timeline navigation"
```

### Task 5: Render the era sections and transitions

**Files:**
- Create: `src/components/EraSection.tsx`
- Create: `src/components/TransitionSection.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Expand the app test to require all three eras and a transition**

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the full chronology with the approved eras and transition language', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /народная воля → ленин → сталин/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /линия перехода/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^ленин$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^сталин$/i })).toBeInTheDocument();
    expect(screen.getByText(/от заговора к партии/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm run test -- src/App.test.tsx`
Expected: FAIL because the era sections and transitions are not rendered yet.

- [ ] **Step 3: Implement reusable era and transition sections**

```tsx
// src/components/EraSection.tsx
import type { Era } from '../types/history';

type EraSectionProps = {
  era: Era;
  accentClassName: string;
};

export const EraSection = ({ era, accentClassName }: EraSectionProps) => {
  return (
    <section id={era.id} className="mx-auto max-w-6xl px-6 py-24 md:px-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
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
      </div>
    </section>
  );
};
```

```tsx
// src/components/TransitionSection.tsx
import type { Transition } from '../types/history';

type TransitionSectionProps = {
  transition: Transition;
};

export const TransitionSection = ({ transition }: TransitionSectionProps) => {
  return (
    <section className="border-y border-white/10 bg-white/[0.03]">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center md:px-10">
        <p className="text-sm uppercase tracking-[0.3em] text-rust">Переход эпох</p>
        <h3 className="mt-4 text-3xl text-parchment md:text-4xl">{transition.title}</h3>
        <p className="mt-6 text-lg leading-8 text-mist">{transition.body}</p>
      </div>
    </section>
  );
};
```

```tsx
// src/App.tsx
import { useEffect, useMemo, useState } from 'react';
import { chronicle } from './content/chronicle';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { TimelineNav } from './components/TimelineNav';
import { EraSection } from './components/EraSection';
import { TransitionSection } from './components/TransitionSection';
import { getActiveEraId } from './lib/getActiveEraId';

const accentByEra = {
  'narodnaya-volya': 'text-parchment',
  lenin: 'text-rust',
  stalin: 'text-[#d9d2c1]',
} as const;

const App = () => {
  const [activeId, setActiveId] = useState(chronicle.eras[0].id);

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
    </main>
  );
};

export default App;
```

- [ ] **Step 4: Run the full-app test**

Run: `npm run test -- src/App.test.tsx`
Expected: PASS with `1 passed`.

- [ ] **Step 5: Commit the chronology rendering**

```bash
git add src/App.tsx src/components/EraSection.tsx src/components/TransitionSection.tsx src/App.test.tsx
git commit -m "feat: render historical chronology"
```

### Task 6: Add the closing reflection and restrained motion

**Files:**
- Create: `src/components/FadeInSection.tsx`
- Create: `src/components/ReflectionSection.tsx`
- Modify: `src/components/EraSection.tsx`
- Modify: `src/components/TransitionSection.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Extend the app test to require the final reflection**

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the chronology and the reflective ending', () => {
    render(<App />);

    expect(screen.getByText(/от заговора к партии/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /итог хроники/i })).toBeInTheDocument();
    expect(
      screen.getByText(/изменение самой логики власти/i),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm run test -- src/App.test.tsx`
Expected: FAIL because the reflection block is not rendered yet.

- [ ] **Step 3: Implement the motion wrapper and reflection section**

```tsx
// src/components/FadeInSection.tsx
import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';

type FadeInSectionProps = PropsWithChildren<{
  className?: string;
}>;

export const FadeInSection = ({ className, children }: FadeInSectionProps) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};
```

```tsx
// src/components/ReflectionSection.tsx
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
      </FadeInSection>
    </section>
  );
};
```

```tsx
// src/components/EraSection.tsx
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
```

```tsx
// src/components/TransitionSection.tsx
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
```

```tsx
// src/App.tsx
import { useEffect, useMemo, useState } from 'react';
import { chronicle } from './content/chronicle';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { TimelineNav } from './components/TimelineNav';
import { EraSection } from './components/EraSection';
import { TransitionSection } from './components/TransitionSection';
import { ReflectionSection } from './components/ReflectionSection';
import { getActiveEraId } from './lib/getActiveEraId';

const accentByEra = {
  'narodnaya-volya': 'text-parchment',
  lenin: 'text-rust',
  stalin: 'text-[#d9d2c1]',
} as const;

const App = () => {
  const [activeId, setActiveId] = useState(chronicle.eras[0].id);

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
```

- [ ] **Step 4: Run the app test**

Run: `npm run test -- src/App.test.tsx`
Expected: PASS with `1 passed`.

- [ ] **Step 5: Commit the reflection and motion layer**

```bash
git add src/components/FadeInSection.tsx src/components/ReflectionSection.tsx src/components/EraSection.tsx src/components/TransitionSection.tsx src/App.tsx src/App.test.tsx
git commit -m "feat: add transitions, motion, and closing reflection"
```

### Task 7: Polish responsiveness, add return navigation, and finish delivery docs

**Files:**
- Create: `playwright.config.ts`
- Create: `e2e/chronicle.spec.ts`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/ReflectionSection.tsx`
- Modify: `src/styles/index.css`
- Modify: `README.md`

- [ ] **Step 1: Write the failing end-to-end test**

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'] } },
  ],
});
```

```ts
// e2e/chronicle.spec.ts
import { expect, test } from '@playwright/test';

test('historical chronicle supports full reading flow and return to top', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: /народная воля → ленин → сталин/i }),
  ).toBeVisible();
  await expect(page.getByRole('navigation', { name: /хронология эпох/i })).toBeVisible();

  await page.getByRole('link', { name: /начать хронику/i }).click();
  await expect(page.getByRole('heading', { name: /линия перехода/i })).toBeVisible();

  await page.getByRole('link', { name: /сталин/i }).click();
  await expect(page.getByRole('heading', { name: /^сталин$/i })).toBeVisible();

  await page.getByRole('link', { name: /вернуться к началу/i }).click();
  await expect(
    page.getByRole('heading', { name: /народная воля → ленин → сталин/i }),
  ).toBeVisible();
});
```

- [ ] **Step 2: Run the end-to-end test to verify it fails**

Run: `npm run e2e -- e2e/chronicle.spec.ts`
Expected: FAIL because the closing section does not yet include the `Вернуться к началу` link.

- [ ] **Step 3: Add final responsive polish, return navigation, and README**

```tsx
// src/components/Hero.tsx
import type { ChronicleContent } from '../types/history';

type HeroProps = {
  hero: ChronicleContent['hero'];
};

export const Hero = ({ hero }: HeroProps) => {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-grain opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(180,60,47,0.18),transparent_38%,rgba(255,255,255,0.02))]" aria-hidden="true" />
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
```

```tsx
// src/components/ReflectionSection.tsx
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
```

```css
/* src/styles/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color: #f5f1e8;
  background-color: #0f0f12;
  font-family: Inter, system-ui, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  background:
    radial-gradient(circle at top, rgba(180, 60, 47, 0.18), transparent 35%),
    linear-gradient(180deg, #0f0f12 0%, #121218 50%, #0f0f12 100%);
}

body::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 100% 48px, 48px 100%;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.6), transparent 80%);
}

* {
  box-sizing: border-box;
}

#root {
  min-height: 100vh;
}

section {
  scroll-margin-top: 88px;
}

@media (max-width: 768px) {
  h1 {
    text-wrap: balance;
  }

  nav::-webkit-scrollbar {
    display: none;
  }
}
```

```md
<!-- README.md -->
# historical chronicle site

Одностраничный исторический сайт в формате интерактивной хроники: «Народная воля → Ленин → Сталин».

## Stack
- Vite
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Vitest
- Playwright

## Scripts
- `npm install` — установить зависимости
- `npm run dev` — локальная разработка
- `npm run test` — unit/integration тесты
- `npm run build` — production build
- `npm run e2e` — end-to-end проверка

## Product idea
Сайт показывает, как революционный импульс проходит путь от подпольной борьбы к централизованной системе власти. В проекте важны визуальная атмосфера, интерактивная хроника и акцент на переходах между эпохами.
```

- [ ] **Step 4: Run the full verification suite**

Run: `npm run test && npm run build && npm run e2e -- e2e/chronicle.spec.ts`
Expected: PASS with all Vitest tests green, a successful production build, and Playwright passing in desktop and mobile projects.

- [ ] **Step 5: Commit the release-ready polish**

```bash
git add src/components/Hero.tsx src/components/ReflectionSection.tsx src/styles/index.css playwright.config.ts e2e/chronicle.spec.ts README.md
git commit -m "feat: finalize chronicle experience"
```

## Self-Review

### Spec coverage
- Cinematic first screen: covered in Task 1 baseline and Task 3 hero component.
- Introductory framing block: covered in Task 3.
- Interactive chronology with three eras: covered in Task 5.
- Transition blocks between eras: covered in Task 5.
- Final reflective ending: covered in Task 6.
- Modern historical styling and restrained motion: covered in Tasks 1, 6, and 7.
- Mobile-friendly experience: covered in Task 7.
- Testing strategy: covered in Tasks 1, 2, 4, 6, and 7.

### Placeholder scan
- No `TODO`, `TBD`, or implicit “handle appropriately” phrasing remains.
- All code-writing steps include concrete code blocks.
- All verification steps include exact commands and expected outcomes.

### Type consistency
- Era IDs stay consistent as `narodnaya-volya`, `lenin`, `stalin` across content, tests, helper logic, and navigation.
- `chronicle.transitions` and `chronicle.reflection` names stay consistent between data and render layers.
- `getActiveEraId` signature is defined before App uses it.
