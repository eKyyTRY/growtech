import type { Metadata } from "next";
import { AppShowcase } from "@/components/AppShowcase";
import { BlogCards } from "@/components/BlogCards";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { LandingMotion } from "@/components/LandingMotion";
import { Pricing } from "@/components/Pricing";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SecurityPerformance } from "@/components/SecurityPerformance";
import { Products } from "@/components/Products";
import { Services } from "@/components/Services";
import { ShowcaseTabs } from "@/components/ShowcaseTabs";
import { TrustedBy } from "@/components/TrustedBy";
import { getFaqs, getPlans, getPosts, getProjects, getServices } from "@/lib/content";
import { faqJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [services, plans, posts, faqs, projects] = await Promise.all([
    getServices(),
    getPlans("project"),
    getPosts(3),
    getFaqs(),
    getProjects(3),
  ]);

  return (
    <LandingMotion>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="home-rails" aria-hidden="true">
        <span className="rail rail-left" />
        <span className="rail rail-right" />
      </div>
      <Hero />
      <TrustedBy />
      <ShowcaseTabs />
      <Services services={services} compact />
      <AppShowcase />
      <ProjectsSection projects={projects} />
      <Products />
      <SecurityPerformance />
      <Pricing plans={plans} />
      <BlogCards posts={posts} />
      <FaqSection faqs={faqs} />
      <ContactSection services={services} />
    </LandingMotion>
  );
}
