# Secure Ledger Solutions: Google Setup Runbook

Step-by-step setup for Google Tag Manager, Google Analytics 4, Search Console, Bing Webmaster Tools, Google Business Profile and Google Ads. The website code already sends all the events described here. Every step below happens inside the Google (or Microsoft) account, so it must be done by whoever owns those logins.

**IDs already on the site**

| Tool | ID | Where |
|---|---|---|
| Google Analytics 4 | `G-MD64Y280T9` | `public/index.html` (gtag.js); events sent from `src/lib/analytics.js` |
| Google Tag Manager | `GTM-KXHNSKRJ` | `public/index.html` (kept for future tags; **no GA4 tag in it**) |
| Google Ads | `AW-17983648844` | `public/index.html` (gtag config) |
| Meta Pixel | `759293260583820` | `public/index.html` |
| Search Console verification | meta tag + `public/googleb3569abc01a6cdec.html` | keep both |

**Which Google account owns what (14 December 2026)**

- **ghazanfar@agcgl.com** (main account): Search Console domain property `secureledgerssolutions.com` (Owner), and the GA4 account "Secure Ledger Solutions" (420466920) with property `secureledgerssolutions.com` (569684566), web stream `G-MD64Y280T9`. GA4 and Search Console are linked.
- **ghazanfarblinktader@gmail.com**: also an Owner of the Search Console property, and owner of GTM-KXHNSKRJ and the old, unused GA4 property G-WY9P52RGQG.
- **Google Ads AW-17983648844** belongs to whoever set up the Ads account. Its combined Google tag `GT-WR9FSKPK` also sends page views to **G-RHQZB6QR3D**, an Analytics property none of the accounts above can open. To stop that and bring Ads under the main account: in Google Ads, add ghazanfar@agcgl.com as Admin, remove G-RHQZB6QR3D as a destination of `GT-WR9FSKPK` (Tools, Data manager, Google tag), then link Ads to G-MD64Y280T9 (GA4 Admin, Product links, Google Ads links).

### How GA4 is set up

GA4 is loaded with gtag.js, not through GTM, so it works without publishing anything in GTM:

1. `public/index.html` configures `G-MD64Y280T9`; the Google tag sends the `page_view` for the first page load.
2. `src/lib/analytics.js` sends a `page_view` for every later route change (from `virtual_page_view`) plus `generate_lead`, `form_step`, `cta_click`, `contact_click` and `outbound_click`.
3. In GA4 Admin: mark `generate_lead` as a **key event**, and in the web stream's Enhanced measurement settings turn **off** "Page changes based on browser history events" and "Outbound clicks" so route changes and outbound clicks are not counted twice (both done on 14 December 2026).

Do not import `gtm-container-import.json` into GTM or add any GA4 tag there while this setup is in place: every event would be counted twice.

---

## 0. Deploy first

Deploy the `claude/pensive-hawking-bsnu9a` branch (or merge it into the deployed branch), then confirm:

- `https://www.secureledgerssolutions.com/sitemap.xml` lists 34 URLs, including `/crypto-recovery`, `/crypto-consulting`, `/case-review` and the nine service pages.
- `https://www.secureledgerssolutions.com/llms.txt` loads.
- Opening `/how-to-sell-large-amounts-of-bitcoin-otc` directly (not by clicking) loads the article. If it shows a blank page or a server 404, the host is not rewriting unknown paths to `index.html`. Fix the rewrite rule on the host before anything else.

---

## 1. Events the website sends to `dataLayer`

| Event | When | Parameters |
|---|---|---|
| `virtual_page_view` | Every page load and every in-app navigation | `page_path`, `page_location`, `page_title` |
| `generate_lead` | A form is sent successfully (case review, contact page and the assessment forms) | `form_id`, `lead_service`, `lead_subservice`, `lead_size_band`, `lead_amount_band`, `lead_contact_method`, `page_path` |
| `form_step` | A visitor moves to the next step of the case review (step 2 = details, step 3 = contact) | `form_id`, `form_step`, `lead_subservice`, `page_path` |
| `cta_click` | Any link to `/case-review` or `/contact-us` is clicked | `cta_type` (`case_review` or `contact`), `link_text`, `link_url`, `page_path` |
| `contact_click` | `mailto:`, `tel:` or WhatsApp link clicked | `contact_method` (`email`/`phone`/`whatsapp`), `link_text`, `link_url`, `page_path` |
| `outbound_click` | Link to another domain clicked | `link_text`, `link_url`, `page_path` |
| `video_start` | The homepage explainer video starts playing | `video_title`, `page_path` |
| `video_complete` | The explainer video plays to the end | `video_title`, `page_path` |

