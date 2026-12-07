import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

// Shared layout for long-form articles: reading-progress bar, article body,
// sticky table of contents with jump links, and a case review CTA.
export default function ArticleLayout({ title, intro, toc, children, updated }) {
  const [progress, setProgress] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-ink-50">
      <div className="fixed top-0 left-0 h-1 bg-brand-600 z-[60]" style={{ width: `${progress}%` }} />

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 md:py-14 grid lg:grid-cols-3 gap-10">
        <article className="lg:col-span-2 space-y-6">
          <header className="bg-white rounded-3xl p-6 md:p-10 ring-1 ring-ink-200">
            <h1 className="text-3xl md:text-[2.6rem] font-extrabold tracking-tight text-ink-900 mb-4 leading-[1.12]">{title}</h1>
            {updated && (
              <p className="text-sm text-ink-500 mb-5">
                By the Secure Ledger Solutions team · Updated {updated}
              </p>
            )}
            <div className="text-ink-700 text-lg leading-relaxed space-y-4">{intro}</div>
          </header>

          {children}

          <div className="relative overflow-hidden rounded-3xl bg-ink-950 bg-grid-dark p-7 md:p-10 text-white">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-600/40 blur-3xl" />
            <div className="relative">
              <h2 className="text-2xl md:text-3xl font-bold">Need help with your crypto?</h2>
              <p className="mt-3 max-w-xl text-ink-300 leading-relaxed">
                A stuck withdrawal, a frozen account, a scam or a big decision to make? Tell us what is going on and get
                an honest view of your options from a team with 10 years in crypto.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/case-review"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700 transition"
                >
                  Start a case review <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  to="/crypto-consulting"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 font-semibold text-white ring-1 ring-white/20 hover:bg-white/15 transition"
                >
                  Crypto consulting
                </Link>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-emerald-300">
                <ShieldCheck size={16} aria-hidden="true" /> We will never ask for your seed phrase, private keys or passwords.
              </p>
            </div>
          </div>

          <p className="text-xs text-ink-500 leading-relaxed px-1">
            This article is general information, not investment, legal or tax advice. Market conditions and
            regulations change; confirm details with qualified advisers before acting.
          </p>
        </article>

        <aside className="hidden lg:block">
          <nav aria-label="Table of contents" className="bg-white rounded-3xl p-6 ring-1 ring-ink-200 sticky top-32">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-4">On this page</p>
            <ul className="space-y-2.5 text-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-ink-600 hover:text-brand-700">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/case-review"
              className="flex items-center justify-center gap-2 mt-6 bg-brand-600 text-white text-sm font-semibold px-4 py-3 rounded-xl hover:bg-brand-700 transition"
            >
              Start a case review <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-32 bg-white rounded-3xl p-6 md:p-10 ring-1 ring-ink-200">
      <h2 className="text-xl md:text-2xl font-bold tracking-tight text-ink-900 mb-4">{title}</h2>
      <div className="text-ink-700 leading-relaxed space-y-4">{children}</div>
    </section>
  );
}

export function Bullets({ items }) {
  return (
    <ul className="list-disc marker:text-brand-500 pl-5 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
