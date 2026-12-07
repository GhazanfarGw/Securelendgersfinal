import { Link } from "react-router-dom";
import { ArrowRight, Lock, ShieldCheck, Scale } from "lucide-react";
import TraceVisual from "../../components/visuals/TraceVisual";
import { ButtonLink, Container } from "../../ui";
import { RECOVERY_SERVICES } from "../../content/services";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-ink-50 bg-grid-faint">
      <div aria-hidden="true" className="absolute -left-40 -top-24 h-[30rem] w-[30rem] rounded-full bg-brand-200/60 blur-3xl" />
      <div aria-hidden="true" className="absolute right-0 bottom-0 h-[22rem] w-[22rem] rounded-full bg-emerald-200/30 blur-3xl" />
      <Container className="relative pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink-700 ring-1 ring-ink-200 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-soft" />
              Crypto specialists · 10 years in crypto
            </span>
            <h1 className="mt-6 text-[2.6rem] leading-[1.05] md:text-6xl lg:text-[4.1rem] font-extrabold tracking-tight text-ink-900">
              Crypto stuck, frozen or stolen? <span className="text-brand-600">Get expert help.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink-600 max-w-xl">
              We help when crypto goes wrong: stuck withdrawals, frozen exchange accounts, scams and lost wallet access.
              And we give clear, honest consulting on buying, selling and investing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/case-review" size="lg" arrow>
                Start your case review
              </ButtonLink>
              <ButtonLink to="/crypto-consulting" size="lg" variant="secondary">
                Talk to a crypto consultant
              </ButtonLink>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3 text-sm text-ink-600">
              <li className="flex items-center gap-2"><Lock size={16} className="text-brand-600" aria-hidden="true" /> Confidential review</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-600" aria-hidden="true" /> No seed phrases, ever</li>
              <li className="flex items-center gap-2"><Scale size={16} className="text-brand-600" aria-hidden="true" /> Honest, no false promises</li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <TraceVisual className="lg:ml-8" />
          </div>
        </div>

        {/* Quick issue picker */}
        <div className="mt-16 md:mt-20">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500">What happened? Choose your situation</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RECOVERY_SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.slug}
                  to={s.path}
                  className="group flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 ring-1 ring-ink-200 transition hover:ring-brand-400 hover:shadow-[0_16px_32px_-20px_rgba(11,75,240,0.6)]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-ink-900">{s.navTitle}</span>
                  <ArrowRight size={18} className="ml-auto text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
