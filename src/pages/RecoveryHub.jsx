import { Link } from "react-router-dom";
import { ArrowRight, CircleCheck, CircleX, Lock, ShieldCheck, Scale, TriangleAlert } from "lucide-react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import FaqList, { faqSchema } from "../components/FaqList";
import { RECOVERY_HUB_FAQS } from "../content/faqs";
import CtaBand from "../components/CtaBand";
import TraceVisual from "../components/visuals/TraceVisual";
import { Container, Eyebrow, SectionHeader, ButtonLink, Breadcrumbs } from "../ui";
import { RECOVERY_SERVICES, RECOVERY_PROCESS, RECOVERY_SCAM_RED_FLAGS } from "../content/services";
import { SITE_URL, providerRef, breadcrumbSchema } from "../seo/site";

const CAN = [
  "Find out why a platform is holding your money",
  "Trace funds across wallets, swaps and bridges",
  "Prepare evidence for exchanges, police and lawyers",
  "Escalate through formal complaint and regulator routes",
  "Guide you through wallet access recovery",
  "Help you secure what you still have",
];

const CANNOT = [
  "Reverse a blockchain transaction",
  "Guarantee that funds will be recovered",
  "Force a platform to release or freeze funds without due process",
  "Log in to your accounts or wallets for you",
  "Replace the police or a lawyer",
];


export default function RecoveryHub() {
  const url = `${SITE_URL}/crypto-recovery`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Crypto Recovery", path: "/crypto-recovery" },
  ];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Crypto recovery assistance",
      serviceType: "Crypto recovery assistance",
      description:
        "Help with stuck crypto withdrawals, frozen exchange accounts, scams and hacks, lost wallet access, misdirected transfers and collapsed-exchange claims.",
      url,
      provider: providerRef,
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Crypto recovery services",
        itemListElement: RECOVERY_SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.navTitle, url: `${SITE_URL}${s.path}` },
        })),
      },
    },
    faqSchema(RECOVERY_HUB_FAQS),
    breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.path}` }))),
  ];

  return (
    <PageShell>
      <SEO
        title="Crypto Recovery Services & Help | Secure Ledger Solutions"
        description="Withdrawal stuck, account frozen, scammed or locked out of your wallet? Our specialists trace funds, prepare evidence and escalate with platforms. Honest reviews."
        url={url}
        image={`${SITE_URL}/og/crypto-recovery.jpg`}
        schema={schema}
      />

      <section className="relative overflow-hidden bg-ink-50 bg-grid-faint">
        <div aria-hidden="true" className="absolute -left-40 top-20 h-[26rem] w-[26rem] rounded-full bg-brand-200/50 blur-3xl" />
        <Container className="relative py-12 md:py-20">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Crypto recovery assistance</Eyebrow>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight text-ink-900">
                Crypto recovery help for stuck, frozen and stolen funds
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-600">
                Withdrawal on hold, account frozen, scammed or locked out of your wallet? Our specialists, with 10 years in
                crypto, find out what happened, trace where funds went and take the right steps with platforms and
                authorities. No false promises: an honest assessment and a clear plan.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/case-review" size="lg" arrow>Start case review</ButtonLink>
                <ButtonLink href="#situations" size="lg" variant="secondary">Find your situation</ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-600">
                <li className="flex items-center gap-2"><Lock size={16} className="text-brand-600" aria-hidden="true" /> Confidential</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-600" aria-hidden="true" /> No seed phrases or passwords</li>
                <li className="flex items-center gap-2"><Scale size={16} className="text-brand-600" aria-hidden="true" /> No guaranteed-recovery promises</li>
              </ul>
            </div>
            <TraceVisual className="lg:ml-6" />
          </div>
        </Container>
      </section>

      <section id="situations" className="scroll-mt-32 py-16 md:py-24">
        <Container>
          <SectionHeader eyebrow="Choose your situation" title="What happened to your crypto?" intro="Pick the closest match to see how we help, or start a case review and we will work it out together." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RECOVERY_SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.slug} to={s.path} className="group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-ink-200 transition hover:-translate-y-1 hover:ring-brand-300 hover:shadow-[0_30px_50px_-30px_rgba(6,13,34,0.4)]">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 group-hover:bg-brand-600 group-hover:text-white transition">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-ink-900">{s.navTitle}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{s.navDesc}</p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                    How we help <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-24">
        <Container>
          <SectionHeader eyebrow="Straight talk" title="What we can do, and what nobody can" intro="Honesty is the best protection against the fake recovery firms that target people who have already lost money." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 ring-1 ring-ink-200">
              <h3 className="text-xl font-bold text-ink-900">What we do</h3>
              <ul className="mt-6 space-y-3.5">
                {CAN.map((c) => (
                  <li key={c} className="flex gap-3 text-ink-700">
                    <CircleCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-8 ring-1 ring-ink-200">
              <h3 className="text-xl font-bold text-ink-900">What no honest firm can do</h3>
              <ul className="mt-6 space-y-3.5">
                {CANNOT.map((c) => (
                  <li key={c} className="flex gap-3 text-ink-700">
                    <CircleX size={20} className="mt-0.5 shrink-0 text-rose-500" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader eyebrow="Our process" title="Five careful steps" intro="You always know what we are doing and why." />
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {RECOVERY_PROCESS.map((p, i) => (
              <li key={p.title} className="rounded-2xl bg-ink-50 p-5 ring-1 ring-ink-100">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-semibold text-ink-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="rounded-3xl bg-amber-50 p-7 md:p-10 ring-1 ring-amber-200">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <TriangleAlert size={28} className="text-amber-600" aria-hidden="true" />
                <h2 className="mt-4 text-2xl md:text-3xl font-bold text-ink-900">Protect yourself from recovery scams</h2>
                <p className="mt-3 leading-relaxed text-ink-600">
                  The FBI has repeatedly warned about fake recovery companies and fake law firms that target scam victims.
                  These are the warning signs, and they apply to anyone, including people who claim to be us.
                </p>
              </div>
              <ul className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
                {RECOVERY_SCAM_RED_FLAGS.map((f) => (
                  <li key={f} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink-100 text-ink-700">
                    <TriangleAlert size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="FAQ" title="Crypto recovery questions" align="left" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={RECOVERY_HUB_FAQS} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </PageShell>
  );
}
