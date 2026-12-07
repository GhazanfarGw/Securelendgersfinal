import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// Shared layout for long-form articles: reading-progress bar, article body,
// sticky table of contents with jump links, and a consultation CTA.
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
    <div className="bg-[#f7f8fc] min-h-screen">
      <div className="fixed top-0 left-0 h-1 bg-blue-600 z-50" style={{ width: `${progress}%` }} />

      <div className="max-w-6xl mx-auto px-0 md:px-6 py-12 grid md:grid-cols-3 gap-10">
        <article className="md:col-span-2 space-y-8">
          <header className="bg-white rounded-2xl shadow p-6 md:p-8 border border-gray-100">
            <h1 className="text-2xl md:text-4xl font-bold text-[#1A2B6B] mb-4 leading-tight">{title}</h1>
            {updated && (
              <p className="text-xs text-gray-500 mb-4">
                By the Secure Ledger Solutions Research Desk · Updated {updated}
              </p>
            )}
            <div className="text-gray-700 leading-relaxed space-y-4">{intro}</div>
          </header>

          {children}

          <div className="bg-[#1A2B6B] rounded-2xl p-6 md:p-8 text-white">
            <h2 className="text-xl md:text-2xl font-bold">Talk to a specialist</h2>
            <p className="mt-3 text-[#C3CDD3] leading-relaxed">
              Planning a large conversion, settlement or custody change? Get a confidential
              execution and security plan built around your size, assets and jurisdiction.
            </p>
            <Link
              to="/contact-us"
              className="inline-block mt-5 bg-white text-[#1A2B6B] font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition"
            >
              Book a private consultation →
            </Link>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed px-1">
            This article is general information, not investment, legal or tax advice. Market
            conditions and regulations change; confirm details with qualified advisers before acting.
          </p>
        </article>

        <aside className="hidden md:block">
          <nav aria-label="Table of contents" className="bg-white rounded-2xl shadow p-6 sticky top-24">
            <p className="font-semibold mb-4 text-[#1A2B6B]">Table of Contents</p>
            <ul className="space-y-2 text-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-gray-700 hover:text-blue-600">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/contact-us"
              className="block mt-6 text-center bg-[#2F6FD6] text-white text-sm font-semibold px-4 py-3 rounded-xl hover:shadow-md transition"
            >
              Book a consultation
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 bg-white rounded-2xl shadow p-6 md:p-8 border border-gray-100">
      <h2 className="text-xl font-bold text-[#1A2B6B] mb-4">{title}</h2>
      <div className="text-gray-700 leading-relaxed space-y-4">{children}</div>
    </section>
  );
}

export function Bullets({ items }) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
