import { slugify } from "../slugify";
import Blog01 from "./Blog1";
import Blog02 from "./Blog2";
import Blog03 from "./Blog3";
import Blog04 from "./Blog4";
import Blog05 from "./Blog5";
import Blog06 from "./Blog6";
import Blog07 from "./Blog7";


const rawBlogs = [
  {
    id: 7,
    url: "crypto-recovery-scams-warning-signs",
    ownH1: true,
    title: "How to Spot a Crypto Recovery Scam (and What Real Help Looks Like)",
    seoTitle: "Crypto Recovery Scams: Warning Signs & What Real Help Looks Like",
    category: "Scam Alert",
    description: "Scam victims are often targeted a second time by fake recovery firms and fake lawyers. The red flags in FBI and FTC warnings, questions to ask, and where to report.",
    metaDescription: "Lost crypto to a scam? Watch for fake recovery firms and fake lawyers. The red flags from FBI and FTC warnings, the questions to ask, and where to report.",
    image: "/blog/crypto-recovery-scams.jpg",
    imageAlt: "Warning signs of a fake crypto recovery service",
    date: "December 7, 2026",
    content: Blog07,
  },
  {
    id: 6,
    url: "genius-act-stablecoin-law-explained",
    ownH1: true,
    title: "The GENIUS Act Explained: What the US Stablecoin Law Means for Businesses in 2027",
    seoTitle: "GENIUS Act Explained (2027): US Stablecoin Law for Businesses",
    category: "Regulation",
    description: "The GENIUS Act takes effect on January 18, 2027. What it requires of stablecoin issuers, what changes for businesses that hold or settle in stablecoins, and a readiness checklist.",
    metaDescription: "The GENIUS Act takes effect January 18, 2027. What it requires of stablecoin issuers, what changes for businesses using USDC or USDT, plus a readiness checklist.",
    image: "/blog/genius-act-stablecoin-law.jpg",
    imageAlt: "US stablecoin law under the GENIUS Act",
    date: "December 7, 2026",
    content: Blog06,
  },
  {
    id: 5,
    url: "how-to-sell-large-amounts-of-bitcoin-otc",
    ownH1: true,
    title: "How to Sell a Large Amount of Bitcoin Without Moving the Market (2026 Guide)",
    seoTitle: "How to Sell a Large Amount of Bitcoin (OTC Guide 2026)",
    category: "OTC Trading",
    description: "How OTC block trades and staged execution cut slippage on large Bitcoin sales, how settlement and KYC work, and the red flags that should stop a trade.",
    metaDescription: "Selling a large BTC position? Learn how OTC block trades, RFQ quotes and staged execution cut slippage, how settlement and KYC work, and which red flags to avoid.",
    image: "/blog/sell-large-bitcoin-otc.jpg",
    imageAlt: "Selling a large amount of bitcoin through an OTC desk",
    date: "December 7, 2026",
    content: Blog05,
  },
  {
    id: 1,
    url: "Crypto Payment Integration Website Payment Gateway",
    title: "How Businesses Can Integrate Crypto Payments Into Their Website Payment Gateway",
    category: "Blockchain",
    description: "How crypto payment gateways work, the steps to add crypto payments to a business website, and the security and compliance points to check first.",
    image: "../Screenshot_3.png", // manually added
    date: "April 19, 2026",
    content: Blog01,

  },
{
  id: 2,
  url: "crypto-liquidity-explained",
  title: "Understanding Liquidity in Cryptocurrencies: Challenges and Modern Solutions",
  category: "Liquidity",
  description: "What liquidity means in crypto, the core challenges (volatility, regulation, security, legacy integration) and the DeFi and AMM solutions reshaping it.",
  image: "../liqucdity.jpg",
  date: "April 24, 2026",
  content: Blog02,
},

{
  id: 3,
  url: "liquidity-providers-custody-solutions",
  ownH1: true,
  title: "The Complete Guide to Cryptocurrency Asset Protection",
  category: "Protection",
  description: "How liquidity providers, market makers and investors protect digital assets with offshore trusts, institutional custody, cold storage, multi-sig and insurance.",
  image: "../asset protection.jpeg",
  date: "April 29, 2026",
  content: Blog03,
},

{
  id: 4,
  url: "crypto-market-makers-liquidity-providers-usa-canada-2026",
  ownH1: true,
  title: "Top Crypto Market Makers & Liquidity Providers: The Complete 2026 Guide",
  category: "Market Makers",
  description: "How crypto market makers and liquidity providers work, what they cost, how to choose one in the US and Canada, and the red flags to avoid in 2026.",
  image: "../marketmakers.jpeg",
  date: "April 30, 2026",
  content: Blog04,
}
]

export const blogs = rawBlogs.map((blog, index) => ({
  ...blog,
  id: index + 1,
  slug: slugify(blog.url)
}))