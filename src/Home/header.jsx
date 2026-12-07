import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight, ShieldCheck, Lock, Mail } from "lucide-react";
import { RECOVERY_SERVICES, CONSULTING_SERVICES, SPECIALIST_SERVICES } from "../content/services";
import { CONTACT_EMAIL } from "../seo/site";

// Site-wide header used by every page (old and new). Two mega menus mirror
// the two halves of the business: crypto recovery and crypto consulting.

const MENUS = {
  recovery: {
    label: "Crypto Recovery",
    hub: { title: "All recovery services", path: "/crypto-recovery" },
    items: RECOVERY_SERVICES,
    aside: {
      title: "Not sure which one fits?",
      text: "Tell us what happened. A specialist reviews your case and explains your options.",
    },
  },
  consulting: {
    label: "Consulting",
    hub: { title: "All consulting services", path: "/crypto-consulting" },
    items: CONSULTING_SERVICES,
    extra: SPECIALIST_SERVICES,
    aside: {
      title: "10 years in crypto",
      text: "Plain-language advice on investing, buying, selling and keeping your crypto safe.",
    },
  },
};

const LINKS = [
  { title: "Insights", path: "/blog" },
  { title: "About", path: "/about-us" },
  { title: "FAQs", path: "/faqs" },
];

