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
  name: string;
  audience: string;
  price: string;
  price_note: string;
  features: string[];
  highlighted: boolean;
  cta_label: string;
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
};

export type Faq = {
  id: number;
  question: string;
  answer: string;
};

export type SearchItem = {
  label: string;
  description: string;
  href: string;
  group: string;
};
