import type { ImageMetadata } from 'astro';
import dsCover from '../assets/work/design-system/cover.png';
import bdcHero from '../assets/work/currency-exchange/landing-hero.png';
import iaDashboards from '../assets/work/mobile-ia/product-dashboards.png';

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  teaser: string;
  summary: string;
  cover: ImageMetadata;
  coverAlt: string;
  meta: { label: string; value: string }[];
}

// Only facts confirmed by Sufian or visible in the Figma source files.
export const projects: Project[] = [
  {
    slug: 'bimb-design-system',
    title: 'BIMB 2.0 Design System',
    shortTitle: 'BIMB 2.0 Design System',
    category: 'Design system',
    teaser: 'How do you give a whole bank one visual language, from tokens to screens?',
    summary: 'One language for a whole bank.',
    cover: dsCover,
    coverAlt: 'Cover of the BIMB 2.0 Design System file, built on Material Design 3 Expressive',
    meta: [
      { label: 'Platform', value: 'Mobile and web' },
      { label: 'Foundation', value: 'Material Design 3 Expressive' },
      { label: 'Scope', value: 'Tokens, components, patterns, governance' },
    ],
  },
  {
    slug: 'buy-foreign-currency',
    title: 'Buy Foreign Currency',
    shortTitle: 'Buy Foreign Currency',
    category: 'Web product',
    teaser: 'What does someone need to see before they trust an online cash order?',
    summary: 'Cash for your trip, ordered before you leave home.',
    cover: bdcHero,
    coverAlt: 'Landing page of the Bank Islam foreign currency ordering service',
    meta: [
      { label: 'Role', value: 'Lead Designer' },
      { label: 'Year', value: '2026' },
      { label: 'Platform', value: 'Web, desktop and mobile responsive' },
      { label: 'Status', value: 'In development' },
    ],
  },
  {
    slug: 'bimb-mobile-ia',
    title: 'Improving BIMB Mobile’s information architecture',
    shortTitle: 'Rethinking BIMB Mobile',
    category: 'Information architecture',
    teaser: 'How do you make room for every product without making the app harder to use?',
    summary: 'Room for every product, without the clutter.',
    cover: iaDashboards,
    coverAlt: 'Four product dashboards from the redesigned BIMB Mobile app: savings, cards, investment and financing',
    meta: [
      { label: 'Role', value: 'Lead Designer' },
      { label: 'Year', value: '2026' },
      { label: 'Platform', value: 'iOS and Android' },
      { label: 'Status', value: 'In development' },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
export const getNext = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const contact = {
  email: 'sufianbinsobri@gmail.com',
  linkedin: null as string | null, // pending from Sufian
};
