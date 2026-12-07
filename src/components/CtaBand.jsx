import { ShieldCheck, Lock, Clock } from "lucide-react";
import { ButtonLink } from "../ui";

// Dark closing call to action used at the bottom of the redesigned pages.
export default function CtaBand({
  title = "Get a specialist to look at your case",
  text = "Tell us what happened in a few minutes. We review it confidentially and explain your options in plain language.",
  primary = { label: "Start case review", to: "/case-review" },
  secondary = { label: "Ask a question", to: "/contact-us" },
}) {
  return (
    <section className="px-5 md:px-8 py-16 md:py-20">
      <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[2rem] bg-ink-950 bg-grid-dark px-6 py-12 md:px-14 md:py-16 text-white">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">{title}</h2>
            <p className="mt-4 text-lg text-ink-300 max-w-2xl">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={primary.to} size="lg" arrow>
                {primary.label}
              </ButtonLink>
              <ButtonLink to={secondary.to} size="lg" variant="ghostDark">
                {secondary.label}
              </ButtonLink>
            </div>
          </div>
          <ul className="lg:col-span-2 space-y-4 text-ink-200">
            <li className="flex gap-3"><Lock size={20} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" /> Confidential: your details are only used to review your case.</li>
            <li className="flex gap-3"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" /> We never ask for seed phrases, private keys or passwords.</li>
            <li className="flex gap-3"><Clock size={20} className="mt-0.5 shrink-0 text-amber-300" aria-hidden="true" /> In scams and hacks, speed matters. The sooner we see it, the more options you have.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
