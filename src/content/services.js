import {
  Hourglass,
  Lock,
  ShieldAlert,
  KeyRound,
  Route,
  Landmark,
  TrendingUp,
  ArrowLeftRight,
  ChartPie,
  ShieldCheck,
  Building2,
} from "lucide-react";

// Content for every service page. ServicePage.jsx renders these objects, so
// copy, SEO tags and FAQ schema all come from one place.
//
// Writing rules for this file (they protect the brand and ad approval):
// - Never promise or guarantee recovery, results or returns.
// - Never invent numbers, success rates, client counts or response times.
// - Say plainly what cannot be done (blockchain transactions cannot be reversed).
// - Never ask visitors for seed phrases, private keys or passwords.

export const RECOVERY_SERVICES = [
  {
    slug: "stuck-crypto-withdrawal",
    path: "/stuck-crypto-withdrawal",
    group: "recovery",
    icon: Hourglass,
    navTitle: "Stuck withdrawals",
    navDesc: "Withdrawal pending, on hold or “under review” for days.",
    seo: {
      title: "Crypto Withdrawal Stuck or Pending? | Secure Ledger Solutions",
      description:
        "Exchange withdrawal on hold, pending or under review? We find out why, prepare what the platform needs and escalate it properly. Request a case review.",
    },
    hero: {
      eyebrow: "Crypto recovery · Stuck withdrawals",
      title: "Crypto withdrawal stuck, pending or “under review”?",
      intro:
        "When an exchange or app will not release your money, the reason is usually buried in compliance rules, missing documents or a platform problem. We find the real reason, prepare exactly what the platform asks for and escalate through the right channels until you get an answer.",
    },
    symptoms: [
      "Your withdrawal has shown “pending”, “processing” or “under review” for days",
      "Support replies with copy-paste answers, or not at all",
      "You are asked for the same verification documents again and again",
      "The withdrawal was cancelled and the funds returned without a clear reason",
      "The platform says you must pay a “fee”, “tax” or “deposit” before you can withdraw",
    ],
    causes: [
      { title: "Compliance review", text: "Anti-money-laundering checks, source-of-funds questions or a review triggered by a large or unusual withdrawal." },
      { title: "Verification gaps", text: "A name mismatch with your bank, expired ID, or missing proof of address or income." },
      { title: "Security holds", text: "Automatic holds after a password, 2FA, device or withdrawal-address change." },
      { title: "Network or wallet issues", text: "Maintenance on one network, a wrong network choice, or a missing memo or tag." },
      { title: "Platform trouble", text: "Liquidity or solvency problems, often first seen as slower and slower withdrawals." },
      { title: "A fake platform", text: "Sites that demand an upfront “fee” or “tax” to release your balance are almost always scams." },
    ],
    help: [
      { title: "Diagnose the hold", text: "We read the platform's terms, its messages to you and the on-chain record to pin down the actual reason." },
      { title: "Build the compliance pack", text: "Source-of-funds documents, statements and transaction history, organised the way compliance teams expect to see them." },
      { title: "Escalate the right way", text: "Formal complaints, the platform's own escalation route and, where it is licensed, its regulator or complaints body." },
      { title: "Check the platform", text: "Licensing, public warnings and on-chain activity. If it turns out to be a fake platform, we switch to a scam response." },
      { title: "Keep a paper trail", text: "A dated record of every contact, ready for a regulator, a lawyer or the police if it is needed." },
    ],
    prepare: [
      "The platform's name and your account email (never your password or 2FA codes)",
      "Screenshots of the withdrawal status and every message from support",
      "Withdrawal references or transaction IDs, with dates and amounts",
      "The verification and source-of-funds documents you have already sent",
    ],
    honest:
      "Most genuine holds are resolved once the platform gets the information it needs, in a form its compliance team can sign off. If a platform demands a payment before it will release your money, treat it as a scam: stop paying and see our scam help page.",
    faqs: [
      {
        q: "How long can an exchange hold my crypto withdrawal?",
        a: "It depends on the platform's terms and the reason for the hold. Compliance reviews can take days or weeks. Ask in writing for the reason and an expected timeline. If the platform goes past its own stated timelines without explaining why, it is time to escalate formally.",
      },
      {
        q: "The platform says I must pay a fee or tax before I can withdraw. Should I pay?",
        a: "No. Genuine exchanges take fees out of your balance. A demand for a new payment before your money is released is one of the most common signs of a fake investment platform.",
      },
      {
        q: "Will you log in to my exchange account for me?",
        a: "No, and you should never share your password or 2FA codes with anyone. We guide you, prepare the documents and draft the messages. You stay in control of your account.",
      },
    ],
    related: ["frozen-exchange-account", "crypto-scam-recovery", "exchange-bankruptcy-claims"],
  },
  {
    slug: "frozen-exchange-account",
    path: "/frozen-exchange-account",
    group: "recovery",
    icon: Lock,
    navTitle: "Frozen or restricted accounts",
    navDesc: "Account locked, suspended or restricted by an exchange.",
    seo: {
      title: "Crypto Exchange Account Frozen or Restricted? | Secure Ledger Solutions",
      description:
        "Exchange account frozen, locked or restricted? We find out why, prepare the documents compliance asks for and escalate until you get a clear answer.",
    },
    hero: {
      eyebrow: "Crypto recovery · Frozen accounts",
      title: "Exchange account frozen, locked or restricted?",
      intro:
        "A frozen account usually means the exchange needs to clear a compliance question before it lets money move. We help you find out what triggered it, answer it properly the first time and push for a decision.",
    },
    symptoms: [
      "You can log in but cannot trade, send or withdraw",
      "Your account shows “restricted”, “suspended” or “under investigation”",
      "You keep sending documents but nothing changes",
      "The exchange closed your account and gave you a deadline to withdraw",
      "Funds were frozen after a deposit from someone else's wallet",
    ],
    causes: [
      { title: "Enhanced due diligence", text: "Extra checks on identity, source of funds or source of wealth, often after larger deposits." },
      { title: "Flagged incoming funds", text: "Coins that passed through a mixer, a sanctioned address or a hacked wallet, even if you did not know." },
      { title: "Unusual activity", text: "Logins from new countries, sudden large transfers or patterns that look like account takeover." },
      { title: "Jurisdiction limits", text: "The platform stopped serving your country or a product you used." },
      { title: "Legal orders", text: "A freeze requested by law enforcement or ordered by a court." },
    ],
    help: [
      { title: "Identify the freeze type", text: "Compliance hold, security lock, closure or legal order: each needs a different response." },
      { title: "Prepare your response pack", text: "A clear source-of-funds story backed by statements, wallet history and explanations of the flagged transactions." },
      { title: "Trace the flagged funds", text: "We review the on-chain history of the coins in question so you can explain where they came from." },
      { title: "Escalate and follow up", text: "Formal complaints, regulator routes where available and, if needed, a referral to a lawyer." },
      { title: "Handle closures safely", text: "If the account is being closed, we help you move the balance to a wallet you control, step by step." },
    ],
    prepare: [
      "Screenshots of the restriction notice and all support messages",
      "Bank statements or records that show where the deposited money came from",
      "Transaction IDs of the deposits the exchange is asking about",
      "Any deadline the exchange has given you",
    ],
    honest:
      "When a freeze comes from a court or law-enforcement order, the exchange cannot lift it just because you ask. In that case we help you understand the order and put you in touch with a lawyer.",
    faqs: [
      {
        q: "Why was my crypto exchange account frozen without warning?",
        a: "Exchanges must run anti-money-laundering checks and often freeze first and ask questions afterwards. Common triggers are a large or unusual transaction, funds linked to a risky address, or a login that looks like account takeover.",
      },
      {
        q: "Will sending more documents unfreeze my account?",
        a: "Only if they are the right documents and they answer the actual question. Sending scattered files often restarts the queue. A single, organised response that explains the money trail works far better.",
      },
      {
        q: "Someone sent me crypto that turned out to be stolen. Am I in trouble?",
        a: "Not necessarily, but you will need to show your side clearly: who sent it, why and when. Do not move the funds around while the review is open. We help you put that explanation together.",
      },
    ],
    related: ["stuck-crypto-withdrawal", "crypto-scam-recovery", "lost-crypto-wallet-access"],
  },
  {
    slug: "crypto-scam-recovery",
    path: "/crypto-scam-recovery",
    group: "recovery",
    icon: ShieldAlert,
    navTitle: "Scams & hacks",
    navDesc: "Fund tracing, evidence reports and fast next steps.",
    seo: {
      title: "Crypto Scam & Hack Help: Trace Stolen Funds | Secure Ledger Solutions",
      description:
        "Lost crypto to a scam, fake platform or hack? We trace the funds, build an evidence report for exchanges and police, and tell you honestly what can be done.",
    },
    hero: {
      eyebrow: "Crypto recovery · Scams and hacks",
      title: "Scammed or hacked? Trace your crypto and act fast.",
      intro:
        "Stolen crypto can often be followed on the blockchain. When it lands on an exchange or service that can freeze it, a strong, well-documented report gives you the best chance of getting it stopped. We do the tracing, build the report and tell you plainly what is realistic.",
    },
    urgent: {
      title: "Do these four things now",
      steps: [
        "Stop sending money, including any “fee”, “tax” or “recovery” payment.",
        "Move any remaining funds from the affected wallet to a brand-new wallet with a new seed phrase.",
        "Save the evidence: transaction hashes, wallet addresses, chats, emails, website links and screenshots.",
        "Report it to the police and your national fraud reporting service (for example IC3 in the US).",
      ],
    },
    symptoms: [
      "An investment platform or app shows profits but blocks withdrawals or asks for more payments",
      "You met the “adviser” through a dating app, WhatsApp, Telegram or social media",
      "Your wallet was drained after you connected it to a website or signed a transaction",
      "Your phone number or email was taken over and your accounts were emptied",
      "A fake “support agent” asked for your seed phrase or screen access",
    ],
    causes: [
      { title: "Fake investment platforms", text: "Professional-looking sites and apps that show fake profits, then invent fees to keep you paying." },
      { title: "Romance and “pig butchering” scams", text: "Long-running relationships built to win trust before steering you into a fake platform." },
      { title: "Wallet drainers and phishing", text: "Malicious approvals, fake airdrops and look-alike sites that empty a wallet in seconds." },
      { title: "Account takeover", text: "SIM swaps, stolen email access or malware that captures passwords and 2FA codes." },
    ],
    help: [
      { title: "Blockchain tracing", text: "We follow the funds across wallets, swaps and bridges to find where they end up, often at an exchange." },
      { title: "Evidence and tracing report", text: "A clear report with addresses, transactions and a timeline that police, lawyers and exchanges can act on." },
      { title: "Exchange notifications", text: "When funds reach a regulated exchange, we help you alert it with the evidence. Freezes usually also need a police or court request." },
      { title: "Police and lawyer coordination", text: "We help you file a strong report and, where the amount justifies it, refer you to lawyers for civil action." },
      { title: "Secure what is left", text: "New wallets, clean devices and better account security so the same thing cannot happen twice." },
    ],
    prepare: [
      "Transaction hashes (TXIDs) and the wallet addresses you sent to",
      "The website or app name and its links",
      "Chats, emails and screenshots with the scammer",
      "Any police or fraud report reference numbers",
    ],
    honest:
      "No one can reverse a blockchain transaction. Recovery is only possible when stolen funds reach a platform that can freeze them, and that platform or the authorities act. Speed matters. After reviewing your case we tell you whether there is a realistic path, and if there is not, we say so.",
    warning: true,
    faqs: [
      {
        q: "Can stolen crypto be recovered?",
        a: "Sometimes. Funds can be traced on the blockchain, and when they reach an exchange or service that cooperates with law enforcement, they can be frozen and in some cases returned. If the funds stay in wallets the thief controls, or pass through services that ignore requests, recovery is unlikely. Anyone who guarantees recovery is not telling the truth.",
      },
      {
        q: "Someone contacted me offering to get my money back. Is it genuine?",
        a: "Be very careful. The FBI has repeatedly warned about fake recovery companies and fake law firms that target scam victims, ask for upfront fees and then disappear. Genuine services do not cold-call scam victims, do not guarantee results and never ask for your seed phrase.",
      },
      {
        q: "Should I still go to the police if I work with you?",
        a: "Yes. A police report is often needed before an exchange will freeze funds, and it creates an official record. We help you make that report as strong and clear as possible.",
      },
      {
        q: "How quickly should I act?",
        a: "As soon as possible. Scammers move funds quickly, and the chance of a freeze is highest while the funds are still on their way through exchanges.",
      },
    ],
    related: ["frozen-exchange-account", "stuck-crypto-withdrawal", "lost-crypto-wallet-access"],
  },
  {
    slug: "lost-crypto-wallet-access",
    path: "/lost-crypto-wallet-access",
    group: "recovery",
    icon: KeyRound,
    navTitle: "Lost wallet access",
    navDesc: "Forgotten password, missing seed words, broken device.",
    seo: {
      title: "Lost Crypto Wallet Access? Wallet Recovery Help | Secure Ledger Solutions",
      description:
        "Forgot your wallet password, missing seed words or a broken hardware wallet? We check what is recoverable and guide you step by step. Your keys stay yours.",
    },
    hero: {
      eyebrow: "Crypto recovery · Wallet access",
      title: "Locked out of your crypto wallet?",
      intro:
        "Many “lost” wallets are not lost at all: a typo in one seed word, the wrong derivation path or a forgotten passphrase. We work out what you still have, what is technically possible and the safest way to get back in.",
    },
    symptoms: [
      "You forgot the wallet password or PIN",
      "Your seed phrase has a missing, misspelled or unreadable word",
      "You found an old wallet file or app from years ago",
      "Your hardware wallet is broken, reset or lost",
      "You inherited crypto but have no access details",
      "You lost the 2FA device for an exchange account",
    ],
    causes: [
      { title: "Seed phrase problems", text: "Words in the wrong order, spelling mistakes, a missing word or a forgotten extra passphrase." },
      { title: "Wrong wallet settings", text: "Restoring into a wallet that uses a different derivation path or address type, so the balance looks like zero." },
      { title: "Old wallet formats", text: "Wallet files from older software versions that newer apps cannot open directly." },
      { title: "Device failure", text: "A hardware wallet that is damaged, reset after wrong PIN attempts or simply lost." },
    ],
    help: [
      { title: "Recovery assessment", text: "We identify the wallet type, what you still have and whether recovery is technically possible." },
      { title: "Seed phrase troubleshooting", text: "Order, spelling and missing-word problems, with an honest view of how many unknowns are solvable." },
      { title: "Old wallet files", text: "We identify the software and version and the right way to open or import the file." },
      { title: "Hardware wallet restores", text: "Restoring on a new device with the right settings, paths and passphrase." },
      { title: "Exchange and inheritance access", text: "The platform's official account-recovery route, and the documents executors need." },
    ],
    prepare: [
      "The wallet name or app, and roughly when you created it",
      "What you remember: part of the password, how many seed words you have",
      "Hardware wallet model, if you used one",
      "For inheritance: death certificate, will or probate documents",
    ],
    honest:
      "If the seed phrase and every backup are gone and the wallet cannot be opened, nobody can recover the funds: there is no “forgot password” button on a blockchain. Never share your full seed phrase with anyone, including us.",
    faqs: [
      {
        q: "Can a crypto wallet be recovered without the seed phrase?",
        a: "Sometimes, if you still have the wallet file or device plus most of the password, or an exchange account with identity verification. Without the seed phrase, the wallet file and the device, it is not possible.",
      },
      {
        q: "I remember most of my wallet password. Can it be recovered?",
        a: "Often yes. When you remember the pattern or most of the characters, the number of possibilities can be small enough to test. How likely it is depends on how much you remember.",
      },
      {
        q: "Is it safe to share my seed phrase with a recovery service?",
        a: "No. Anyone with your seed phrase can take your funds. A trustworthy service will never ask you to type or send your full seed phrase.",
      },
    ],
    related: ["stuck-crypto-transaction", "crypto-scam-recovery", "crypto-portfolio-review"],
  },
  {
    slug: "stuck-crypto-transaction",
    path: "/stuck-crypto-transaction",
    group: "recovery",
    icon: Route,
    navTitle: "Stuck or misdirected transfers",
    navDesc: "Unconfirmed, missing deposit, wrong network or memo.",
    seo: {
      title: "Crypto Sent to Wrong Network or Stuck? | Secure Ledger Solutions",
      description:
        "Transaction unconfirmed, deposit missing, or crypto sent on the wrong network or without a memo? We find where your funds are and what can be done.",
    },
    hero: {
      eyebrow: "Crypto recovery · Transfers",
      title: "Transaction stuck, missing or sent to the wrong network?",
      intro:
        "A transfer that never arrives is stressful, but the blockchain always shows where the coins went. We find them, then work out the fastest route back: a fee bump, the exchange's own recovery process or a wallet that supports the network they landed on.",
    },
    symptoms: [
      "Your transaction has been unconfirmed for hours or days",
      "The transfer is confirmed on the blockchain but your exchange has not credited it",
      "You picked the wrong network (for example BEP-20 instead of ERC-20)",
      "You forgot the memo, tag or destination tag",
      "You sent funds to a contract address or a mistyped address",
    ],
    causes: [
      { title: "Low network fee", text: "The transaction is waiting in the queue because the fee was too low when it was sent." },
      { title: "Network mismatch", text: "Same token, different chain: the receiving platform does not support the network you used." },
      { title: "Missing memo or tag", text: "Shared exchange addresses need a memo to know whose account to credit." },
      { title: "Wrong address", text: "A typo, a clipboard-hijacking virus or an old deposit address that is no longer valid." },
    ],
    help: [
      { title: "Locate the funds", text: "Block explorer analysis to confirm exactly where the coins are now." },
      { title: "Speed up stuck transfers", text: "Guidance on fee-bumping options such as replace-by-fee or child-pays-for-parent, where the wallet supports them." },
      { title: "Exchange recovery requests", text: "Many exchanges can recover wrong-network or missing-memo deposits. We prepare a complete request." },
      { title: "Same-address recovery", text: "If you sent to your own address on another compatible chain, we show you how to reach it safely." },
      { title: "Wrong-address assessment", text: "An honest view of whether the receiving address belongs to a platform that can help." },
    ],
    prepare: [
      "The transaction hash (TXID)",
      "Sending wallet or exchange, and the receiving platform",
      "The network you selected and the coin or token",
      "Screenshots of the withdrawal and deposit pages",
    ],
    honest:
      "If funds went to an address nobody controls, or to a stranger who will not return them, they cannot be pulled back. Wrong-network and missing-memo deposits to exchanges, though, are often recoverable through the exchange's own process.",
    faqs: [
      {
        q: "I sent crypto on the wrong network. Is it lost?",
        a: "Not always. If you sent to an exchange, it may be able to recover it manually. If you sent to your own wallet address on a compatible network, you can often reach the funds by adding that network to your wallet.",
      },
      {
        q: "Why is my Bitcoin transaction unconfirmed?",
        a: "Usually because the fee was too low for network demand at the time. Depending on your wallet, you may be able to raise the fee, or the transaction may eventually confirm or drop out of the queue.",
      },
      {
        q: "My deposit is confirmed but the exchange has not credited it. What now?",
        a: "Check that you used the right network and memo. Then open a ticket with the transaction hash. If it stalls, we help you escalate with the right details.",
      },
    ],
    related: ["stuck-crypto-withdrawal", "lost-crypto-wallet-access", "buy-and-sell-crypto-safely"],
  },
  {
    slug: "exchange-bankruptcy-claims",
    path: "/exchange-bankruptcy-claims",
    group: "recovery",
    icon: Landmark,
    navTitle: "Collapsed exchange claims",
    navDesc: "Funds stuck in bankrupt platforms like FTX or Celsius.",
    seo: {
      title: "FTX & Exchange Bankruptcy Claims Help | Secure Ledger Solutions",
      description:
        "Money stuck in a bankrupt or collapsed crypto platform? We help you check your claim, gather the documents, complete KYC for distributions and avoid claim scams.",
    },
    hero: {
      eyebrow: "Crypto recovery · Exchange collapses",
      title: "Funds stuck in a collapsed or bankrupt crypto platform?",
      intro:
        "When a platform like FTX, Celsius, BlockFi or Mt. Gox fails, getting money back runs through a formal claims process with strict steps and deadlines. We help you understand where your claim stands, get the paperwork right and avoid the phishing that targets creditors.",
    },
    symptoms: [
      "The platform paused withdrawals and then filed for bankruptcy",
      "You are not sure whether you filed a claim, or what you are owed",
      "You received emails about distributions or KYC and cannot tell if they are genuine",
      "You missed a step or a deadline and do not know your options",
      "Strangers are offering to buy your claim",
    ],
    causes: [
      { title: "Formal insolvency", text: "Courts and appointed administrators control the assets and decide on payouts and timelines." },
      { title: "Paperwork-heavy process", text: "Claims, identity checks and tax forms must be completed exactly as the administrator requires." },
      { title: "Phishing and fake portals", text: "Creditors are prime targets for fake claim sites and emails asking them to “connect a wallet”." },
    ],
    help: [
      { title: "Claim status check", text: "We help you find your claim in the official records and understand its status." },
      { title: "Document preparation", text: "Account statements, balances and the records the administrator asks for." },
      { title: "Distribution KYC and tax forms", text: "Step-by-step help completing the checks needed to receive a distribution." },
      { title: "Scam screening", text: "We check suspicious emails and websites before you click or sign anything." },
      { title: "Claim sale questions", text: "If you are approached to sell your claim, we explain the trade-offs so you can decide." },
    ],
    prepare: [
      "The platform's name and your account email",
      "Any claim number or confirmation emails",
      "Old statements, screenshots or exports of your balances",
      "Any emails you are unsure about (do not click the links)",
    ],
    honest:
      "Bankruptcy payouts and timelines are set by the court and the administrator, not by us or any adviser. What we do is make sure you follow the process correctly and do not lose your share to a mistake or a phishing site.",
    faqs: [
      {
        q: "Can I still get money back from a bankrupt crypto exchange?",
        a: "Often, through the bankruptcy process. How much and when depends on the case. The official claims portal and court filings are the source of truth; we help you navigate them.",
      },
      {
        q: "I got an email about my distribution. How do I know it is real?",
        a: "Do not click links in the email. Go to the official claims portal directly from the court-appointed administrator's site. If in doubt, send it to us before you do anything.",
      },
      {
        q: "Should I sell my bankruptcy claim?",
        a: "It depends on the offer, the expected recovery and how long you are willing to wait. Selling gives certainty now at a discount. We help you compare the options.",
      },
    ],
    related: ["stuck-crypto-withdrawal", "crypto-scam-recovery", "crypto-portfolio-review"],
  },
];

