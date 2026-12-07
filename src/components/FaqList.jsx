import { Plus } from "lucide-react";

// Accessible FAQ accordion built on <details>, so answers stay in the HTML
// for search engines and work without JavaScript.
export default function FaqList({ faqs, tone = "light" }) {
  const card = tone === "dark" ? "bg-white/5 ring-white/10 text-white" : "bg-white ring-ink-200 text-ink-900";
  const answer = tone === "dark" ? "text-ink-300" : "text-ink-600";
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className={`group rounded-2xl ring-1 ${card} open:shadow-sm`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
            <h3 className="text-base md:text-lg leading-snug">{f.q}</h3>
            <Plus size={20} className="mt-1 shrink-0 text-brand-500 transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className={`px-5 pb-5 -mt-1 leading-relaxed ${answer}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