`form_id` values: `case_review` (the main lead form), `contact_page`, `assessment_home`, `assessment_liquidity`, `assessment_security_risk`, `assessment_asset_protection`.
`lead_service` on the case review: `Crypto Recovery` or `Crypto Consulting`. `lead_subservice` is the issue slug, for example `stuck-crypto-withdrawal`, `crypto-scam-recovery` or `crypto-consulting`.
`lead_amount_band` (case review): the band the visitor picked, for example `$10,000 – $50,000`. `lead_contact_method`: `Email`, `Phone call` or `WhatsApp`.
`lead_size_band` values (only when a transaction size is entered): `under_100k`, `100k_1m`, `1m_10m`, `10m_plus`.

No name, email, phone, wallet address or message text is ever sent to analytics.

The Meta Pixel `Lead` event is fired by the site code on every successful form. **Do not** add a second Meta Lead tag in GTM.

---

## 2. Google Tag Manager (container GTM-KXHNSKRJ)

Open tagmanager.google.com, then the container.

### 2.0 Fast path: import the ready-made container

`docs/marketing/gtm-container-import.json` holds every variable, trigger and tag from sections 2.1 to 2.3 (except the Google Ads conversion tag, which needs a label from Google Ads first).

1. First look at **Tags**. If a Google Tag or GA4 Configuration tag for `G-WY9P52RGQG` already exists, note its name: after the import you will keep only one of the two.
2. Go to **Admin**, then **Import Container**, choose the file, pick the **Default Workspace**, then **Merge** and **Rename conflicting tags, triggers and variables**.
3. Check the preview (it lists what will be added) and **Confirm**.
4. If step 1 found an existing GA4 tag, delete either it or the imported `Google Tag - GA4`, so only one remains. Two tags count every page view twice.
5. Continue with 2.4 (consent) and 2.5 (test and publish).

### 2.1 Variables (Variables, then User-Defined, then New, then Data Layer Variable)

Create one Data Layer Variable for each of these names; name each variable `DLV - <name>`:

`page_path`, `page_location`, `page_title`, `form_id`, `form_step`, `lead_service`, `lead_subservice`, `lead_size_band`, `lead_amount_band`, `lead_contact_method`, `cta_type`, `contact_method`, `link_text`, `link_url`, `video_title`

### 2.2 Triggers (Triggers, then New, then Custom Event)

| Trigger name | Event name |
|---|---|
| `CE - virtual_page_view` | `virtual_page_view` |
| `CE - generate_lead` | `generate_lead` |
| `CE - cta_click` | `cta_click` |
| `CE - contact_click` | `contact_click` |
| `CE - outbound_click` | `outbound_click` |
| `CE - form_step` | `form_step` |
| `CE - video` | `video_start|video_complete` (tick *Use regex matching*) |

### 2.3 Tags

First check whether a GA4 / Google tag for `G-WY9P52RGQG` already exists in the container. Edit it if it does; never create a second one, or every page view is counted twice.

1. **Google Tag: GA4** (tag type *Google Tag*)
   - Tag ID: `G-WY9P52RGQG`
   - Configuration settings: add parameter `send_page_view` = `false`
   - Trigger: *Initialization - All Pages*
2. **GA4 Event: page_view**
   - Measurement ID `G-WY9P52RGQG`, event name `page_view`
   - Parameters: `page_location` = `{{DLV - page_location}}`, `page_path` = `{{DLV - page_path}}`, `page_title` = `{{DLV - page_title}}`
   - Trigger: `CE - virtual_page_view`
3. **GA4 Event: generate_lead**
   - Event name `generate_lead`; parameters `form_id`, `lead_service`, `lead_subservice`, `lead_size_band`, `lead_amount_band`, `lead_contact_method`, `page_path` mapped to their DLVs
   - Trigger: `CE - generate_lead`
