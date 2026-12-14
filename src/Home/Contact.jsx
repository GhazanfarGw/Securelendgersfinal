import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { trackLead } from "../lib/analytics";
import PageShell from "../components/PageShell";
import { Link } from "react-router-dom";
import { Mail, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { CONTACT_EMAIL } from "../seo/site";
import SEO from "../components/SEO";
import { organizationSchema } from "../seo/site";

const servicesData = {
  "Crypto Recovery": {
    items: [
      "Stuck or pending withdrawal",
      "Frozen or restricted exchange account",
      "Scam or hack (fund tracing)",
      "Lost wallet access",
      "Stuck or misdirected transaction",
      "Collapsed exchange claim",
      "Other recovery question",
    ],
    extraFields: ["lossAmount"],
  },
  "Crypto Consulting": {
    items: [
      "Investment strategy (long or short term)",
      "Buying or selling crypto",
      "Portfolio review",
      "Wallet security and custody",
      "Large trades / OTC",
      "Business, treasury or stablecoins",
    ],
    extraFields: ["transactionSize"],
  },
  "General": {
    items: ["General question", "Partnership or media", "Something else"],
    extraFields: [],
  },
};

export default function ContactServicePage() {

    const schema = [
    {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Secure Ledger Solutions",
          "description": "Contact Secure Ledger Solutions about crypto recovery help or crypto consulting.",
          "url": "https://www.secureledgerssolutions.com/contact-us",
          "mainEntity": organizationSchema
}];
  const form = useRef();
  const [subServices, setSubServices] = useState([]);
  const [extraFields, setExtraFields] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleServiceChange = (e) => {
    const selected = e.target.value;

    setSubServices(servicesData[selected]?.items || []);
    setExtraFields(servicesData[selected]?.extraFields || []);

    if (form.current) {
      form.current.subservice.value = "";
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (!form.current.checkValidity()) {
      form.current.reportValidity();
      return;
    }

    setLoading(true);

    emailjs
      .sendForm(
        "service_ss8xugy",
        "template_be863fa",
        form.current,
        "m5W1vJH1hNlv0MfTj"
      )
      .then(() => {
        trackLead("contact_page", form.current);
        form.current.reset();
        setSubServices([]);
        setExtraFields([]);

        setShowPopup(true);

        // auto close popup after 3s (optional)
        setTimeout(() => setShowPopup(false), 3000);
      })
      .catch((error) => {
        console.error(error);
        alert("Something went wrong. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  const inputCls =
    "w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-900 ring-1 ring-ink-200 placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none md:text-base text-sm";

  return (
    <PageShell>
      <SEO
        title="Contact Us: Crypto Recovery & Consulting | Secure Ledger Solutions"
        description="Stuck withdrawal, frozen account, scam, lost wallet or an investing question? Contact Secure Ledger Solutions. We never ask for seed phrases or passwords."
        url="https://www.secureledgerssolutions.com/contact-us"
        image="https://www.secureledgerssolutions.com/og-image.jpg"
        schema={schema}
      />
      <section className="bg-ink-50 bg-grid-faint">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 ring-1 ring-brand-100">Contact</span>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight text-ink-900">Ask us anything about your crypto</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Send a question about a stuck withdrawal, a frozen account, a scam, lost wallet access or crypto investing.
              A specialist will reply.
            </p>
            <div className="mt-8 rounded-3xl bg-ink-950 bg-grid-dark p-7 text-white">
              <p className="font-semibold">Need help with a specific case?</p>
              <p className="mt-2 text-sm text-ink-300">The case review collects the details we need to assess it properly.</p>
              <Link to="/case-review" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50">
                Start case review <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-8 space-y-4 text-ink-700">
              <li className="flex gap-3"><Mail size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" /><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-700 break-all">{CONTACT_EMAIL}</a></li>
              <li className="flex gap-3"><MapPin size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" /><span>Office 6, 33 Queen St, London EC4R 1AP, UK<br />15813 Waterloo Rd, Cleveland, OH 44110, USA</span></li>
              <li className="flex gap-3"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /><span>We will never ask for your seed phrase, private keys or passwords.</span></li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form ref={form} onSubmit={sendEmail} className="rounded-3xl bg-white p-6 md:p-10 ring-1 ring-ink-200 shadow-[0_30px_60px_-40px_rgba(6,13,34,0.4)] space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-ink-800">Topic</span>
                  <select name="service" onChange={handleServiceChange} required defaultValue="" className={`mt-1.5 ${inputCls}`}>
                    <option value="" disabled>Select a topic</option>
                    {Object.keys(servicesData).map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-ink-800">Subject</span>
                  <select name="subservice" required defaultValue="" className={`mt-1.5 ${inputCls}`}>
                    <option value="" disabled>Select a subject</option>
                    {subServices.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>

              {(extraFields.includes("lossAmount") || extraFields.includes("transactionSize")) && (
                <div className="grid gap-5 md:grid-cols-2">
                  {extraFields.includes("lossAmount") && (
                    <label className="block">
                      <span className="text-sm font-semibold text-ink-800">Approximate amount involved (USD) <span className="font-normal text-ink-400">(optional)</span></span>
                      <input type="number" min="0" name="loss_amount" className={`mt-1.5 ${inputCls}`} />
                    </label>
                  )}
                  {extraFields.includes("transactionSize") && (
                    <label className="block">
                      <span className="text-sm font-semibold text-ink-800">Amount to invest or trade (USD) <span className="font-normal text-ink-400">(optional)</span></span>
                      <input type="number" min="0" name="transaction_size" className={`mt-1.5 ${inputCls}`} />
                    </label>
                  )}
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-ink-800">Full name</span>
                  <input name="name" required autoComplete="name" className={`mt-1.5 ${inputCls}`} />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-ink-800">Email</span>
                  <input type="email" name="email" required autoComplete="email" className={`mt-1.5 ${inputCls}`} />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-ink-800">Phone or WhatsApp <span className="font-normal text-ink-400">(optional)</span></span>
                <input type="tel" name="phone" autoComplete="tel" placeholder="+44 …" className={`mt-1.5 ${inputCls}`} />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-ink-800">Your message</span>
                <textarea name="message" required className={`mt-1.5 h-36 ${inputCls}`} placeholder="Never include seed phrases, private keys or passwords." />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 font-semibold text-white shadow-[0_8px_24px_-8px_rgba(11,75,240,0.6)] hover:bg-brand-700 disabled:opacity-60"
              >
                {loading ? "Sending…" : "Send message"}
              </button>
              <p className="text-center text-xs text-ink-500">Your details are used only to answer your request.</p>
            </form>
          </div>
        </div>
      </section>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 px-5" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
            <h2 className="text-2xl font-bold text-ink-900">Thank you</h2>
            <p className="mt-3 text-ink-600">Your message has been sent. A specialist will get back to you.</p>
            <button onClick={() => setShowPopup(false)} className="mt-6 rounded-xl bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700">
              Close
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
