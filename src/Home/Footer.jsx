import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { RECOVERY_SERVICES, CONSULTING_SERVICES } from "../content/services";
import { CONTACT_EMAIL, CONTACT_PHONE } from "../seo/site";

const COMPANY = [
  { title: "About us", path: "/about-us" },
  { title: "Insights", path: "/blog" },
  { title: "FAQs", path: "/faqs" },
  { title: "Contact", path: "/contact-us" },
  { title: "Careers", path: "/careers" },
];

const SPECIALIST = [
  { title: "OTC & large trades", path: "/liquidity-management" },
  { title: "Custody services", path: "/custody-services" },
  { title: "Security risk", path: "/security-risk" },
  { title: "Asset protection", path: "/asset-protection" },
];

// LinkedIn removed on 14 Dec 2026: the old company page no longer exists.
// Add it back here and in src/seo/site.js once a new page is live.
const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61588264681373", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/secure_ledger_solutions/", Icon: FaInstagram },
];

function Column({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.path}>
            <Link to={l.path} className="text-sm text-ink-300 transition hover:text-white">
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-white">Crypto stuck, lost or need advice?</p>
            <p className="mt-2 text-ink-300">Tell us what happened. A specialist will review your case confidentially.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/case-review"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-500"
            >
              Start case review <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"
            >
              <Mail size={18} aria-hidden="true" /> Email us
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Secure Ledger Solutions home">
            <img src="/whitelogo.png" alt="Secure Ledger Solutions" className="h-12 w-auto" loading="lazy" />
          </Link>
          <p className="mt-5 text-sm leading-relaxed">
            Crypto recovery assistance and independent crypto consulting from a team with 10 years in crypto. We help
            people and businesses with stuck withdrawals, frozen accounts, scams, lost wallet access and clear
            investment decisions.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
              <span>
                Office 6, 33 Queen St, London EC4R 1AP, United Kingdom
                <br />
                15813 Waterloo Rd, Cleveland, OH 44110, USA
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail size={18} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white break-all">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Phone size={18} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
              <a href={`tel:${CONTACT_PHONE}`} className="hover:text-white">
                +1 (216) 387-6866
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {SOCIAL.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={`Secure Ledger Solutions on ${label}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15 transition hover:bg-brand-600 hover:ring-brand-600 hover:text-white"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <Column title="Crypto recovery" links={[{ title: "All recovery services", path: "/crypto-recovery" }, ...RECOVERY_SERVICES.map((s) => ({ title: s.navTitle, path: s.path }))]} />
        </div>
        <div className="lg:col-span-3">
          <Column title="Crypto consulting" links={[{ title: "All consulting services", path: "/crypto-consulting" }, ...CONSULTING_SERVICES.map((s) => ({ title: s.navTitle, path: s.path })), ...SPECIALIST]} />
        </div>
        <div className="lg:col-span-2">
          <Column title="Company" links={COMPANY} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 pb-24 lg:pb-6 flex flex-col gap-4 text-xs md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-2 max-w-3xl leading-relaxed">
            <ShieldCheck size={16} className="mt-px shrink-0 text-emerald-400" aria-hidden="true" />
            Secure Ledger Solutions will never ask for your seed phrase, private keys or passwords, and never guarantees
            the recovery of funds. If anyone using our name does, contact us.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white">Privacy policy</Link>
            <Link to="/terms-conditions" className="hover:text-white">Terms</Link>
            <span>© {new Date().getFullYear()} Secure Ledger Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