function MenuItem({ item, onNavigate }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      className="group flex gap-3.5 rounded-2xl p-3 transition hover:bg-brand-50"
    >
      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 group-hover:bg-white">
        <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <span>
        <span className="block font-semibold text-ink-900 group-hover:text-brand-700">{item.navTitle || item.title}</span>
        <span className="mt-0.5 block text-sm leading-snug text-ink-500">{item.navDesc || item.desc}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null); // "recovery" | "consulting" | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState("recovery");
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [location.pathname]);

  // Close the desktop menu on outside click or Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(null);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const close = () => setOpen(null);
  const menu = open ? MENUS[open] : null;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-shadow ${scrolled ? "shadow-[0_8px_30px_-12px_rgba(6,13,34,0.25)]" : ""}`}>
        {/* Trust bar */}
        <div className="hidden md:block bg-ink-950 text-ink-300">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex h-9 items-center justify-between text-xs">
            <p className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-400" aria-hidden="true" />
              We will never ask for your seed phrase, private keys or passwords.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail size={14} aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div ref={navRef} className={`relative border-b transition-colors ${scrolled ? "bg-white/95 backdrop-blur-xl border-ink-200" : "bg-white border-transparent"}`}>
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex h-[72px] items-center justify-between gap-6">
              <Link to="/" className="shrink-0" aria-label="Secure Ledger Solutions home">
                <img src="/desktopblacklogo.png" alt="Secure Ledger Solutions" className="h-12 md:h-14 w-auto" width="166" height="56" />
              </Link>

              <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
                {Object.entries(MENUS).map(([key, m]) => (
                  <button
                    key={key}
                    type="button"
                    aria-expanded={open === key}
                    aria-controls="mega-menu"
                    onClick={() => setOpen(open === key ? null : key)}
                    onMouseEnter={() => setOpen(key)}
                    className={`flex items-center gap-1 rounded-lg px-3.5 py-2 text-[15px] font-semibold transition ${
                      open === key ? "text-brand-700 bg-brand-50" : "text-ink-800 hover:text-brand-700"
                    }`}
                  >
                    {m.label}
                    <ChevronDown size={16} className={`transition-transform ${open === key ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                ))}
                {LINKS.map((l) => (
                  <NavLink
                    key={l.path}
                    to={l.path}
                    onMouseEnter={close}
                    className={({ isActive }) =>
                      `rounded-lg px-3.5 py-2 text-[15px] font-semibold transition ${isActive ? "text-brand-700" : "text-ink-800 hover:text-brand-700"}`
                    }
                  >
                    {l.title}
                  </NavLink>
                ))}
              </nav>

              <div className="hidden lg:flex items-center gap-3">
                <Link to="/contact-us" className="text-[15px] font-semibold text-ink-800 hover:text-brand-700 px-2">
                  Contact
                </Link>
                <Link
                  to="/case-review"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(11,75,240,0.7)] transition hover:bg-brand-700"
                >
                  Start case review
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>

              <button
                type="button"
                className="lg:hidden -mr-2 rounded-lg p-2 text-ink-900"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          {/* Desktop mega menu */}
          <div
            id="mega-menu"
            onMouseLeave={close}
            className={`absolute inset-x-0 top-full hidden lg:block transition duration-200 ${
              menu ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1 pointer-events-none"
            }`}
          >
            {menu && (
              <div className="max-w-7xl mx-auto px-5 md:px-8">
                <div className="mt-2 grid grid-cols-12 gap-6 rounded-3xl border border-ink-200 bg-white p-6 shadow-[0_30px_60px_-20px_rgba(6,13,34,0.35)]">
                  <div className="col-span-8">
                    <div className="grid grid-cols-2 gap-1">
                      {menu.items.map((item) => (
                        <MenuItem key={item.slug} item={item} onNavigate={close} />
                      ))}
                    </div>
                    {menu.extra && (
                      <>
                        <p className="mt-4 mb-1 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">Specialist services</p>
                        <div className="grid grid-cols-2 gap-1">
                          {menu.extra.map((item) => (
                            <MenuItem key={item.path} item={item} onNavigate={close} />
                          ))}
                        </div>
                      </>
                    )}
                    <Link to={menu.hub.path} onClick={close} className="mt-3 inline-flex items-center gap-1.5 px-3 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all">
                      {menu.hub.title} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="col-span-4 flex flex-col justify-between rounded-2xl bg-ink-950 bg-grid-dark p-6 text-white">
                    <div>
                      <Lock size={22} className="text-brand-300" aria-hidden="true" />
                      <p className="mt-4 text-lg font-semibold">{menu.aside.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-300">{menu.aside.text}</p>
                    </div>
                    <Link
                      to="/case-review"
                      onClick={close}
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                    >
                      Start case review <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Spacer so page content starts below the fixed header */}
      <div aria-hidden="true" className="h-[72px] md:h-[108px]" />

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-white transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!mobileOpen}
      >
        <div className="h-full overflow-y-auto px-5 pt-[88px] md:pt-[124px] pb-10">
          {Object.entries(MENUS).map(([key, m]) => (
            <div key={key} className="border-b border-ink-100">
              <button
                type="button"
                className="flex w-full items-center justify-between py-4 text-lg font-semibold text-ink-900"
                aria-expanded={mobileSection === key}
                onClick={() => setMobileSection(mobileSection === key ? null : key)}
              >
                {m.label}
                <ChevronDown size={20} className={`transition-transform ${mobileSection === key ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {mobileSection === key && (
                <div className="pb-4 space-y-1">
                  {m.items.map((item) => (
                    <MenuItem key={item.slug} item={item} onNavigate={() => setMobileOpen(false)} />
                  ))}
                  {m.extra && m.extra.map((item) => <MenuItem key={item.path} item={item} onNavigate={() => setMobileOpen(false)} />)}
                  <Link to={m.hub.path} onClick={() => setMobileOpen(false)} className="flex items-center gap-1.5 px-3 pt-2 text-sm font-semibold text-brand-700">
                    {m.hub.title} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          ))}
          {[...LINKS, { title: "Contact", path: "/contact-us" }].map((l) => (
            <Link key={l.path} to={l.path} onClick={() => setMobileOpen(false)} className="block border-b border-ink-100 py-4 text-lg font-semibold text-ink-900">
              {l.title}
            </Link>
          ))}
          <div className="mt-8 rounded-3xl bg-ink-950 bg-grid-dark p-6 text-white">
            <p className="text-lg font-semibold">Crypto stuck or lost?</p>
            <p className="mt-2 text-sm text-ink-300">Tell us what happened and a specialist will review your case.</p>
            <Link
              to="/case-review"
              onClick={() => setMobileOpen(false)}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-700"
            >
              Start case review <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
