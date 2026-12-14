// Central analytics helpers.
//
// Every event is pushed to window.dataLayer (for Google Tag Manager,
// container GTM-KXHNSKRJ) and sent to GA4 G-MD64Y280T9 through gtag.js,
// which public/index.html configures. GA4 must not also be set up inside
// GTM, or events will be counted twice.
//
// No personal data (name, email, phone, wallet address, message text) is
// ever sent: only the service category, page and link details.

const isBrowser = typeof window !== "undefined";

// Events forwarded to GA4. virtual_page_view becomes GA4's page_view.
const GA4_EVENTS = {
  virtual_page_view: "page_view",
  generate_lead: "generate_lead",
  form_step: "form_step",
  cta_click: "cta_click",
  contact_click: "contact_click",
  outbound_click: "outbound_click",
};

// The Google tag already sends a page_view for the first page load, so only
// later route changes are sent to GA4 from here.
let pageViewsSeen = 0;

export function pushEvent(event, params = {}) {
  if (!isBrowser) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });

  if (event === "virtual_page_view" && ++pageViewsSeen === 1) return;

  const gaEvent = GA4_EVENTS[event];
  if (gaEvent && typeof window.gtag === "function") {
    const clean = {};
    Object.keys(params).forEach((k) => {
      if (params[k] !== undefined && params[k] !== "") clean[k] = params[k];
    });
    window.gtag("event", gaEvent, clean);
  }
}

// Fired on every client-side route change (the initial load included).
// The <SEO> effect can run more than once for the same page while it loads
// (lazy chunks, title updates), so a repeat of the last path is skipped.
let lastTrackedPath = null;
export function trackPageView(path) {
  if (!isBrowser) return;
  if (path === lastTrackedPath) return;
  lastTrackedPath = path;
  pushEvent("virtual_page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

// Fired after a lead form is sent successfully.
// formId: short name of the form, e.g. "contact_page" or "assessment_liquidity".
export function trackLead(formId, formEl) {
  if (!isBrowser) return;
  const get = (name) => {
    const field = formEl && formEl.elements ? formEl.elements.namedItem(name) : null;
    return field && "value" in field ? field.value : undefined;
  };
  const service = get("service");
  const subservice = get("subservice");
  const transactionSize = Number(get("transaction_size")) || undefined;

  pushEvent("generate_lead", {
    form_id: formId,
    lead_service: service,
    lead_subservice: subservice,
    // Bucketed rather than exact, so no deal size is exposed in reports.
    lead_size_band: sizeBand(transactionSize),
    page_path: window.location.pathname,
  });

  // Meta Pixel standard Lead event (pixel is loaded in public/index.html).
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", { content_category: service || formId });
  }
}

// Lead event for forms that send a params object instead of a <form>
// element (the multi-step case review). Only categories and bands are sent.
export function trackLeadDetails({ formId, service, subservice, amountBand, contactMethod }) {
  if (!isBrowser) return;
  pushEvent("generate_lead", {
    form_id: formId,
    lead_service: service,
    lead_subservice: subservice,
    lead_amount_band: amountBand,
    lead_contact_method: contactMethod,
    page_path: window.location.pathname,
  });
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", { content_category: service || formId });
  }
}

// Fired when a visitor moves to the next step of a multi-step form, to find
// where people drop off.
export function trackFormStep(formId, step, issue) {
  pushEvent("form_step", { form_id: formId, form_step: step, lead_subservice: issue, page_path: isBrowser ? window.location.pathname : undefined });
}

function sizeBand(value) {
  if (!value) return undefined;
  if (value < 100000) return "under_100k";
  if (value < 1000000) return "100k_1m";
  if (value < 10000000) return "1m_10m";
  return "10m_plus";
}

// One delegated listener for the whole site: tracks consultation CTAs,
// email/phone/WhatsApp clicks and outbound links without touching every
// component.
export function initClickTracking() {
  if (!isBrowser || window.__slsClickTracking) return;
  window.__slsClickTracking = true;

  document.addEventListener(
    "click",
    (e) => {
      const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const text = (link.innerText || link.getAttribute("aria-label") || "").trim().slice(0, 80);
      const base = { link_text: text, link_url: href, page_path: window.location.pathname };

      if (href.startsWith("mailto:")) {
        pushEvent("contact_click", { ...base, contact_method: "email" });
      } else if (href.startsWith("tel:")) {
        pushEvent("contact_click", { ...base, contact_method: "phone" });
      } else if (/wa\.me|whatsapp\.com/i.test(href)) {
        pushEvent("contact_click", { ...base, contact_method: "whatsapp" });
      } else if (/\/case-review\b/.test(href)) {
        pushEvent("cta_click", { ...base, cta_type: "case_review" });
      } else if (/\/contact-us\b/.test(href)) {
        pushEvent("cta_click", { ...base, cta_type: "contact" });
      } else if (/^https?:\/\//i.test(href) && !href.includes(window.location.hostname)) {
        pushEvent("outbound_click", base);
      }
    },
    { capture: true }
  );
}
