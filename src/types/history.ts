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
