import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeader } from "../../ui";

// Newest articles. Kept as a small static list so the homepage does not
// download every article's content. Add new posts at the top.
const POSTS = [
  {
    title: "How to Spot a Crypto Recovery Scam (and What Real Help Looks Like)",
    path: "/crypto-recovery-scams-warning-signs",
    image: "/blog/crypto-recovery-scams.jpg",
    imageAlt: "Warning signs of a fake crypto recovery service",
    category: "Scam protection",
    date: "December 7, 2026",
  },
  {
    title: "The GENIUS Act Explained: What the US Stablecoin Law Means for Businesses in 2027",
    path: "/genius-act-stablecoin-law-explained",
    image: "/blog/genius-act-stablecoin-law.jpg",
    imageAlt: "US stablecoin law under the GENIUS Act",
    category: "Regulation",
    date: "December 7, 2026",
  },
  {
    title: "How to Sell a Large Amount of Bitcoin Without Moving the Market (2026 Guide)",
    path: "/how-to-sell-large-amounts-of-bitcoin-otc",
    image: "/blog/sell-large-bitcoin-otc.jpg",
    imageAlt: "Selling a large amount of bitcoin through an OTC desk",
    category: "Buying & selling",
    date: "December 7, 2026",
  },
];

export default function LatestInsights() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Insights" title="Latest guides" align="left" />
          <Link to="/blog" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:gap-2.5 transition-all">
            All articles <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {POSTS.map((p) => (
            <Link key={p.path} to={p.path} className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink-200 transition hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgba(6,13,34,0.45)]">
              <img src={p.image} alt={p.imageAlt || ""} loading="lazy" width="1200" height="630" className="aspect-[1200/630] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{p.category}</p>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{p.title}</h3>
                <p className="mt-auto pt-5 text-sm text-ink-500">{p.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
