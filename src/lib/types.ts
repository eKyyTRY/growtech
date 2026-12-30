export type Service = {
  id: number;
  icon: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
};

export type Plan = {
  id: number;
  slug: string;
  name: string;
  audience: string;
  price: string;
  price_note: string;
  features: string[];
  highlighted: boolean;
  cta_label: string;
  category: string;
};

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  cover: string;
  published_at: string;
  is_published: boolean;
};

export type Faq = {
  id: number;
  question: string;
  answer: string;
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  services: string[];
  stack: string[];
  cover: string;
  logo: string;
  url: string;
  year: string;
  published_at: string;
};

export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export type Career = {
  id: number;
  slug: string;
  title: string;
  type: string;
  location: string;
  summary: string;
  description: string;
  requirements: string[];
  is_open: boolean;
};
