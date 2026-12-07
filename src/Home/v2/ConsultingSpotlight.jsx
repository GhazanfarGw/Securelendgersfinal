import { CircleCheck } from "lucide-react";
import PlanVisual from "../../components/visuals/PlanVisual";
import { Container, SectionHeader, ButtonLink } from "../../ui";

const POINTS = [
  "Long-term allocation and regular-buying plans",
  "Short-term trading rules: position size, exits and loss limits",
  "When and how to take profit, decided in advance",
  "Safe platforms, wallets and cash-out routes",
  "Market and regulation updates in plain language",
];

export default function ConsultingSpotlight() {
  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <PlanVisual className="order-2 lg:order-1 lg:mr-8" />
        <div className="order-1 lg:order-2">
          <SectionHeader
            eyebrow="Crypto consulting"
            title="Invest with a plan, not a hunch"
            intro="Ten years of crypto markets have taught us one thing: the people who do well decide their rules before the market tests them. We help you set yours."
            align="left"
          />
          <ul className="mt-8 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-ink-700">
                <CircleCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/crypto-investment-consulting" size="lg" arrow>Investment consulting</ButtonLink>
            <ButtonLink to="/buy-and-sell-crypto-safely" size="lg" variant="secondary">Buying and selling help</ButtonLink>
          </div>
          <p className="mt-5 text-sm text-ink-500">Crypto is volatile and you can lose money. We never promise returns.</p>
        </div>
      </Container>
    </section>
  );
}
