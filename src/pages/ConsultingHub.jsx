import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, TrendingUp, Activity, Building, Users, MessageSquare, ShieldCheck, Target, Newspaper } from "lucide-react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import FaqList, { faqSchema } from "../components/FaqList";
import { CONSULTING_HUB_FAQS } from "../content/faqs";
import CtaBand from "../components/CtaBand";
import PlanVisual from "../components/visuals/PlanVisual";
import { Container, Eyebrow, SectionHeader, ButtonLink, Breadcrumbs } from "../ui";
import { CONSULTING_SERVICES, SPECIALIST_SERVICES } from "../content/services";
import { SITE_URL, providerRef, breadcrumbSchema } from "../seo/site";

const AUDIENCES = [
  { icon: GraduationCap, title: "Beginners", text: "Understand how crypto works and buy your first coins safely." },
  { icon: TrendingUp, title: "Long-term investors", text: "Build a core portfolio with clear allocation and rebalancing rules." },
  { icon: Activity, title: "Active traders", text: "Add position sizing, exit rules and loss limits to your trading." },
  { icon: Building, title: "Businesses", text: "Crypto payments, treasury and stablecoins, with the new rules in mind." },
  { icon: Users, title: "Families", text: "Inheritance planning and safe access for the people who matter." },
];

const PRINCIPLES = [
  { icon: MessageSquare, title: "Plain language", text: "No jargon, no hype. You will understand every recommendation." },
  { icon: Target, title: "Risk first", text: "We start with what you can afford to lose, then plan for gains." },
  { icon: ShieldCheck, title: "You stay in control", text: "Your accounts, your keys, your decisions." },
  { icon: Newspaper, title: "Market-aware", text: "Advice shaped by current conditions and regulation, not old rules of thumb." },
];


export default function ConsultingHub() {
  const url = `${SITE_URL}/crypto-consulting`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Crypto Consulting", path: "/crypto-consulting" },
  ];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Crypto consulting",
      serviceType: "Crypto consulting",
      description: "Crypto investment strategy, safe buying and selling, portfolio reviews and wallet security guidance.",
      url,
      provider: providerRef,
      areaServed: "Worldwide",
    },
    faqSchema(CONSULTING_HUB_FAQS),
    breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.path}` }))),
  ];

  return (
    <PageShell>
      <SEO
        title="Crypto Consultant: Strategy, Buying & Selling | Secure Ledger Solutions"
        description="Crypto consulting from specialists with 10 years in the market: long and short-term strategy, safe buying and selling, portfolio reviews and wallet security."
        url={url}
        image={`${SITE_URL}/og/crypto-consulting.jpg`}
        schema={schema}
      />

      <section className="relative overflow-hidden bg-ink-50 bg-grid-faint">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-emerald-200/40 blur-3xl" />
        <Container className="relative py-12 md:py-20">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Crypto consulting</Eyebrow>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight text-ink-900">
                Crypto consulting from people with 10 years in crypto
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-600">
                Buying your first Bitcoin, managing a growing portfolio or deciding when to sell? We give you clear,
                plain-language guidance and a written plan, covering long-term holdings, short-term trading rules and
                how to keep your crypto safe.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/case-review" state={{ issue: "crypto-investment-consulting" }} size="lg" arrow>Book a consultation</ButtonLink>
                <ButtonLink href="#services" size="lg" variant="secondary">See services</ButtonLink>
              </div>
            </div>
            <PlanVisual className="lg:ml-8" />
          </div>
        </Container>
      </section>

      <section id="services" className="scroll-mt-32 py-16 md:py-24">
        <Container>
          <SectionHeader eyebrow="Services" title="How we can help" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {CONSULTING_SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.slug} to={s.path} className="group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-ink-200 transition hover:-translate-y-1 hover:ring-brand-300 hover:shadow-[0_30px_50px_-30px_rgba(6,13,34,0.4)]">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 group-hover:bg-brand-600 group-hover:text-white transition">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-ink-900">{s.navTitle}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{s.navDesc}</p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                    Learn more <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {SPECIALIST_SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.path} to={s.path} className="group flex items-center gap-4 rounded-2xl bg-ink-50 p-5 ring-1 ring-ink-100 hover:ring-brand-200">
                  <Icon size={22} className="shrink-0 text-brand-600" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-ink-900 group-hover:text-brand-700">{s.title}</span>
                    <span className="block text-sm text-ink-500">{s.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-ink-950 bg-grid-dark py-16 md:py-24 text-white">
        <Container>
          <SectionHeader eyebrow="Who we work with" title="Advice that fits where you are" tone="dark" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {AUDIENCES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <Icon size={24} className="text-brand-300" aria-hidden="true" />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader eyebrow="How we advise" title="Four principles behind every plan" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white p-6 ring-1 ring-ink-200">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-ink-500 max-w-3xl mx-auto">
            Crypto is volatile and you can lose money. Our consulting is general guidance to help you decide; it is not a
            promise of returns.
          </p>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="FAQ" title="Consulting questions" align="left" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={CONSULTING_HUB_FAQS} />
          </div>
        </Container>
      </section>

      <CtaBand
        title="Get a clear plan for your crypto"
        text="Tell us where you are and what you want to achieve. We will suggest the right next step."
        primary={{ label: "Book a consultation", to: "/case-review" }}
      />
    </PageShell>
  );
}
