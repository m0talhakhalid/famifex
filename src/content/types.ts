// Shapes shared by the Russian and English content. Both files must fill in every field.

export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  /** What we do in this area and for whom. */
  intro: string;
  deliverables: string[];
  capabilities: string[];
  steps: { name: string; body: string }[];
  /** What helps us start. */
  inputs: string[];
  tools: string[];
  faq: { q: string; a: string }[];
};

export type Area = "marketing" | "automation" | "ai" | "web";

/** How the work came about. Shown on the page so that nothing reads as more than it is. */
export type CaseKind = "client" | "team" | "own" | "internal";

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  task: string;
  done: string[];
  result: string[];
  tools: string[];
};

export type Project = { id: string; area: Area; title: string; description: string };

export type Discipline = { slug: string; name: string; intro: string; strengths: string[]; groups: { title: string; items: string[] }[] };

export type Content = {
  tagline: string;
  location: string;
  languages: string[];
  services: Service[];
  cases: CaseStudy[];
  projects: Project[];
  areas: Record<Area, string>;
  starters: { service: string; title: string; body: string; includes: string[] }[];
  team: Discipline[];
  tools: { area: string; tools: string[] }[];
  credentials: { label: string; detail: string }[];
  certifications: { name: string; issuer: string }[];
  hero: { headline: string; sub: string; primaryCta: string; secondaryCta: string };
  about: { heading: string; body: string[] };
  servicesIntro: string;
  industries: { name: string; body: string; services: string[] }[];
  engagement: { heading: string; body: string; models: { name: string; body: string }[] };
  process: { name: string; body: string }[];
  facts: string[];
  workIntro: string;
  teamIntro: string;
  contact: { heading: string; body: string; note: string };
  footerBlurb: string;
};
