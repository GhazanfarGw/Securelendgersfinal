import { Link } from "react-router-dom";
import { ArrowRight, Scale, KeyRound, Lock, MessageSquare, MapPin, ShieldAlert, TrendingUp, PhoneOff } from "lucide-react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import CtaBand from "../components/CtaBand";
import { Container, Eyebrow, SectionHeader, Breadcrumbs } from "../ui";
import { SITE_URL, organizationSchema, breadcrumbSchema } from "../seo/site";

const PRINCIPLES = [
  { icon: Scale, title: "Honesty over promises", text: "We tell you what is realistic, including when a case is unlikely to succeed. We never guarantee recovery or returns." },
  { icon: KeyRound, title: "Your keys stay yours", text: "We never ask for seed phrases, private keys or passwords." },
  { icon: Lock, title: "Confidential by default", text: "Your details are used only to review and work on your case." },
  { icon: MessageSquare, title: "Plain language", text: "Crypto is complicated. Our explanations are not." },
];

export default function About() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About us", path: "/about-us" },
  ];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Secure Ledger Solutions",
      url: `${SITE_URL}/about-us`,
      mainEntity: organizationSchema,
    },
    breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.path}` }))),
  ];

  return (
    <PageShell>
      <SEO
        title="About Us: Crypto Recovery & Consulting | Secure Ledger Solutions"
        description="A team with 10 years in crypto, helping people and businesses with stuck or stolen funds, lost wallet access and clear investment decisions."
        url={`${SITE_URL}/about-us`}
        image={`${SITE_URL}/og/about-us.jpg`}
        schema={schema}
      />

      <section className="relative overflow-hidden bg-ink-950 bg-grid-dark text-white">
        <div aria-hidden="true" className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-600/40 blur-3xl" />
        <Container className="relative py-14 md:py-24">
          <div className="[&_a]:text-ink-300 [&_span]:text-ink-300">
            <Breadcrumbs items={crumbs} />
          </div>
          <div className="mt-8 max-w-3xl">
            <Eyebrow tone="dark">About us</Eyebrow>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-[1.06] tracking-tight">
              10 years in crypto. One job: help you get it right.
            </h1>
            <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink-300">
              Secure Ledger Solutions is a team of crypto specialists. We help people and businesses when crypto goes
              wrong, with stuck withdrawals, frozen accounts, scams and lost access, and we help them make better
              decisions before it does.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          <Link to="/crypto-recovery" className="group rounded-3xl bg-ink-50 p-8 md:p-10 ring-1 ring-ink-100 hover:ring-brand-200">
            <ShieldAlert size={30} className="text-brand-600" aria-hidden="true" />
            <h2 className="mt-5 text-2xl md:text-3xl font-bold text-ink-900">Crypto recovery assistance</h2>
            <p className="mt-3 leading-relaxed text-ink-600">
              Stuck withdrawals, frozen accounts, scams and hacks, lost wallet access, misdirected transfers and
              collapsed-exchange claims. We investigate, document and escalate.
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
              Recovery services <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
          <Link to="/crypto-consulting" className="group rounded-3xl bg-ink-50 p-8 md:p-10 ring-1 ring-ink-100 hover:ring-brand-200">
            <TrendingUp size={30} className="text-emerald-600" aria-hidden="true" />
            <h2 className="mt-5 text-2xl md:text-3xl font-bold text-ink-900">Crypto consulting</h2>
            <p className="mt-3 leading-relaxed text-ink-600">
              Investment strategy for the long and short term, safe buying and selling, portfolio reviews and wallet
              security, in plain language.
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
              Consulting services <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-24">
        <Container>
          <SectionHeader eyebrow="How we work" title="The principles we work by" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white p-6 ring-1 ring-ink-200">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeader eyebrow="What we are not" title="Clear about our role" align="left" />
            <ul className="mt-8 space-y-4 text-ink-700">
              <li className="flex gap-3"><Scale size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" /> We are not a law firm or a government agency. When your case needs a lawyer or the police, we tell you and help you prepare.</li>
              <li className="flex gap-3"><PhoneOff size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" /> We do not cold-call scam victims or contact people out of the blue offering to recover their money.</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-ink-950 bg-grid-dark p-8 md:p-10 text-white">
            <h2 className="text-2xl font-bold">Our offices</h2>
            <ul className="mt-6 space-y-5">
              <li className="flex gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
                <span><span className="block font-semibold">London</span><span className="text-ink-300">Office 6, 33 Queen St, London EC4R 1AP, United Kingdom</span></span>
              </li>
              <li className="flex gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
                <span><span className="block font-semibold">Cleveland</span><span className="text-ink-300">15813 Waterloo Rd, Cleveland, OH 44110, USA</span></span>
              </li>
            </ul>
            <p className="mt-6 text-sm text-ink-400">We work with clients worldwide.</p>
          </div>
        </Container>
      </section>

      <CtaBand />
    </PageShell>
  );
}
