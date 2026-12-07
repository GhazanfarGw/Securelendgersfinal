import { Routes, Route } from "react-router-dom";
import React, { Suspense, lazy, useEffect } from "react";
import Preloader from "./Home/Preload";
import ScrollToTop from "./Home/ScrollToTop";
import { initClickTracking } from "./lib/analytics";

// Pages are code-split so each visitor only downloads the page they open.
// This keeps first load fast (better Core Web Vitals = better rankings and
// fewer bounces).
const Home = lazy(() => import("./Home/index"));
const Contact = lazy(() => import("./Home/Contact"));
const Liquidity = lazy(() => import("./Liquidity Management/Index"));
const Security = lazy(() => import("./Security Risk/Index"));
const Career = lazy(() => import("./Career/Index"));
const Assets = lazy(() => import("./Asset Protection/Index"));
const Client = lazy(() => import("./Client Experience/Index"));
const PrivacyPolicy = lazy(() => import("./Condiation/Index"));
const TermsConditions = lazy(() => import("./Condiation/Termscondiation"));
const Blog = lazy(() => import("./Blog/index"));
const BlogPage = lazy(() => import("./Blog Details/index"));
const FAQSection = lazy(() => import("./Home/FAQSection"));
const Custody = lazy(() => import("./Custody Platform/Index"));
const Transaction = lazy(() => import("./Transaction systems/Index"));
const Securitygovernance = lazy(() => import("./Security Governance/Index"));
const NotFound = lazy(() => import("./components/NotFound"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const RecoveryHub = lazy(() => import("./pages/RecoveryHub"));
const ConsultingHub = lazy(() => import("./pages/ConsultingHub"));
const About = lazy(() => import("./pages/About"));
const CaseReview = lazy(() => import("./pages/CaseReview"));

// Recovery and consulting service pages, one route per slug. Kept in sync
// with src/content/services.js and public/sitemap.xml.
const SERVICE_SLUGS = [
  "stuck-crypto-withdrawal",
  "frozen-exchange-account",
  "crypto-scam-recovery",
  "lost-crypto-wallet-access",
  "stuck-crypto-transaction",
  "exchange-bankruptcy-claims",
  "crypto-investment-consulting",
  "buy-and-sell-crypto-safely",
  "crypto-portfolio-review",
];

function ClickTracker() {
  useEffect(() => {
    initClickTracking();
  }, []);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <ClickTracker />
      <Suspense fallback={<Preloader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/crypto-recovery" element={<RecoveryHub />} />
          <Route path="/crypto-consulting" element={<ConsultingHub />} />
          {SERVICE_SLUGS.map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<ServicePage slug={slug} />} />
          ))}
          <Route path="/case-review" element={<CaseReview />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/liquidity-management" element={<Liquidity />} />
          <Route path="/security-risk" element={<Security />} />
          <Route path="/asset-protection" element={<Assets />} />
          <Route path="/custody-services" element={<Custody />} />
          <Route path="/transaction-systems" element={<Transaction />} />
          <Route path="/security-governance" element={<Securitygovernance />} />
          <Route path="/client-experience" element={<Client />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/careers" element={<Career />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/faqs" element={<FAQSection />} />
          {/* Blog articles live at the root (/:slug); unknown slugs render the 404 page. */}
          <Route path="/:slug" element={<BlogPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