4. **GA4 Event: cta_click**: parameters `cta_type`, `link_text`, `link_url`, `page_path`; trigger `CE - cta_click`
5. **GA4 Event: contact_click**: parameters `contact_method`, `link_text`, `link_url`, `page_path`; trigger `CE - contact_click`
6. **GA4 Event: outbound_click**: parameters `link_text`, `link_url`, `page_path`; trigger `CE - outbound_click`
6a. **GA4 Event: form_step**: parameters `form_id`, `form_step`, `lead_subservice`, `page_path`; trigger `CE - form_step`
6b. **GA4 Event: {{Event}}** (event name = built-in variable *Event*): parameters `video_title`, `page_path`; trigger `CE - video`
7. **Conversion Linker**: trigger *All Pages* (required for Google Ads conversions)
8. **Google Ads Conversion: Lead** (after you create the conversion action in step 6.2)
   - Conversion ID `17983648844`, Conversion Label from Google Ads
   - Trigger: `CE - generate_lead`
9. **Optional: Microsoft Clarity** (free heatmaps and session recordings): add it from the Community Template Gallery with your Clarity project ID, trigger *All Pages*. Exclude the contact page from recordings or enable Clarity's text masking so form inputs are never recorded.

### 2.4 Consent (needed for UK and EU visitors)

The London address means UK traffic. For Google Ads remarketing and conversion modelling in the UK and EEA, Google requires Consent Mode v2 with a certified consent banner (CMP).

- Install a Google-certified CMP through its GTM template (Cookiebot, CookieYes, Usercentrics and others offer GTM templates).
- Set default consent to **denied** for the UK and EEA regions and **granted** elsewhere (check this against your own legal advice), then let the CMP update consent on the visitor's choice.
- In each Google tag, leave *Consent Settings* on the built-in consent checks.

### 2.5 Test and publish

1. Click **Preview** and open the site in Tag Assistant.
2. Navigate across three pages: you should see one `page_view` GA4 hit for each page.
3. Click a "Start case review" button: `cta_click` fires with `cta_type` = `case_review`.
4. Go through the case review: `form_step` fires for steps 2 and 3, then send it: `generate_lead` fires with `form_id` = `case_review`. Delete the test lead from your inbox afterwards.
5. Play the homepage video: `video_start` fires.
6. **Submit**, then version name `v3 – recovery & consulting relaunch`, then **Publish**.

---

## 3. Google Analytics 4 (property for G-WY9P52RGQG)

Admin settings:

1. **Data streams, then Web, then Enhanced measurement**
   - *Page views*: ON, but open its settings and turn **OFF** "Page changes based on browser history events" (GTM now sends these; leaving it on doubles page views).
   - *Form interactions*: OFF (unreliable with this form setup; `generate_lead` replaces it).
   - Scrolls, outbound clicks, site search, video engagement, file downloads: ON.
2. **Data retention**: Event data retention set to **14 months**.
3. **Key events** (Admin, then Data display, then Events): mark `generate_lead` as a key event. Optionally also `contact_click`.
4. **Custom dimensions** (Admin, then Custom definitions, then Event scope): `form_id`, `form_step`, `lead_service`, `lead_subservice`, `lead_size_band`, `lead_amount_band`, `lead_contact_method`, `cta_type`, `contact_method`, `video_title`, `page_path`.
5. **Internal traffic**: Admin, then Data streams, then Configure tag settings, then Define internal traffic: add office and team IP addresses, then activate the *Internal Traffic* data filter.
6. **Product links**: link **Google Ads** (enable auto-tagging) and **Search Console**.
7. **Google signals**: enable it for cross-device reporting, if your privacy policy covers it.
8. **Audiences** (for remarketing once Ads is approved):
   - Recovery-page visitors (page_path contains `crypto-recovery`, `stuck-crypto`, `frozen-exchange`, `scam-recovery`, `wallet-access`, `bankruptcy-claims`), last 30 days
   - Consulting-page visitors (page_path contains `consulting`, `buy-and-sell`, `portfolio-review`), last 30 days
   - Started the case review but did not send it (`form_step` without `generate_lead`), last 14 days
   - Blog readers with 2+ articles
   - Converted leads (event `generate_lead`), to **exclude** from prospecting
