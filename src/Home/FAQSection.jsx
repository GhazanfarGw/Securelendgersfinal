import React from "react";
import { ShieldAlert, TrendingUp, ClipboardList, Building2, HelpCircle } from "lucide-react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import FaqList, { faqSchema } from "../components/FaqList";
import CtaBand from "../components/CtaBand";
import { Container, Eyebrow, Breadcrumbs } from "../ui";
import HOME_FAQS from "./v2/homeFaqs";
import { RECOVERY_HUB_FAQS, CONSULTING_HUB_FAQS, PROCESS_FAQS, SPECIALIST_FAQS } from "../content/faqs";
import { SITE_URL, breadcrumbSchema } from "../seo/site";

// The same question can appear on more than one page (homepage, hubs); on
// this page each question is shown once, in the first group that has it.
const seen = new Set();
const uniq = (list) =>
  list.filter((f) => {
    if (seen.has(f.q)) return false;
    seen.add(f.q);
    return true;
  });

const GROUPS = [
  { id: "general", title: "General", icon: HelpCircle, faqs: uniq(HOME_FAQS) },
  { id: "recovery", title: "Crypto recovery", icon: ShieldAlert, faqs: uniq(RECOVERY_HUB_FAQS) },
  { id: "working-with-us", title: "Working with us", icon: ClipboardList, faqs: uniq(PROCESS_FAQS) },
  { id: "consulting", title: "Crypto consulting", icon: TrendingUp, faqs: uniq(CONSULTING_HUB_FAQS) },
  { id: "specialist", title: "OTC, custody and security", icon: Building2, faqs: uniq(SPECIALIST_FAQS) },
];

const ALL_FAQS = GROUPS.flatMap((g) => g.faqs);

const FAQSection = () => {
  const url = `${SITE_URL}/faqs`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "FAQs", path: "/faqs" },
  ];

  return (
    <PageShell>
      <SEO
        title="Crypto Recovery & Consulting FAQs | Secure Ledger Solutions"
        description="Answers about stuck withdrawals, frozen accounts, scam recovery, costs, timelines, confidentiality and crypto consulting. We never ask for your seed phrase."
        url={url}
        schema={[faqSchema(ALL_FAQS), breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.path}` })))]}
      />

      <section className="relative overflow-hidden bg-ink-50 bg-grid-faint">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
        <Container className="relative py-12 md:py-20">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 max-w-3xl">
            <Eyebrow>FAQs</Eyebrow>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-[1.08] tracking-tight text-ink-900">
              Frequently asked questions
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Straight answers about crypto recovery, costs and timelines, how we work and our consulting services.
            </p>
          </div>
          <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-2">
            {GROUPS.map(({ id, title, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-700 ring-1 ring-ink-200 hover:ring-brand-300 hover:text-brand-700"
              >
                <Icon size={16} className="text-brand-600" aria-hidden="true" />
                {title}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container className="space-y-16">
          {GROUPS.map(({ id, title, icon: Icon, faqs }) => (
            <div key={id} id={id} className="scroll-mt-32 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight text-ink-900">{title}</h2>
              </div>
              <div className="lg:col-span-8">
                <FaqList faqs={faqs} />
              </div>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand title="Still have a question?" text="Tell us about your situation and a specialist will reply. Confidential, and we never ask for your seed phrase." />
    </PageShell>
  );
};

export default FAQSection;
