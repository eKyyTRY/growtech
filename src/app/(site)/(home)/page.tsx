import { AppShowcase } from "@/components/AppShowcase";
import { BlogCards } from "@/components/BlogCards";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { LandingMotion } from "@/components/LandingMotion";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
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
      <Hero />
      <TrustedBy />
      <Services services={services} />
      <AppShowcase />
      <Process />
      <Pricing plans={plans} />
      <BlogCards posts={posts} />
      <FaqSection faqs={faqs} />
      <ContactSection services={services} />
    </LandingMotion>
  );
}
