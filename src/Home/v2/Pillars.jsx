import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeader } from "../../ui";
import { RECOVERY_SERVICES, CONSULTING_SERVICES, SPECIALIST_SERVICES } from "../../content/services";

function ServiceLink({ s }) {
  const Icon = s.icon;
  return (
    <li>
      <Link to={s.path} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/5">
        <Icon size={20} className="shrink-0 text-brand-300" aria-hidden="true" />
        <span className="text-ink-100 group-hover:text-white">{s.navTitle || s.title}</span>
        <ArrowRight size={16} className="ml-auto text-ink-500 transition group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
      </Link>
    </li>
  );
}

export default function Pillars() {
  return (
    <section className="bg-ink-950 bg-grid-dark py-16 md:py-24 text-white">
      <Container>
        <SectionHeader
          eyebrow="What we do"
          title="Two ways we help"
          intro="Get help when something has gone wrong, or get advice before it does."
          tone="dark"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white/5 p-7 md:p-9 ring-1 ring-white/10">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-300">When crypto goes wrong</p>
            <h3 className="mt-3 text-2xl md:text-3xl font-bold">Crypto recovery assistance</h3>
            <p className="mt-3 text-ink-300 leading-relaxed">
              We find out why funds are stuck, trace where they went and take the right steps with platforms, police and lawyers.
            </p>
            <ul className="mt-6 grid gap-1 sm:grid-cols-2">
              {RECOVERY_SERVICES.map((s) => <ServiceLink key={s.slug} s={s} />)}
            </ul>
            <Link to="/crypto-recovery" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50">
              Explore recovery help <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-3xl bg-white/5 p-7 md:p-9 ring-1 ring-white/10">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-300">Before you make a move</p>
            <h3 className="mt-3 text-2xl md:text-3xl font-bold">Crypto consulting</h3>
            <p className="mt-3 text-ink-300 leading-relaxed">
              Plain-language guidance on long and short-term strategy, buying and selling safely and keeping your crypto secure.
            </p>
            <ul className="mt-6 grid gap-1 sm:grid-cols-2">
              {CONSULTING_SERVICES.map((s) => <ServiceLink key={s.slug} s={s} />)}
              {SPECIALIST_SERVICES.map((s) => <ServiceLink key={s.path} s={s} />)}
            </ul>
            <Link to="/crypto-consulting" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50">
              Explore consulting <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
