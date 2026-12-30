import { SITE, whatsappLink } from "@/lib/site";

export const SITE_URL = SITE.url;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GrowTech Innovation",
    url: SITE_URL,
    email: SITE.email,
    description:
      "Studio digital yang membantu bisnis tumbuh lewat website, aplikasi mobile, dan infrastruktur cloud.",
    sameAs: [SITE.instagram, SITE.tiktok, SITE.github, SITE.discord],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE.email,
      telephone: `+${SITE.whatsapp}`,
      url: whatsappLink,
      areaServed: "ID",
      availableLanguage: "id",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GrowTech Innovation",
    url: SITE_URL,
    inLanguage: "id-ID",
    publisher: { "@type": "Organization", name: "GrowTech Innovation", url: SITE_URL },
  };
}

type Crumb = { label: string; href?: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: `${SITE_URL}${crumb.href}` } : {}),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function articleJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  published_at: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    dateModified: post.published_at,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Organization", name: "GrowTech Innovation", url: SITE_URL },
    publisher: { "@type": "Organization", name: "GrowTech Innovation", url: SITE_URL },
    articleBody: post.body.slice(0, 2000),
  };
}

export function serviceJsonLd(service: {
  slug: string;
  name: string;
  description: string;
  titleLead: string;
  titleAccent: string;
  titleTail: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.name,
    provider: { "@type": "Organization", name: "GrowTech Innovation", url: SITE_URL },
    areaServed: { "@type": "Country", name: "Indonesia" },
    url: `${SITE_URL}/layanan/${service.slug}`,
  };
}

export function offerJsonLd(plan: { slug: string; name: string; audience: string; price: string; category: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Paket ${plan.name}`,
    description: plan.audience,
    serviceType: plan.category === "maintenance" ? "Perawatan Website" : "Jasa Digital",
    provider: { "@type": "Organization", name: "GrowTech Innovation", url: SITE_URL },
    url: `${SITE_URL}/harga/${plan.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "IDR",
      description: plan.price,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/harga/${plan.slug}`,
    },
  };
}

export function projectJsonLd(project: {
  slug: string;
  title: string;
  summary: string;
  client: string;
  category?: string;
  year: string;
  published_at: string;
  services: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    dateCreated: project.published_at,
    creator: { "@type": "Organization", name: "GrowTech Innovation", url: SITE_URL },
    url: `${SITE_URL}/proyek/${project.slug}`,
    ...(project.client ? { sourceOrganization: { "@type": "Organization", name: project.client } } : {}),
    ...(project.services.length ? { keywords: project.services.join(", ") } : {}),
  };
}

export function jobJsonLd(job: {
  slug: string;
  title: string;
  summary: string;
  type: string;
  location: string;
  description: string;
  published_at?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    employmentType: job.type.toUpperCase().replace(/[^A-Z]/g, "_"),
    datePosted: job.published_at ?? new Date().toISOString().slice(0, 10),
    hiringOrganization: { "@type": "Organization", name: "GrowTech Innovation", sameAs: SITE_URL },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressCountry: "ID", addressLocality: job.location },
    },
    url: `${SITE_URL}/karir/${job.slug}`,
  };
}
