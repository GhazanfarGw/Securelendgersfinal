import React from "react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import FaqList, { faqSchema } from "../components/FaqList";
import CtaBand from "../components/CtaBand";
import { Container, SectionHeader } from "../ui";
import { organizationSchema, websiteSchema, SITE_URL } from "../seo/site";
import HomeHero from "./v2/HomeHero";
import TrustStrip from "./v2/TrustStrip";
import HowItWorks from "./v2/HowItWorks";
import Pillars from "./v2/Pillars";
import ConsultingSpotlight from "./v2/ConsultingSpotlight";
import LatestInsights from "./v2/LatestInsights";
import HOME_FAQS from "./v2/homeFaqs";
import MarketUpdate from "./MarketUpdate";

function Index() {
  const schema = [organizationSchema, websiteSchema, faqSchema(HOME_FAQS)];

  return (
    <PageShell>
      <SEO
        title="Crypto Recovery Help & Crypto Consulting | Secure Ledger Solutions"
        description="Crypto withdrawal stuck, account frozen, scammed or locked out of your wallet? Get expert help from a team with 10 years in crypto, plus honest consulting."
        url={`${SITE_URL}/`}
        image={`${SITE_URL}/og-image.jpg`}
        schema={schema}
      />
      <HomeHero />
      <TrustStrip />
      <HowItWorks />
      <Pillars />
      <ConsultingSpotlight />
      <MarketUpdate />
      <LatestInsights />
      <section className="bg-ink-50 py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="FAQ" title="Common questions" align="left" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={HOME_FAQS} />
          </div>
        </Container>
      </section>
      <CtaBand />
    </PageShell>
  );
}

export default Index;
