// Shared SEO constants and structured data for Secure Ledger Solutions.
// Keep business details (addresses, email, social profiles) in this one
// place so every page, the footer and Google Business Profile stay identical
// (consistent NAP data is a local-SEO ranking factor).

export const SITE_URL = "https://www.secureledgerssolutions.com";
export const SITE_NAME = "Secure Ledger Solutions";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const LOGO_URL = `${SITE_URL}/favicon_black.png`;
export const CONTACT_EMAIL = "support@secureledgerssolutions.com";
// Same number as the Google Business Profile (keep the two identical).
export const CONTACT_PHONE = "+1-216-387-6866";

export const SOCIAL_PROFILES = [
  "https://www.facebook.com/profile.php?id=61588264681373",
  "https://www.linkedin.com/company/secureledgerssolutions/",
  "https://www.instagram.com/secure_ledger_solutions/",
];

export const ADDRESSES = [
  {
    "@type": "PostalAddress",
    streetAddress: "Office 6, 33 Queen St",
    addressLocality: "London",
    postalCode: "EC4R 1AP",
    addressCountry: "GB",
  },
  {
    "@type": "PostalAddress",
    streetAddress: "15813 Waterloo Rd",
    addressLocality: "Cleveland",
    addressRegion: "OH",
    postalCode: "44110",
    addressCountry: "US",
  },
];

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: LOGO_URL,
  image: DEFAULT_OG_IMAGE,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE,
  description:
    "Crypto recovery assistance and crypto consulting from a team with 10 years in crypto: help with stuck withdrawals, frozen exchange accounts, scams and hacks, lost wallet access and misdirected transfers, plus investment strategy, safe buying and selling and portfolio reviews.",
  address: ADDRESSES,
  areaServed: "Worldwide",
  knowsAbout: [
    "Crypto recovery",
    "Cryptocurrency fund tracing",
    "Blockchain forensics",
    "Crypto scam recovery",
    "Exchange withdrawal disputes",
    "Frozen exchange accounts",
    "Crypto wallet recovery",
    "Exchange bankruptcy claims",
    "Crypto consulting",
    "Crypto investment strategy",
    "Digital asset custody",
    "Crypto security",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      url: `${SITE_URL}/contact-us`,
      availableLanguage: ["English"],
    },
  ],
  sameAs: SOCIAL_PROFILES,
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: "en",
};

// Reference to the organization for use inside other schema objects.
export const providerRef = { "@id": ORGANIZATION_ID, "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` };

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function absoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.replace(/^(\.\.\/|\.\/)+/, "").replace(/^\//, "");
  return `${SITE_URL}/${encodeURI(clean)}`;
}
