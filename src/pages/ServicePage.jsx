import { Link } from "react-router-dom";
import {
  ArrowRight,
  CircleCheck,
  ClipboardList,
  Lock,
  ShieldCheck,
  Scale,
  TriangleAlert,
  BookOpen,
  Siren,
} from "lucide-react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import FaqList, { faqSchema } from "../components/FaqList";
import CtaBand from "../components/CtaBand";
import NotFound from "../components/NotFound";
import { Container, Eyebrow, SectionHeader, ButtonLink, Breadcrumbs } from "../ui";
import { findService, RECOVERY_PROCESS, RECOVERY_SCAM_RED_FLAGS } from "../content/services";
import { SITE_URL, providerRef, breadcrumbSchema } from "../seo/site";

const HUBS = {
  recovery: { name: "Crypto Recovery", path: "/crypto-recovery" },
  consulting: { name: "Crypto Consulting", path: "/crypto-consulting" },
};

export default function ServicePage({ slug }) {
  const s = findService(slug);
  if (!s) return <NotFound />;

  const hub = HUBS[s.group];
  const isRecovery = s.group === "recovery";
  const url = `${SITE_URL}${s.path}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: hub.name, path: hub.path },
    { name: s.navTitle, path: s.path },
  ];
  const Icon = s.icon;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.hero.title,
      serviceType: s.navTitle,
      description: s.seo.description,
      url,
      provider: providerRef,
      areaServed: "Worldwide",
      category: isRecovery ? "Crypto recovery assistance" : "Crypto consulting",
    },
    faqSchema(s.faqs),
    breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.path === "/" ? "/" : c.path}` }))),
  ];

  const related = (s.related || []).map(findService).filter(Boolean);

  return (
    <PageShell>
      <SEO title={s.seo.title} description={s.seo.description} url={url} image={`${SITE_URL}/og/${s.slug}.jpg`} schema={schema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-50 bg-grid-faint">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-200/50 blur-3xl" />
        <Container className="relative py-12 md:py-20">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Eyebrow>
                <Icon size={14} aria-hidden="true" /> {s.hero.eyebrow}
              </Eyebrow>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight text-ink-900">{s.hero.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-600 max-w-2xl">{s.hero.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/case-review" state={{ issue: s.slug }} size="lg" arrow>
                  {isRecovery ? "Start case review" : "Book a consultation"}
                </ButtonLink>
                <ButtonLink to="/contact-us" size="lg" variant="secondary">
                  Ask a question
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-600">
                <li className="flex items-center gap-2"><Lock size={16} className="text-brand-600" aria-hidden="true" /> Confidential</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-600" aria-hidden="true" /> No seed phrases or passwords</li>
                <li className="flex items-center gap-2"><Scale size={16} className="text-brand-600" aria-hidden="true" /> Honest assessment</li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              {s.urgent ? (
                <div className="rounded-3xl bg-white p-6 md:p-8 ring-1 ring-amber-200 shadow-[0_30px_60px_-30px_rgba(6,13,34,0.35)]">
                  <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-amber-700">
                    <Siren size={18} aria-hidden="true" /> {s.urgent.title}
                  </p>
                  <ol className="mt-5 space-y-4">
                    {s.urgent.steps.map((step, i) => (
                      <li key={step} className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-800">{i + 1}</span>
                        <span className="text-ink-700 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="rounded-3xl bg-white p-6 md:p-8 ring-1 ring-ink-200 shadow-[0_30px_60px_-30px_rgba(6,13,34,0.35)]">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-700">Sound familiar?</p>
                  <ul className="mt-5 space-y-4">
                    {s.symptoms.map((item) => (
                      <li key={item} className="flex gap-3">
                        <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                        <span className="text-ink-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/case-review" state={{ issue: s.slug }} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:gap-2.5 transition-all">
                    This is my situation <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Symptoms (shown here when the hero card is used for urgent steps) */}
      {s.urgent && (
        <section className="py-16 md:py-20">
          <Container>
            <SectionHeader eyebrow="Sound familiar?" title="Common situations we see" align="left" />
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {s.symptoms.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-ink-50 p-5 ring-1 ring-ink-100">
                  <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                  <span className="text-ink-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Causes / what's covered */}
      <section className={`py-16 md:py-24 ${s.urgent ? "bg-ink-50" : ""}`}>
        <Container>
          <SectionHeader
            eyebrow={isRecovery ? "Why it happens" : "What's included"}
            title={s.causesTitle || "The usual reasons behind it"}
            align="left"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.causes.map((c, i) => (
              <div key={c.title} className="rounded-2xl bg-white p-6 ring-1 ring-ink-200 transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(6,13,34,0.35)]">
                <span className="text-sm font-bold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink-900">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How we help */}
      <section className="bg-ink-950 bg-grid-dark py-16 md:py-24 text-white">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeader
                eyebrow={isRecovery ? "How we help" : "How it works"}
                title={s.helpTitle || "What we do for you"}
                intro={isRecovery ? "Practical, documented steps, handled by specialists with 10 years in crypto." : "Clear, practical guidance from specialists with 10 years in crypto."}
                align="left"
                tone="dark"
              />
            </div>
          </div>
          <ol className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
            {s.help.map((h, i) => (
              <li key={h.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-300">{h.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Recovery process */}
      {isRecovery && (
        <section className="py-16 md:py-24">
          <Container>
            <SectionHeader eyebrow="Our process" title="From first message to a clear plan" intro="Every case follows the same careful steps, so you always know what happens next." />
            <ol className="mt-12 grid gap-4 md:grid-cols-5">
              {RECOVERY_PROCESS.map((p, i) => (
                <li key={p.title} className="relative rounded-2xl bg-ink-50 p-5 ring-1 ring-ink-100">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">Step {i + 1}</span>
                  <h3 className="mt-2 font-semibold text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}

      {/* Prepare + honest expectations */}
      <section className={`py-16 md:py-24 ${isRecovery ? "bg-ink-50" : ""}`}>
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-7 md:p-9 ring-1 ring-ink-200">
            <ClipboardList size={26} className="text-brand-600" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold text-ink-900">What to have ready</h2>
            <p className="mt-2 text-ink-600">You do not need everything to get started. Send what you have.</p>
            <ul className="mt-6 space-y-3">
              {s.prepare.map((p) => (
                <li key={p} className="flex gap-3 text-ink-700">
                  <CircleCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-brand-600 p-7 md:p-9 text-white">
            <Scale size={26} className="text-brand-100" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">What to expect, honestly</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-50">{s.honest}</p>
            <ButtonLink to="/case-review" state={{ issue: s.slug }} variant="light" className="mt-8" arrow>
              {isRecovery ? "Get your case reviewed" : "Book a consultation"}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Recovery scam red flags */}
      {isRecovery && (
        <section className="py-16 md:py-20">
          <Container>
            <div className={`rounded-3xl p-7 md:p-10 ring-1 ${s.warning ? "bg-amber-50 ring-amber-200" : "bg-white ring-ink-200"}`}>
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <TriangleAlert size={28} className="text-amber-600" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl md:text-3xl font-bold text-ink-900">How to spot a fake “recovery” service</h2>
                  <p className="mt-3 leading-relaxed text-ink-600">
                    Scam victims are often targeted a second time by fake recovery firms. The FBI has warned about these
                    schemes repeatedly. Walk away if you see any of these signs, including from anyone claiming to be us.
                  </p>
                </div>
                <ul className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
                  {RECOVERY_SCAM_RED_FLAGS.map((f) => (
                    <li key={f} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink-100 text-ink-700">
                      <TriangleAlert size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Related reading */}
      {s.articles && (
        <section className="pb-4">
          <Container>
            {s.articles.map((a) => (
              <Link key={a.path} to={a.path} className="group flex items-center gap-4 rounded-2xl bg-ink-50 p-5 ring-1 ring-ink-100 hover:ring-brand-200">
                <BookOpen size={22} className="shrink-0 text-brand-600" aria-hidden="true" />
                <span className="font-semibold text-ink-900 group-hover:text-brand-700">Guide: {a.title}</span>
                <ArrowRight size={18} className="ml-auto shrink-0 text-brand-600" aria-hidden="true" />
              </Link>
            ))}
          </Container>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="FAQ" title="Questions people ask us" align="left" />
            <p className="mt-4 text-ink-600">
              More answers on our <Link to="/faqs" className="font-semibold text-brand-700 underline underline-offset-4">FAQ page</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={s.faqs} />
          </div>
        </Container>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="pb-4">
          <Container>
            <h2 className="text-2xl font-bold text-ink-900">Related help</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((r) => {
                const RIcon = r.icon;
                return (
                  <Link key={r.slug} to={r.path} className="group rounded-2xl bg-white p-6 ring-1 ring-ink-200 transition hover:ring-brand-300 hover:shadow-[0_20px_40px_-24px_rgba(6,13,34,0.35)]">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                      <RIcon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-semibold text-ink-900 group-hover:text-brand-700">{r.navTitle}</h3>
                    <p className="mt-1 text-sm text-ink-500">{r.navDesc}</p>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      <CtaBand
        title={isRecovery ? "Let a specialist look at your case" : "Talk to a crypto consultant"}
        primary={isRecovery ? { label: "Start case review", to: "/case-review" } : { label: "Book a consultation", to: "/case-review" }}
      />
    </PageShell>
  );
}
