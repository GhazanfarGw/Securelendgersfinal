import { Link } from "react-router-dom";
import ArticleLayout, { Section, Bullets } from "./ArticleLayout";

const toc = [
  { id: "why-market-orders-cost-more", label: "Why big market orders cost more" },
  { id: "your-options", label: "Your three execution options" },
  { id: "how-otc-works", label: "How an OTC trade works" },
  { id: "settlement", label: "Settlement: fiat or stablecoins" },
  { id: "compliance-tax", label: "KYC, AML and tax records" },
  { id: "red-flags", label: "Red flags and OTC scams" },
  { id: "checklist", label: "Pre-trade checklist" },
  { id: "faq", label: "FAQ" },
];

export default function Blog05() {
  return (
    <ArticleLayout
      title="How to Sell a Large Amount of Bitcoin Without Moving the Market (2026 Guide)"
      updated="December 7, 2026"
      toc={toc}
      intro={
        <>
          <p>
            Selling a large Bitcoin position is a different problem from selling a few coins. On a
            public exchange, a big market order eats through the order book, gets a worse average
            price, and tells every other trader that a large seller is active.
          </p>
          <p>
            That cost is higher in today's market. As of December 2026, Bitcoin is trading at less
            than half of its October 2025 peak, and sentiment gauges have been sitting in "extreme
            fear". When prices fall, order-book depth usually thins, so the same order moves the
            price further than it would in a calm market.
          </p>
          <p>
            This guide explains how institutions, funds, family offices and private holders sell
            size without paying for it in slippage: what over-the-counter (OTC) desks do, how
            settlement works, what paperwork to expect, and the red flags that should stop a trade.
          </p>
        </>
      }
    >
      <Section id="why-market-orders-cost-more" title="Why a big market order costs more than you think">
        <p>
          An exchange order book lists buy orders (bids) at different prices. A market sell order
          fills against the best bid first, then the next best, and so on until it is complete. The
          gap between the price you saw and the average price you got is <strong>slippage</strong>.
        </p>
        <p>Here is a simplified, hypothetical order book to show the effect on a 100 BTC sell:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg">
            <thead className="bg-[#EEF3FA] text-[#1A2B6B]">
              <tr>
                <th className="text-left p-3">Bid price (USD)</th>
                <th className="text-left p-3">BTC available</th>
                <th className="text-left p-3">BTC filled</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["47,000", "10", "10"],
                ["46,950", "15", "15"],
                ["46,880", "25", "25"],
                ["46,800", "30", "30"],
                ["46,700", "40", "20"],
              ].map((r) => (
                <tr key={r[0]} className="border-t border-gray-200">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3">{r[1]}</td>
                  <td className="p-3">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The order fills at an average of about <strong>$46,843</strong> instead of the $47,000 at
          the top of the book. That is roughly <strong>$15,750 (0.34%)</strong> lost to slippage on a
          trade of about $4.7 million, before fees. In a thin, falling market, real books are often
          shallower than this example, and the hidden cost of signalling a large seller can be larger
          than the slippage itself.
        </p>
      </Section>

      <Section id="your-options" title="Your three execution options">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg">
            <thead className="bg-[#EEF3FA] text-[#1A2B6B]">
              <tr>
                <th className="text-left p-3">Method</th>
                <th className="text-left p-3">Price certainty</th>
                <th className="text-left p-3">Market impact</th>
                <th className="text-left p-3">Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">Exchange market order</td>
                <td className="p-3">Low</td>
                <td className="p-3">High and visible</td>
                <td className="p-3">Small, urgent orders</td>
              </tr>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">OTC block trade (firm quote)</td>
                <td className="p-3">High: one agreed price</td>
                <td className="p-3">Minimal, off-book</td>
                <td className="p-3">Large orders that need a known price now</td>
              </tr>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">Staged execution (TWAP, VWAP, iceberg)</td>
                <td className="p-3">Medium: average over time</td>
                <td className="p-3">Low if well paced</td>
                <td className="p-3">Very large orders with flexible timing</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>OTC block trades</strong> suit most large sellers: you ask for a quote (a "request
          for quote" or RFQ), the desk prices the full size, and if you accept, the whole amount
          trades at that price in one step. <strong>Staged execution</strong> splits the order into
          small slices over minutes, hours or days, often across several venues, so no single slice
          moves the market. Many large sellers combine both, for example a block for part of the
          position and a paced program for the rest.
        </p>
        <p>
          Our{" "}
          <Link to="/liquidity-management" className="text-blue-600 underline">
            liquidity management and OTC execution
          </Link>{" "}
          service designs this mix around your size, asset and deadline.
        </p>
      </Section>

      <Section id="how-otc-works" title="How an OTC trade works, step by step">
        <ol className="list-decimal pl-5 space-y-3">
          <li>
            <strong>Onboarding.</strong> Identity checks (KYC for individuals, KYB for companies and
            funds), source-of-funds review and, where needed, wallet screening. Legitimate desks
            always do this before trading.
          </li>
          <li>
            <strong>Request for quote.</strong> You share the asset, size, direction and the currency
            you want to receive.
          </li>
          <li>
            <strong>Firm quote.</strong> The desk returns a price valid for a short window, usually
            seconds to minutes in volatile markets.
          </li>
          <li>
            <strong>Acceptance and confirmation.</strong> You accept and receive a written trade
            confirmation with price, size, fees and settlement instructions.
          </li>
          <li>
            <strong>Settlement.</strong> Crypto and fiat (or stablecoins) are exchanged according to
            the terms agreed before the trade, ideally in tranches or through a trusted third-party
            custodian so neither side carries the full risk at once.
          </li>
          <li>
            <strong>Records.</strong> You receive the trade and settlement records you need for
            accounting, audit and tax.
          </li>
        </ol>
      </Section>

      <Section id="settlement" title="Settlement: bank wire or stablecoins">
        <p>
          Most large sellers settle to a bank account in their own name by wire transfer in USD,
          EUR, GBP or CAD. Others take stablecoins first and move to fiat later, because stablecoin
          transfers settle around the clock.
        </p>
        <p>
          If you plan to settle in stablecoins, note that the US{" "}
          <Link to="/genius-act-stablecoin-law-explained" className="text-blue-600 underline">
            GENIUS Act takes effect on January 18, 2027
          </Link>
          . It sets reserve, redemption and disclosure rules for payment stablecoin issuers, so check
          which issuer stands behind the coin you receive and how you would redeem it.
        </p>
        <p>
          Whatever the currency, agree <strong>settlement sequencing</strong> in writing before you
          trade: who sends first, in what tranche sizes, and to which verified accounts and wallets.
        </p>
      </Section>

      <Section id="compliance-tax" title="KYC, AML and tax records">
        <Bullets
          items={[
            "Expect to document where the Bitcoin came from: purchase records, exchange statements or wallet history. Clean, well-documented funds settle faster.",
            "Transfers between regulated providers may carry sender and recipient information under the Travel Rule, so use wallets and accounts in your own or your entity's name.",
            "Selling Bitcoin for cash is generally a taxable disposal in the US, UK and Canada. In the US, custodial brokers began issuing Form 1099-DA for 2025 transactions. Keep your cost basis records and speak to a tax adviser before a large sale.",
          ]}
        />
      </Section>

      <Section id="red-flags" title="Red flags and OTC scams to avoid">
        <p>Fake OTC desks target large holders, especially in volatile markets. Walk away if you see:</p>
        <Bullets
          items={[
            "No KYC or KYB. Regulated, legitimate desks always verify who they trade with.",
            "Pressure to send your crypto first, in full, to a personal wallet.",
            "A quote well above the market price, offered with urgency.",
            "Contact only through unverified messaging accounts, with no company domain email or registered entity you can check.",
            "Settlement instructions that change after the trade is agreed.",
          ]}
        />
        <p>
          Before you move any size, our{" "}
          <Link to="/security-risk" className="text-blue-600 underline">
            security and risk team
          </Link>{" "}
          can review a counterparty, a wallet setup or a settlement plan.
        </p>
      </Section>

      <Section id="checklist" title="Pre-trade checklist">
        <Bullets
          items={[
            "Define size, deadline and the minimum acceptable average price.",
            "Choose execution: firm-quote block, staged program, or both.",
            "Complete onboarding and prepare source-of-funds records in advance.",
            "Agree settlement currency, sequencing, tranche sizes and verified destination accounts.",
            "Confirm custody: multi-signature control of the sending wallet and test transfers first.",
            "Get written trade confirmations and keep every record for tax and audit.",
          ]}
        />
      </Section>

      <Section id="faq" title="Frequently asked questions">
        <h3 className="font-semibold text-[#1A2B6B]">What counts as a "large" Bitcoin sale?</h3>
        <p>
          There is no fixed line. A good rule of thumb is any order big enough to move the visible
          order book on your usual exchange. For many holders that starts well below $1 million in
          thin markets.
        </p>
        <h3 className="font-semibold text-[#1A2B6B]">Is OTC trading only for institutions?</h3>
        <p>
          No. Family offices, funds, companies and high-net-worth individuals all use OTC execution
          for large orders, subject to onboarding and compliance checks.
        </p>
        <h3 className="font-semibold text-[#1A2B6B]">How fast is OTC settlement?</h3>
        <p>
          The trade itself can be agreed in minutes. Settlement time depends on the currency, banking
          hours, tranche structure and blockchain confirmations, so agree the timetable up front.
        </p>
      </Section>
    </ArticleLayout>
  );
}
