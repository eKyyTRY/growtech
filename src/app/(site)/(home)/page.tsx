import { AppShowcase } from "@/components/AppShowcase";
import { BlogCards } from "@/components/BlogCards";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { LandingMotion } from "@/components/LandingMotion";
import { Pricing } from "@/components/Pricing";
import { Products } from "@/components/Products";
import { Services } from "@/components/Services";
import { ShowcaseTabs } from "@/components/ShowcaseTabs";
import { TrustedBy } from "@/components/TrustedBy";
import { getFaqs, getPlans, getPosts, getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, plans, posts, faqs] = await Promise.all([
    getServices(),
    getPlans(),
    getPosts(3),
    getFaqs(),
  ]);

  return (
    <LandingMotion>
      <div className="home-rails" aria-hidden="true">
        <span className="rail rail-left" />
        <span className="rail rail-right" />
      </div>
      <Hero />
      <TrustedBy />
      <ShowcaseTabs />
      <Services services={services} compact />
      <AppShowcase />
      <Products />
      <Pricing plans={plans} />
      <BlogCards posts={posts} />
      <FaqSection faqs={faqs} />
      <ContactSection services={services} />
    </LandingMotion>
  );
}
