import { Award, Globe, KeyRound, Scale } from "lucide-react";
import { Container } from "../../ui";

const ITEMS = [
  { icon: Award, title: "10 years in crypto", text: "Experience across market cycles, exchanges and wallets." },
  { icon: Globe, title: "Clients worldwide", text: "Offices in London and Cleveland." },
  { icon: KeyRound, title: "Your keys stay yours", text: "We never ask for seed phrases, keys or passwords." },
  { icon: Scale, title: "Honest assessments", text: "We tell you what is realistic, even when it is not what you hoped." },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why clients trust us" className="border-y border-ink-200 bg-white">
      <Container className="grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-ink-900">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{text}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
