import React from "react";
import { Link } from "react-router-dom";
import { TrendingDown, Landmark, Scale, ShieldAlert } from "lucide-react";

// Monthly market briefing shown on the homepage.
// Update BRIEFING_DATE and the four items once a month (see the content
// calendar in docs/marketing/GROWTH-PLAN.md). Fresh, dated content gives
// visitors a reason to return and signals freshness to search engines.
// Keep it factual: no price targets and no investment advice.
const BRIEFING_DATE = "December 7, 2026";

const items = [
  {
    icon: TrendingDown,
    tag: "Liquidity",
    title: "Volatility is back, and order books are thinner",
    text:
      "Bitcoin is trading at less than half of its October 2025 peak, and sentiment gauges have been sitting in “extreme fear”. In falling markets, order-book depth thins out, so a large market order moves the price further. Quoted OTC block trades and staged execution across several venues keep slippage under control.",
    link: { to: "/liquidity-management", label: "How we execute large orders" },
  },
  {
    icon: Landmark,
    tag: "Stablecoins",
    title: "US stablecoin rules take effect on January 18, 2027",
    text:
      "The GENIUS Act, signed in July 2025, takes effect on January 18, 2027, together with the OCC's final rule for payment stablecoin issuers. Expect tighter reserve, redemption and AML checks from issuers and service providers. If you settle in stablecoins, review which coins and issuers your treasury relies on.",
    link: { to: "/genius-act-stablecoin-law-explained", label: "Read: the GENIUS Act explained" },
  },
  {
    icon: Scale,
    tag: "Regulation",
    title: "US market-structure law is still unsettled",
    text:
      "The CLARITY Act passed the House in July 2025 but failed a Senate procedural vote in September 2026. Agency rulemaking is filling the gap, including the SEC's proposed custody framework for advisers and funds. In Europe, MiCA's transition period ended on July 1, 2026, so EU counterparties now need CASP authorisation.",
    link: { to: "/custody-services", label: "Custody built for either outcome" },
  },
  {
    icon: ShieldAlert,
    tag: "Counterparty risk",
    title: "Downturns expose weak counterparties",
    text:
      "FTX, Celsius and BlockFi all failed during falling markets. Before you move size, confirm who holds the keys, whether client assets are segregated, and how settlement is protected. Multi-signature controls and pre-agreed settlement terms remove most of that exposure.",
    link: { to: "/security-risk", label: "Review your security posture" },
  },
];

const MarketUpdate = () => {
  return (
    <section
      aria-labelledby="market-briefing-heading"
      className="bg-gradient-to-b from-white to-[#F0F5FF] md:py-16 py-8"
    >
      <div className="max-w-6xl mx-auto px-7 md:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="bg-[#E8EDFF] text-[#2F6FD6] px-4 py-1 rounded-full text-sm font-medium">
            Market Briefing · {BRIEFING_DATE}
          </span>

          <h2
            id="market-briefing-heading"
            className="mt-2 md:mt-4 text-xl md:text-3xl font-bold text-[#1A2B6B] leading-tight"
          >
            What Today's Market Means for Large Crypto Holders
          </h2>
          <div className="mx-auto w-16 h-1 bg-[#243A6B] md:my-5 my-2 rounded"></div>

          <p className="md:mt-5 mt-3 text-[#6D7380] text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Four developments that change how institutions, funds and private clients should
            execute, settle and safeguard digital assets right now.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:mt-10 mt-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="bg-white rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200">
                    <Icon size={20} className="text-blue-600" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#2F6FD6]">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-[#1A2B6B] font-semibold md:text-lg text-base leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-[#6D7380] leading-relaxed flex-1">{item.text}</p>

                <Link
                  to={item.link.to}
                  className="mt-5 text-sm font-semibold text-[#2F6FD6] hover:text-[#1A2B6B] transition"
                >
                  {item.link.label} →
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#1A2B6B] rounded-2xl px-6 md:px-10 py-7">
          <p className="text-white text-base md:text-lg font-medium text-center md:text-left">
            Need to sell, convert or rebalance a large position in this market?
          </p>
          <Link
            to="/contact-us"
            className="shrink-0 bg-white text-[#1A2B6B] font-semibold px-6 py-3 rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition"
          >
            Get a confidential execution plan →
          </Link>
        </div>

        <p className="mt-4 text-xs text-[#94A3B8] text-center">
          General market information as of {BRIEFING_DATE}. Not investment, legal or tax advice.
        </p>
      </div>
    </section>
  );
};

export default MarketUpdate;