9. **Reports to save**: Explore, then Funnel: `page_view`, then `cta_click`, then `form_step` (step 2), then `form_step` (step 3), then `generate_lead`, broken down by *Session source/medium*, *Landing page* and `lead_subservice`.

---

## 4. Google Search Console

1. **Add a Domain property** (recommended): go to search.google.com/search-console, then Add property, then Domain, then `secureledgerssolutions.com`, and add the TXT record at your DNS provider. This covers http, https, www and every subdomain. Keep the existing URL-prefix verification (meta tag and HTML file) as well.
2. **Sitemaps**: submit `https://www.secureledgerssolutions.com/sitemap.xml`. Remove any old sitemap entries that return errors.
3. **URL Inspection, then Request indexing** for:
   - `/`
   - `/how-to-sell-large-amounts-of-bitcoin-otc`
   - `/genius-act-stablecoin-law-explained`
   - `/faqs`
   - `/custody-services`
4. **Pages report**: before this release every page also carried a canonical that pointed at the homepage. Expect "Duplicate, Google chose different canonical than user" and "Alternate page with proper canonical tag" counts to fall over the next 2 to 6 weeks. Use *Validate fix* on those issues once the release is live.
5. **Core Web Vitals and HTTPS reports**: check them monthly.
6. **Settings, then Associations**: link to GA4.
7. **Users and permissions**: add the marketing team as *Full* users and keep the account owner separate.

---

## 5. Bing Webmaster Tools (also feeds ChatGPT search and Copilot)

1. Go to bing.com/webmasters, then **Import from Google Search Console**. This takes one click and copies verification and sitemaps.
2. If importing is not possible, choose the meta-tag method: paste the `msvalidate.01` token into the commented line in `public/index.html`.
3. Confirm that the sitemap was submitted and request indexing of `/crypto-recovery`, `/crypto-consulting`, `/case-review` and the new article `/crypto-recovery-scams-warning-signs` through *URL Submission*.
4. Optional later: enable **IndexNow** so new posts are picked up within hours.

---

## 6. Google Ads (AW-17983648844)

### 6.1 Policy first

**Recovery services are a high-risk category for ad platforms, so check before spending.** Fake "fund recovery" firms are a well-known scam, and both Google and Meta prohibit deceptive financial ads. Searches in December 2026 did not find a Google or Meta rule that names crypto recovery services, but that is not the same as approval. Before running recovery ads:

- Read Google's *Financial products and services*, *Cryptocurrencies and related products*, *Misrepresentation* and *Unreliable claims* policies, and Meta's *Cryptocurrency products and services* and *Fraud, scams and deceptive practices* standards. Ask your Google Ads and Meta account representatives in writing whether "crypto recovery assistance" ads are allowed in each target country, and whether **Financial services verification** applies to you there.
- Never use guarantee language ("100% recovery", "get your money back") in ads or on landing pages. The site copy already avoids it.
- Crypto **consulting** and wallet-security advice are a safer starting point than recovery ads. Ads for buying, selling or trading crypto (including OTC) fall under the crypto policy and need **certification per country**: in Google Ads go to Admin, then Policy, then Account, then **Apply for certification**. That usually needs a local registration or licence (US: FinCEN MSB and state licences; UK: FCA cryptoasset registration; EU: MiCA CASP authorisation).

A disapproved ad is recoverable; a suspended account often is not. If in doubt, start with brand search and SEO, and add paid campaigns after the policy answer is in writing.

### 6.2 Conversion setup (do this now, even before ads run)

1. Go to Goals, then Conversions, then New conversion action, then Website, then **Add a conversion action manually**.
2. Name it **Lead: case review**, category *Submit lead form*, value: use a fixed estimated lead value once you know your close rate and deal value.
3. Count: *One*; click-through window 90 days.
4. Copy the **conversion label** into the GTM tag from section 2.3 (tag 8).
5. Also import the GA4 key event `generate_lead` as a secondary conversion, for cross-checking.

### 6.3 First campaigns (after the policy check)