export const CONSULTING_SERVICES = [
  {
    slug: "crypto-investment-consulting",
    path: "/crypto-investment-consulting",
    group: "consulting",
    icon: TrendingUp,
    navTitle: "Investment strategy",
    navDesc: "Long-term and short-term plans with clear risk rules.",
    seo: {
      title: "Crypto Investment Consulting & Strategy | Secure Ledger Solutions",
      description:
        "Get a clear crypto plan from specialists with 10 years in the market: long-term allocation, short-term trading rules, risk limits and when to take profit.",
    },
    hero: {
      eyebrow: "Crypto consulting · Investment strategy",
      title: "A clear crypto investment plan, built around you",
      intro:
        "Crypto rewards discipline and punishes guesswork. Our consultants, with 10 years in crypto markets, help you set goals, choose a long-term core, define short-term rules and decide in advance when to take profit or cut losses.",
    },
    symptoms: [
      "You bought at the top and are unsure whether to hold, add or sell",
      "You want exposure to crypto but do not know how much is sensible",
      "You trade on gut feeling and want a rule-based approach",
      "You hold many small coins and want a cleaner portfolio",
      "You run a business and are considering crypto or stablecoins in treasury",
    ],
    causesTitle: "What your plan covers",
    causes: [
      { title: "Goals and risk profile", text: "Time horizon, income needs and how big a drawdown you can live with." },
      { title: "Long-term core", text: "Allocation, regular-buying plans and rebalancing rules for the assets you intend to hold for years." },
      { title: "Short-term strategy", text: "Position sizing, entry and exit rules and loss limits for active trading, if you want it." },
      { title: "Market context", text: "Cycles, liquidity and regulation, such as the GENIUS Act for stablecoins, explained in plain language." },
      { title: "Profit-taking and exits", text: "Price levels and conditions decided in advance, so emotions do not make the call." },
      { title: "Records and tax readiness", text: "Clean records for your accountant or tax adviser." },
    ],
    helpTitle: "How the consultation works",
    help: [
      { title: "Discovery call", text: "We learn your goals, experience and current holdings." },
      { title: "Portfolio and risk review", text: "Where your crypto sits, what you hold and the risks you may be missing." },
      { title: "Your written plan", text: "A practical plan with allocation, rules and an action list." },
      { title: "Follow-up sessions", text: "Optional check-ins when markets move or your situation changes." },
    ],
    prepare: [
      "A list or screenshots of your current holdings and where they are held",
      "Your goals and time horizon",
      "How much you plan to invest, and how often",
    ],
    honest:
      "Crypto is volatile and you can lose money. We help you make informed decisions with a clear plan; we do not promise returns, and you keep full control of your accounts and funds.",
    faqs: [
      {
        q: "Is crypto a good long-term investment?",
        a: "It depends on your goals, time horizon and tolerance for large price swings. Some assets have long track records; many do not. A plan that sizes crypto sensibly within your wider finances matters more than picking the next winner.",
      },
      {
        q: "Do you manage my money or trade for me?",
        a: "Consulting means advice and planning. You keep control of your accounts and make the trades yourself.",
      },
      {
        q: "I am a complete beginner. Is this for me?",
        a: "Yes. We start with the basics: how crypto works, how to buy safely, how to store it and how much risk is sensible.",
      },
    ],
    related: ["crypto-portfolio-review", "buy-and-sell-crypto-safely", "crypto-scam-recovery"],
  },
  {
    slug: "buy-and-sell-crypto-safely",
    path: "/buy-and-sell-crypto-safely",
    group: "consulting",
    icon: ArrowLeftRight,
    navTitle: "Buying & selling",
    navDesc: "Choose platforms, cash out smoothly, handle large orders.",
    seo: {
      title: "Buy & Sell Crypto Safely: Expert Help | Secure Ledger Solutions",
      description:
        "Buying your first crypto or selling a large position? We help you pick a reputable platform, set up a secure wallet, avoid scams and cash out to your bank smoothly.",
    },
    hero: {
      eyebrow: "Crypto consulting · Buying and selling",
      title: "Buy and sell crypto with confidence",
      intro:
        "Most crypto losses happen at the edges: the wrong platform, a fake app, a rushed sale or a withdrawal that gets blocked. We guide you through buying, storing and cashing out, from your first purchase to a large OTC sale.",
    },
    symptoms: [
      "You want to buy crypto but do not know which platform to trust",
      "You want to cash out but worry about bank blocks or account holds",
      "You need to sell a large amount without moving the price",
      "You want to move crypto off an exchange into your own wallet",
    ],
    causesTitle: "What we help with",
    causes: [
      { title: "Platform selection", text: "Licensing, fees, withdrawal limits and track record compared for your country." },
      { title: "Secure setup", text: "Account security, 2FA, and a wallet you control with a properly stored backup." },
      { title: "Cashing out", text: "Getting money to your bank smoothly: limits, verification and the records banks ask for." },
      { title: "Large orders", text: "Over-the-counter (OTC) execution for big trades, so the market does not move against you." },
      { title: "Scam checks", text: "We check a platform, app or “broker” before you send any money." },
    ],
    helpTitle: "How it works",
    help: [
      { title: "Tell us your goal", text: "What you want to buy or sell, how much and how quickly." },
      { title: "Your step-by-step route", text: "Platform, wallet, transfer and cash-out steps in the right order." },
      { title: "Guided execution", text: "We stay on hand while you complete each step." },
      { title: "Records for tax", text: "Statements and transaction history kept in good order." },
    ],
    prepare: [
      "Your country of residence and bank",
      "Which coins and roughly how much you want to buy or sell",
      "Where your crypto is held today",
    ],
    honest:
      "Be wary of anyone who asks you to send them crypto “to trade on your behalf” or who promises fixed returns. Buying and selling through a licensed platform in your own name keeps you in control.",
    faqs: [
      {
        q: "What is the safest way to buy crypto?",
        a: "Use a well-established, licensed platform in your country, turn on strong 2FA, and move long-term holdings to a wallet you control. Avoid platforms you were introduced to by strangers online.",
      },
      {
        q: "How do I cash out a large amount of crypto?",
        a: "For large amounts, an OTC desk can agree one price for the whole order and settle to your bank account. Have your source-of-funds records ready to avoid delays. Our guide on selling large amounts of Bitcoin explains the steps.",
      },
      {
        q: "Why did my bank block a transfer from a crypto exchange?",
        a: "Some banks restrict crypto-related payments or flag large incoming transfers. Using a platform your bank accepts, and having statements ready, usually solves it.",
      },
    ],
    articles: [{ title: "How to sell a large amount of Bitcoin without moving the market", path: "/how-to-sell-large-amounts-of-bitcoin-otc" }],
    related: ["crypto-investment-consulting", "crypto-portfolio-review", "stuck-crypto-withdrawal"],
  },
  {
    slug: "crypto-portfolio-review",
    path: "/crypto-portfolio-review",
    group: "consulting",
    icon: ChartPie,
    navTitle: "Portfolio review",
    navDesc: "A second opinion on holdings, platform and security risk.",
    seo: {
      title: "Crypto Portfolio Review & Risk Check | Secure Ledger Solutions",
      description:
        "A second opinion on your crypto: concentration risk, platform and custody risk, security gaps, stablecoin exposure and a clear action list.",
    },
    hero: {
      eyebrow: "Crypto consulting · Portfolio review",
      title: "A second opinion on your crypto portfolio",
      intro:
        "In crypto, risk is not only price. It is also where your coins are held, who controls the keys and how exposed you are to one platform. Our review looks at all of it and gives you a short, clear action list.",
    },
    symptoms: [
      "Most of your holdings sit on one exchange",
      "You are not sure your seed phrase backup is safe",
      "You hold stablecoins and are unsure about their issuer or regulation",
      "Your portfolio grew without a plan",
    ],
    causesTitle: "What we check",
    causes: [
      { title: "Allocation and concentration", text: "How much rides on a single coin, sector or platform." },
      { title: "Platform and counterparty risk", text: "Where funds are held, and warning signs at those platforms." },
      { title: "Custody and security", text: "Seed phrase storage, 2FA, hardware wallets and inheritance access." },
      { title: "Stablecoin exposure", text: "Issuers, reserves and how new rules such as the GENIUS Act affect them." },
      { title: "Records and tax readiness", text: "Whether your records would stand up to a tax return or an audit." },
    ],
    helpTitle: "What you receive",
    help: [
      { title: "Review session", text: "We walk through your holdings and setup with you." },
      { title: "Risk summary", text: "The main risks, ranked from most to least urgent." },
      { title: "Action list", text: "Concrete steps to reduce risk, in order." },
    ],
    prepare: [
      "Screenshots or exports of your balances (no passwords or seed phrases)",
      "A list of the platforms and wallets you use",
      "Your goals and time horizon",
    ],
    honest:
      "A review reduces avoidable risks such as platform failure, lost keys and scams. It cannot remove market risk: prices can still fall.",
    faqs: [
      {
        q: "Do I need to give you access to my accounts?",
        a: "No. Screenshots or exported statements are enough. Never share passwords, 2FA codes or seed phrases.",
      },
      {
        q: "How often should I review my crypto portfolio?",
        a: "At least once a year, and after any big market move, life change or news about a platform you use.",
      },
    ],
    related: ["crypto-investment-consulting", "buy-and-sell-crypto-safely", "lost-crypto-wallet-access"],
  },
];

