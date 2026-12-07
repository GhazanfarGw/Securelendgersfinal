import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingDown, Landmark, Hourglass, TriangleAlert } from "lucide-react";
import { Container, SectionHeader } from "../ui";

// Monthly market briefing shown on the homepage.
// Update BRIEFING_DATE and the four items once a month (see the content
// calendar in docs/marketing/GROWTH-PLAN.md). Fresh, dated content gives
// visitors a reason to return and signals freshness to search engines.
// Keep it factual: no price targets and no investment advice.
const BRIEFING_DATE = "December 7, 2026";

const items = [
  {
    icon: TrendingDown,
    tag: "Market",
    title: "Prices are down and fear is high",
    text:
      "Bitcoin is trading at less than half of its October 2025 peak, and sentiment gauges have been sitting in “extreme fear”. Markets like this push people into rushed decisions: panic selling, or chasing anyone who promises fixed returns. A written plan with exit rules keeps emotions out of it.",
    link: { to: "/crypto-investment-consulting", label: "Get a plan for this market" },
  },
  {
    icon: Hourglass,
    tag: "Platforms",
    title: "Slow withdrawals are an early warning",
    text:
      "FTX, Celsius and BlockFi all failed during falling markets, and slower withdrawals were among the first signs. If your platform keeps “reviewing” withdrawals or changing its limits, act early: ask for the reason in writing and keep records.",
    link: { to: "/stuck-crypto-withdrawal", label: "Withdrawal stuck? See what to do" },
  },
  {
    icon: TriangleAlert,
    tag: "Scams",
    title: "Fake platforms and fake “recovery” firms",
    text:
      "The FBI has repeatedly warned about fake investment platforms that invent withdrawal fees, and about fake recovery firms and law firms that target the victims afterwards. Never pay to release your own money, and never share your seed phrase.",
    link: { to: "/crypto-scam-recovery", label: "Scammed? Do these four things now" },
  },
  {
    icon: Landmark,
    tag: "Regulation",
    title: "US stablecoin rules take effect on January 18, 2027",
    text:
      "The GENIUS Act, signed in July 2025, takes effect on January 18, 2027, together with the OCC's final rule for payment stablecoin issuers. Expect tighter reserve, redemption and AML checks. If you hold or settle in stablecoins, check which issuers you rely on.",
    link: { to: "/genius-act-stablecoin-law-explained", label: "Read: the GENIUS Act explained" },
  },
];

const MarketUpdate = () => {
  return (
    <section aria-labelledby="market-briefing-heading" className="bg-ink-50 py-16 md:py-24">
      <Container>
        <SectionHeader
          eyebrow={`Market briefing · ${BRIEFING_DATE}`}
          title={<span id="market-briefing-heading">What today's market means for your crypto</span>}
          intro="Four developments worth knowing about right now, explained in plain language."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="flex flex-col rounded-3xl bg-white p-7 ring-1 ring-ink-200 transition hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(6,13,34,0.4)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{item.tag}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold leading-snug text-ink-900">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-600">{item.text}</p>
                <Link to={item.link.to} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:gap-2.5 transition-all">
                  {item.link.label} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-ink-400">
          General market information as of {BRIEFING_DATE}. Not investment, legal or tax advice.
        </p>
      </Container>
    </section>
  );
};

export default MarketUpdate;