1. **Brand search**: exact and phrase match on "secure ledger solutions" and its misspellings. This protects the brand from competitors and scam lookalikes.
2. **Consulting search**: "crypto consultant", "crypto investment advisor", "crypto portfolio review", "how to buy bitcoin safely". Landing pages: `/crypto-consulting` and the three consulting pages.
3. **Recovery search, only if allowed in writing**: problem-led phrase and exact match such as "crypto withdrawal pending", "exchange account frozen", "sent crypto to wrong network", "lost crypto wallet password", "ftx claim help". Send each ad group to its matching service page, not the homepage. Negatives: "free", "hack", "hacker", "app", "price", "prediction", "jobs". Exclude searches for named recovery firms.
4. Use the case review as the conversion; count a lead only on `generate_lead`, not on clicks.

---

## 7. Google Business Profile

### 7.1 Eligibility check (read before applying)

- A profile needs a **real, staffed location where customers can meet you during the stated hours**, or a service-area business with no public address.
- Virtual offices, mailboxes and co-working desks that are not permanently staffed are **not eligible**. Using one is the most common reason for suspensions.
- Create **one profile per real office**: London and Cleveland only if both are genuinely staffed. If neither is, create a **service-area business** profile with the address hidden.
- Use the **exact** business name as written on signage and legal documents: `Secure Ledger Solutions`. Adding keywords to the name, such as "Secure Ledger Solutions – Crypto OTC Desk London", violates the guidelines.

### 7.2 Create and verify

1. Go to business.google.com, then **Add business**, then enter the name.
2. **Primary category**: pick the closest true match, for example *Consultant* or *Financial consultant*. Add secondary categories only if they are true. Do not choose a category that implies you are a law firm, a bank or a licensed investment adviser unless you are.
3. Enter the address, or choose service area: list the cities and regions you actually serve.
4. **Phone**: add a direct business number. The website currently shows no phone number; adding one to the footer and contact page as well improves both trust and conversions.
5. **Website**: `https://www.secureledgerssolutions.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
6. **Verify**: Google usually asks for a video showing the signage, the office and proof of management (keys, business documents). Prepare these first.

### 7.3 Ready-to-paste content

**Business description (up to 750 characters):**

> Secure Ledger Solutions is a team with 10 years in crypto. We help people and businesses when crypto goes wrong: withdrawals stuck on an exchange or app, frozen or restricted accounts, scams and hacks, lost wallet access, crypto sent to the wrong network, and claims against collapsed exchanges. We review your case, trace funds on the blockchain, prepare evidence and escalate with platforms and the right authorities. We also offer plain-language crypto consulting: long and short-term investment strategy, buying and selling safely and portfolio reviews. We never ask for seed phrases or private keys and never guarantee recovery. Start a confidential case review.

(Count the characters before pasting; trim the last sentence if it runs over 750.)

**Services to list:**

- Crypto Recovery Case Review
- Stuck Crypto Withdrawal Help
- Frozen Exchange Account Help
- Crypto Scam & Hack Recovery Assistance
- Blockchain Fund Tracing & Evidence Reports
- Lost Crypto Wallet Access
- Wrong Network / Misdirected Transfer Help
- Exchange Bankruptcy Claims Help
- Crypto Investment Consulting
- Crypto Portfolio Review
- Wallet Security & Custody Advice

**After verification**

- Add 10 or more real photos: logo, cover image, office exterior with signage, interior, and the team.
- Post weekly: repurpose the homepage market briefing, each new article and scam warnings as GBP posts with a "Learn more" button.
- Ask every satisfied client for a review using the profile's *Ask for reviews* link, and reply to every review within 48 hours. Never buy or incentivise reviews.
- Keep the name, address and phone **identical** across the profile, the website footer, the schema in `src/seo/site.js`, LinkedIn, Facebook and directories.

---

## 8. Post-launch QA checklist

- [ ] Tag Assistant shows exactly one GA4 `page_view` for each navigation
- [ ] `generate_lead` appears in GA4 *Realtime* after a test case review
- [ ] `form_step` and `video_start` appear in GA4 *Realtime*
- [ ] Google Ads conversion status shows *Recording conversions* within 48 hours of the first real lead
- [ ] Meta Events Manager shows `Lead` events
- [ ] Search Console sitemap status is *Success*; the new hub and service pages and the new article are indexed within 2 weeks
- [ ] Bing sitemap is processed
- [ ] Sharing any page on LinkedIn or WhatsApp shows the site's default title and image (check with LinkedIn Post Inspector). Per-article previews need pre-rendering; see section 6 of the Growth Plan.
