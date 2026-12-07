import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  HelpCircle,
  Lock,
  ShieldCheck,
  TriangleAlert,
  TrendingUp,
  Loader2,
  Scale,
} from "lucide-react";
import SEO from "../components/SEO";
import PageShell from "../components/PageShell";
import { Container, Eyebrow } from "../ui";
import { RECOVERY_SERVICES, CONSULTING_SERVICES } from "../content/services";
import { SITE_URL, CONTACT_EMAIL, breadcrumbSchema } from "../seo/site";
import { trackLeadDetails, trackFormStep } from "../lib/analytics";

// Multi-step lead form. Sent through the same EmailJS service and template as
// the contact page; every answer is also written into "message" so nothing is
// lost if the template only prints the standard fields.

const EMAILJS = { service: "service_ss8xugy", template: "template_be863fa", publicKey: "m5W1vJH1hNlv0MfTj" };

const ISSUES = [
  ...RECOVERY_SERVICES.map((s) => ({ id: s.slug, label: s.navTitle, desc: s.navDesc, icon: s.icon, group: "Crypto recovery" })),
  { id: "crypto-consulting", label: "Crypto consulting", desc: "Investing, buying, selling or a portfolio review.", icon: TrendingUp, group: "Crypto consulting" },
  { id: "other", label: "Something else", desc: "Not sure? Describe it and we will work it out.", icon: HelpCircle, group: "General" },
];

const CONSULTING_SLUGS = CONSULTING_SERVICES.map((s) => s.slug);

const AMOUNTS = ["Under $1,000", "$1,000 – $10,000", "$10,000 – $50,000", "$50,000 – $250,000", "$250,000 – $1 million", "Over $1 million", "Prefer not to say"];
const WHEN = ["Today", "In the last week", "In the last month", "1–6 months ago", "6–12 months ago", "Over a year ago"];
const CONTACT_METHODS = ["Email", "Phone call", "WhatsApp"];

const STEPS = ["Your situation", "Details", "Your contact details"];

const inputCls =
  "mt-1.5 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-900 ring-1 ring-ink-200 placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition";

function Field({ label, hint, children, required }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink-800">
        {label} {required ? <span className="text-rose-500">*</span> : <span className="font-normal text-ink-400">(optional)</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-ink-500">{hint}</span>}
    </label>
  );
}

function initialIssue(location) {
  const fromState = location.state && location.state.issue;
  const fromQuery = new URLSearchParams(location.search).get("issue");
  const id = fromState || fromQuery;
  if (!id) return "";
  if (CONSULTING_SLUGS.includes(id)) return "crypto-consulting";
  return ISSUES.some((i) => i.id === id) ? id : "";
}

