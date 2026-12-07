import React from "react";
import { Link } from "react-router-dom";
import SEO from "./SEO";
import Header from "../Home/header";
import Footer from "../Home/Footer";

const links = [
  { to: "/liquidity-management", label: "Liquidity Management & OTC Execution" },
  { to: "/custody-services", label: "Digital Asset Custody" },
  { to: "/security-risk", label: "Security & Risk Management" },
  { to: "/asset-protection", label: "Asset Protection" },
  { to: "/blog", label: "Insights & Guides" },
  { to: "/faqs", label: "FAQs" },
];

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Secure Ledger Solutions"
        description="The page you are looking for does not exist or has moved."
        noindex
      />
      <Header />
      <main className="bg-[#EEF3FA] py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <p className="text-sm font-semibold tracking-wider text-[#2F6FD6]">404</p>
          <h1 className="mt-3 text-3xl md:text-4xl font-bold text-[#1A2B6B]">
            This page could not be found
          </h1>
          <p className="mt-4 text-[#6D7380]">
            The link may be outdated or the page may have moved. These pages may help:
          </p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-left">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="block bg-white rounded-xl px-5 py-4 text-[#1A2B6B] font-medium shadow-sm hover:shadow-md transition"
                >
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/contact-us"
            className="inline-block mt-10 bg-[#2F6FD6] text-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition"
          >
            Book a Private Consultation
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
