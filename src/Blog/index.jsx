import React from "react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import CtaBand from "../components/CtaBand";
import Dashboard from "./Dashboard";
import { SITE_URL, organizationSchema, breadcrumbSchema } from "../seo/site";
import { blogs } from "./data/blogboxes";

function Index() {
  const url = `${SITE_URL}/blog`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Secure Ledger Solutions Insights",
      description:
        "Guides on crypto recovery, scams, stuck withdrawals, safe investing and crypto regulation from a team with 10 years in crypto.",
      url,
      publisher: organizationSchema,
      blogPost: blogs.slice(0, 10).map((b) => ({
        "@type": "BlogPosting",
        headline: b.title,
        url: `${SITE_URL}/${b.slug}`,
      })),
    },
    breadcrumbSchema([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Insights", url },
    ]),
  ];

  return (
    <PageShell>
      <SEO
        title="Crypto Guides: Scams, Recovery & Investing | Secure Ledger Solutions"
        description="Practical crypto guides on recovery scams, stuck withdrawals, frozen accounts, safe buying and selling, investment strategy and new regulation."
        url={url}
        image={`${SITE_URL}/og-image.jpg`}
        schema={schema}
      />
      <Dashboard />
      <CtaBand />
    </PageShell>
  );
}

export default Index;