export default function CaseReview() {
  const location = useLocation();
  const [step, setStep] = useState(0);
  const [data, setData] = useState(() => ({
    issue: initialIssue(location),
    platform: "",
    asset: "",
    amount: "",
    when: "",
    reported: "",
    approached: "",
    description: "",
    name: "",
    email: "",
    phone: "",
    country: "",
    contactMethod: "Email",
    consent: false,
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const topRef = useRef(null);

  const issue = useMemo(() => ISSUES.find((i) => i.id === data.issue), [data.issue]);
  const isConsulting = data.issue === "crypto-consulting";
  const isScam = data.issue === "crypto-scam-recovery";

  useEffect(() => {
    if (topRef.current && step > 0) topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, status]);

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setData((d) => ({ ...d, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = (s) => {
    const er = {};
    if (s === 0 && !data.issue) er.issue = "Choose the option closest to your situation.";
    if (s === 1) {
      if (data.description.trim().length < 20) er.description = "Please describe what happened in a few sentences.";
    }
    if (s === 2) {
      if (!data.name.trim()) er.name = "Please enter your name.";
      if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) er.email = "Please enter a valid email address.";
      if (data.contactMethod !== "Email" && data.phone.trim().length < 6) er.phone = "Add a phone number so we can call or message you.";
      if (!data.consent) er.consent = "Please confirm so we can contact you about your request.";
    }
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    trackFormStep("case_review", step + 2, data.issue);
    setStep((s) => s + 1);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate(2)) return;
    setStatus("sending");
    const lines = [
      `Request type: ${issue ? issue.label : data.issue}`,
      `Platform / exchange / wallet: ${data.platform || "-"}`,
      `Coins / assets: ${data.asset || "-"}`,
      `${isConsulting ? "Amount to invest or hold" : "Amount involved"}: ${data.amount || "-"}`,
      `When it started: ${data.when || "-"}`,
      isScam ? `Reported to police / fraud service: ${data.reported || "-"}` : null,
      isScam ? `Approached by other "recovery" firms: ${data.approached || "-"}` : null,
      `Country: ${data.country || "-"}`,
      `Preferred contact: ${data.contactMethod}`,
      "",
      "What happened:",
      data.description.trim(),
    ].filter((l) => l !== null);

    const params = {
      service: issue ? issue.group : "General",
      subservice: issue ? issue.label : data.issue,
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim() || "-",
      message: lines.join("\n"),
      loss_amount: data.amount || "-",
      platform: data.platform,
      country: data.country,
      contact_method: data.contactMethod,
      form_source: "case_review",
    };

    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, params, EMAILJS.publicKey);
      trackLeadDetails({
        formId: "case_review",
        service: params.service,
        subservice: data.issue,
        amountBand: data.amount || undefined,
        contactMethod: data.contactMethod,
      });
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const crumbs = [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Case review", url: `${SITE_URL}/case-review` },
  ];

  return (
    <PageShell>
      <SEO
        title="Start Your Crypto Case Review | Secure Ledger Solutions"
        description="Tell us what happened to your crypto in a few minutes. A specialist reviews your case confidentially. We never ask for seed phrases, private keys or passwords."
        url={`${SITE_URL}/case-review`}
        image={`${SITE_URL}/og/case-review.jpg`}
        schema={[breadcrumbSchema(crumbs)]}
      />

      <section className="bg-ink-50 bg-grid-faint">
        <Container className="py-10 md:py-16">
          <div ref={topRef} className="scroll-mt-32 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {status === "sent" ? (
                <div className="rounded-3xl bg-white p-7 md:p-10 ring-1 ring-ink-200">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
                    <CircleCheck size={30} aria-hidden="true" />
                  </span>
                  <h1 className="mt-6 text-3xl md:text-4xl font-extrabold tracking-tight text-ink-900">Thank you, we have your request</h1>
                  <p className="mt-4 text-lg text-ink-600">
                    A specialist will review what you sent and contact you by {data.contactMethod.toLowerCase()} at the details
                    you gave us.
                  </p>
                  <h2 className="mt-8 font-semibold text-ink-900">While you wait</h2>
                  <ul className="mt-4 space-y-3 text-ink-700">
                    <li className="flex gap-3"><CircleCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /> Keep every screenshot, email and transaction hash.</li>
                    <li className="flex gap-3"><CircleCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /> Do not send money to anyone who promises to release or recover your funds.</li>
                    <li className="flex gap-3"><CircleCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /> Never share your seed phrase, private keys or passwords, including with anyone claiming to be us.</li>
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/blog" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700">
                      Read our guides <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                    <Link to="/" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-ink-900 ring-1 ring-ink-200 hover:ring-brand-300">
                      Back to home
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 md:p-10 ring-1 ring-ink-200 shadow-[0_30px_60px_-40px_rgba(6,13,34,0.4)]">
                  <Eyebrow>Confidential case review</Eyebrow>
                  <h1 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight text-ink-900">Tell us what happened</h1>
                  <p className="mt-3 text-ink-600">Three short steps. A specialist reviews every request.</p>

                  {/* Progress */}
                  <ol className="mt-8 grid grid-cols-3 gap-2" aria-label="Form progress">
                    {STEPS.map((label, i) => (
                      <li key={label}>
                        <span className={`block h-1.5 rounded-full ${i <= step ? "bg-brand-600" : "bg-ink-200"}`} />
                        <span className={`mt-2 block text-xs font-semibold ${i === step ? "text-brand-700" : "text-ink-400"}`}>
                          {i + 1}. {label}
                        </span>
                      </li>
                    ))}
                  </ol>

                  {step === 0 && (
                    <fieldset className="mt-8">
                      <legend className="text-lg font-semibold text-ink-900">What do you need help with?</legend>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {ISSUES.map((opt) => {
                          const Icon = opt.icon;
                          const active = data.issue === opt.id;
                          return (
                            <label
                              key={opt.id}
                              className={`flex cursor-pointer gap-3 rounded-2xl p-4 ring-1 transition ${
                                active ? "bg-brand-50 ring-2 ring-brand-500" : "bg-white ring-ink-200 hover:ring-brand-300"
                              }`}
                            >
                              <input type="radio" name="issue" value={opt.id} checked={active} onChange={set("issue")} className="sr-only" />
                              <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${active ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600"}`}>
                                <Icon size={20} aria-hidden="true" />
                              </span>
                              <span>
                                <span className="block font-semibold text-ink-900">{opt.label}</span>
                                <span className="block text-sm leading-snug text-ink-500">{opt.desc}</span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.issue && <p className="mt-3 text-sm text-rose-600">{errors.issue}</p>}
                    </fieldset>
                  )}

                  {step === 1 && (
                    <div className="mt-8 space-y-5">
                      <p className="rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-700 ring-1 ring-ink-100">
                        <strong className="font-semibold">{issue ? issue.label : ""}</strong>
                        <button type="button" onClick={() => setStep(0)} className="ml-2 font-semibold text-brand-700 underline underline-offset-4">Change</button>
                      </p>
                      <div className="grid gap-5 md:grid-cols-2">
                        <Field label={isConsulting ? "Platforms or wallets you use" : "Platform, exchange or wallet involved"}>
                          <input className={inputCls} value={data.platform} onChange={set("platform")} placeholder="e.g. exchange, app or wallet name" />
                        </Field>
                        <Field label="Coins or assets">
                          <input className={inputCls} value={data.asset} onChange={set("asset")} placeholder="e.g. BTC, ETH, USDT" />
                        </Field>
                        <Field label={isConsulting ? "Amount you plan to invest or hold" : "Approximate amount involved"}>
                          <select className={inputCls} value={data.amount} onChange={set("amount")}>
                            <option value="">Select a range</option>
                            {AMOUNTS.map((a) => <option key={a}>{a}</option>)}
                          </select>
                        </Field>
                        {!isConsulting && (
                          <Field label="When did it start?">
                            <select className={inputCls} value={data.when} onChange={set("when")}>
                              <option value="">Select</option>
                              {WHEN.map((w) => <option key={w}>{w}</option>)}
                            </select>
                          </Field>
                        )}
                        {isScam && (
                          <>
                            <Field label="Have you reported it to the police or a fraud service?">
                              <select className={inputCls} value={data.reported} onChange={set("reported")}>
                                <option value="">Select</option>
                                <option>Yes</option>
                                <option>Not yet</option>
                              </select>
                            </Field>
                            <Field label="Has anyone else offered to recover your money?">
                              <select className={inputCls} value={data.approached} onChange={set("approached")}>
                                <option value="">Select</option>
                                <option>Yes</option>
                                <option>No</option>
                              </select>
                            </Field>
                          </>
                        )}
                      </div>
                      <Field label={isConsulting ? "What would you like help with?" : "What happened?"} required hint="Include dates, amounts and what the platform told you. Transaction hashes and wallet addresses are useful.">
                        <textarea
                          className={`${inputCls} h-40 resize-y`}
                          value={data.description}
                          onChange={set("description")}
                          placeholder={isConsulting ? "Your goals, what you hold today and your questions." : "Describe the situation in your own words."}
                        />
                      </Field>
                      {errors.description && <p className="-mt-3 text-sm text-rose-600">{errors.description}</p>}
                      <p className="flex gap-2.5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
                        <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                        Never include your seed phrase, private keys or passwords. We will never ask for them.
                      </p>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="mt-8 space-y-5">
                      <div className="grid gap-5 md:grid-cols-2">
                        <Field label="Full name" required>
                          <input className={inputCls} value={data.name} onChange={set("name")} autoComplete="name" />
                          {errors.name && <span className="mt-1.5 block text-sm text-rose-600">{errors.name}</span>}
                        </Field>
                        <Field label="Email" required>
                          <input type="email" className={inputCls} value={data.email} onChange={set("email")} autoComplete="email" />
                          {errors.email && <span className="mt-1.5 block text-sm text-rose-600">{errors.email}</span>}
                        </Field>
                        <Field label="Phone or WhatsApp" hint="Include your country code.">
                          <input type="tel" className={inputCls} value={data.phone} onChange={set("phone")} autoComplete="tel" placeholder="+44 …" />
                          {errors.phone && <span className="mt-1.5 block text-sm text-rose-600">{errors.phone}</span>}
                        </Field>
                        <Field label="Country">
                          <input className={inputCls} value={data.country} onChange={set("country")} autoComplete="country-name" />
                        </Field>
                      </div>
                      <fieldset>
                        <legend className="text-sm font-semibold text-ink-800">How should we contact you?</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {CONTACT_METHODS.map((m) => (
                            <label key={m} className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold ring-1 transition ${data.contactMethod === m ? "bg-brand-600 text-white ring-brand-600" : "bg-white text-ink-800 ring-ink-200 hover:ring-brand-300"}`}>
                              <input type="radio" name="contactMethod" value={m} checked={data.contactMethod === m} onChange={set("contactMethod")} className="sr-only" />
                              {m}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <label className="flex gap-3 text-sm text-ink-700">
                        <input type="checkbox" checked={data.consent} onChange={set("consent")} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" />
                        <span>
                          I agree that Secure Ledger Solutions may contact me about this request and handle my details as described
                          in the <Link to="/privacy-policy" className="font-semibold text-brand-700 underline underline-offset-4">privacy policy</Link>.
                        </span>
                      </label>
                      {errors.consent && <p className="-mt-2 text-sm text-rose-600">{errors.consent}</p>}
                      {status === "error" && (
                        <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800 ring-1 ring-rose-200">
                          Sorry, your request could not be sent. Please try again, or email us at{" "}
                          <a className="font-semibold underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                        </p>
                      )}
                    </div>
                  )}

                  <div className="mt-10 flex items-center justify-between gap-3 border-t border-ink-100 pt-6">
                    {step > 0 ? (
                      <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-semibold text-ink-700 hover:text-brand-700">
                        <ArrowLeft size={18} aria-hidden="true" /> Back
                      </button>
                    ) : (
                      <span />
                    )}
                    {step < 2 ? (
                      <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-[0_8px_24px_-8px_rgba(11,75,240,0.6)] hover:bg-brand-700">
                        Continue <ArrowRight size={18} aria-hidden="true" />
                      </button>
                    ) : (
                      <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-[0_8px_24px_-8px_rgba(11,75,240,0.6)] hover:bg-brand-700 disabled:opacity-60">
                        {status === "sending" ? (
                          <>
                            <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…
                          </>
                        ) : (
                          <>
                            Send for review <ArrowRight size={18} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-3xl bg-ink-950 bg-grid-dark p-7 text-white">
                <p className="text-lg font-semibold">What happens next</p>
                <ol className="mt-5 space-y-4 text-sm">
                  {[
                    "A specialist reads your request and checks the platform and any on-chain details you shared.",
                    "We contact you to ask follow-up questions and explain your options honestly.",
                    "If we can help, you get a clear plan, with any costs, before paid work starts.",
                  ].map((t, i) => (
                    <li key={t} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold">{i + 1}</span>
                      <span className="text-ink-200 leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <ul className="rounded-3xl bg-white p-7 ring-1 ring-ink-200 space-y-4 text-sm text-ink-700">
                <li className="flex gap-3"><Lock size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" /> Confidential: used only to review your request.</li>
                <li className="flex gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /> We never ask for seed phrases, private keys or passwords.</li>
                <li className="flex gap-3"><Scale size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" /> No guaranteed-recovery promises. Just an honest view.</li>
              </ul>
              <p className="px-2 text-sm text-ink-500">
                Prefer email? Write to <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand-700">{CONTACT_EMAIL}</a>.
              </p>
            </aside>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