// Existing in-depth pages, shown as further services in menus and hubs.
export const SPECIALIST_SERVICES = [
  { title: "Wallet security & custody", path: "/custody-services", desc: "Multi-sig, cold storage and key safety.", icon: ShieldCheck },
  { title: "OTC & large trades", path: "/liquidity-management", desc: "Private execution for large orders.", icon: Building2 },
  { title: "Security risk review", path: "/security-risk", desc: "Find and fix security gaps.", icon: ShieldAlert },
];

export const ALL_SERVICES = [...RECOVERY_SERVICES, ...CONSULTING_SERVICES];

export function findService(slug) {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

// Steps shown on recovery pages.
export const RECOVERY_PROCESS = [
  { title: "Tell us what happened", text: "A short, confidential form. We never ask for passwords, seed phrases or private keys." },
  { title: "Specialist case review", text: "We look at your evidence, the platform involved and the on-chain trail." },
  { title: "Honest assessment and plan", text: "What is realistically possible, the steps and any costs, explained before paid work starts." },
  { title: "Action and follow-through", text: "Tracing, documents, escalation with platforms and reports for the authorities." },
  { title: "Secure and prevent", text: "We help you lock down what you have so it does not happen again." },
];

// Warning signs of recovery scams, based on FBI public service announcements.
export const RECOVERY_SCAM_RED_FLAGS = [
  "They guarantee they can get your money back",
  "They ask for an upfront fee in crypto or gift cards",
  "They claim to work with the FBI, police or a government agency",
  "They contacted you first, after you had been scammed",
  "They ask for your seed phrase, private keys or remote access to your device",
];
