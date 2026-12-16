import React from "react";
import SEO from "../components/SEO";

import Dashboard from "./Dashboard";
import Price from "../Home/Price";
import PositioningSection from "./PositioningSection";
import HighTouchExperience from "./HighTouchExperience";
import Challenge from "./Challenge";
import PlatformAssessment from "./Platfram";
import StructureNotMarketing from "./StructureNotMarketing";
import WorkProcess from "./WorkProcess";
import WhyThisMatters from "./WhyThisMatters";
import Header from "../Home/header";
import Footer from "../Home/Footer";
import GovernanceCTA from "./GovernanceCTA";

export default function Index() {

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Custody Platform",
    "description": "Our custody platform offers secure and compliant storage solutions for digital assets, providing institutional-grade security, regulatory compliance, and seamless integration with trading and settlement systems.",
    "url": "https://www.secureledgerssolutions.com/custody-services",
    "serviceType": "Crypto Custody",
    "provider": {
      "@type": "Organization",
      "name": "Secure Ledger Solutions",
      "url": "https://www.secureledgerssolutions.com/",
      "logo": "https://www.secureledgerssolutions.com/favicon_black.png",
      "sameAs": [
        "https://www.facebook.com/profile.php?id=61588264681373",
        "https://www.linkedin.com/company/secureledgerssolutions/",
        "https://www.instagram.com/secure_ledger_solutions/"
      ]
    },
    "areaServed": "Global"
  };

  return (
    <>
      <SEO
        title="Institutional Crypto Custody Services | Secure Ledger Solutions"
        description="Institutional crypto custody design: multi-sig and cold storage, key isolation, approval governance and secure links to OTC trading and settlement."
        url="https://www.secureledgerssolutions.com/custody-services"
        image="https://www.secureledgerssolutions.com/og-image.jpg"
        schema={schema}
      />

      <Header />

      <main>
        <Dashboard />
        <PositioningSection />
        <HighTouchExperience />
        <Challenge />
        <PlatformAssessment />
        <StructureNotMarketing />
        <WorkProcess/>
        <WhyThisMatters />
        <Price />
        <GovernanceCTA />
      </main>

      <Footer />
    </>
  );
}