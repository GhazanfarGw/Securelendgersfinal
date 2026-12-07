import { Link } from "react-router-dom";
import ArticleLayout, { Section, Bullets } from "./ArticleLayout";

const toc = [
  { id: "key-dates", label: "Key dates" },
  { id: "what-is-a-payment-stablecoin", label: "What counts as a payment stablecoin" },
  { id: "who-can-issue", label: "Who can issue" },
  { id: "reserves", label: "Reserves, reporting and redemption" },
  { id: "yield-aml", label: "Yield ban, AML and freezing" },
  { id: "what-changes-for-businesses", label: "What changes for businesses" },
  { id: "what-it-does-not-do", label: "What the Act does not do" },
  { id: "readiness-checklist", label: "Readiness checklist" },
];

export default function Blog06() {
  return (
    <ArticleLayout
      title="The GENIUS Act Explained: What the US Stablecoin Law Means for Businesses in 2027"
      updated="December 7, 2026"
      toc={toc}
      intro={
        <>
          <p>
            The GENIUS Act (the Guiding and Establishing National Innovation for U.S. Stablecoins
            Act) is the first US federal law written specifically for payment stablecoins. It was
            signed on July 18, 2025 and takes effect on <strong>January 18, 2027</strong>.
          </p>
          <p>
            If your business holds stablecoins in treasury, accepts them as payment, or settles
            crypto trades in USDC, USDT or similar coins, the rules change what you should check
            about the coins you use and the firms that issue them. This guide covers what the law
            requires, what it means in practice, and a short readiness checklist.
          </p>
        </>
      }
    >
      <Section id="key-dates" title="Key dates">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg">
            <thead className="bg-[#EEF3FA] text-[#1A2B6B]">
              <tr>
                <th className="text-left p-3">Date</th>
                <th className="text-left p-3">What happens</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">July 18, 2025</td>
                <td className="p-3">GENIUS Act signed into law.</td>
              </tr>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">October 2026</td>
                <td className="p-3">
                  The OCC issues its final rule for payment stablecoin issuers under its supervision
                  (published in the Federal Register on October 23, 2026). Bank Secrecy Act, AML and
                  sanctions rules are handled in a separate rulemaking coordinated with the Treasury.
                </td>
              </tr>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">January 18, 2027</td>
                <td className="p-3">The Act and the OCC final rule take effect.</td>
              </tr>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">July 18, 2028</td>
                <td className="p-3">
                  Three years after enactment, digital asset service providers may no longer offer
                  payment stablecoins to people in the US unless they come from a permitted issuer
                  (with limited routes for foreign issuers from comparable regimes).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="what-is-a-payment-stablecoin" title="What counts as a payment stablecoin">
        <p>
          A payment stablecoin is a digital asset designed to be used for payment or settlement,
          whose issuer must redeem it for a fixed amount of money (for example, one US dollar) and
          which aims to keep a stable value. Payment stablecoins issued by permitted issuers are
          excluded from the definitions of securities and commodities under federal law.
        </p>
        <p>
          Tokens that pay yield, are backed by volatile assets, or keep their peg only through an
          algorithm do not fit this definition and are not covered by the GENIUS regime.
        </p>
      </Section>

      <Section id="who-can-issue" title="Who can issue a payment stablecoin">
        <Bullets
          items={[
            "Subsidiaries of insured banks and credit unions, approved by their federal regulator.",
            "Federal qualified issuers: non-bank firms approved and supervised by the OCC.",
            "State qualified issuers: smaller issuers (up to $10 billion in outstanding stablecoins) supervised under a state regime that is substantially similar to the federal one.",
            "Foreign issuers, where the Treasury finds the home-country regime comparable and other conditions are met.",
          ]}
        />
      </Section>

      <Section id="reserves" title="Reserves, reporting and redemption">
        <Bullets
          items={[
            "Reserves of at least 1:1, held in cash, insured bank deposits, short-dated US Treasury bills (93 days or less), qualifying repos and government money market funds, among other high-quality liquid assets.",
            "Monthly public reports on the size and make-up of reserves, examined by a registered public accounting firm, with certification by the CEO and CFO.",
            "A published redemption policy, with timely redemption at par.",
            "Priority for stablecoin holders' claims on the reserves if the issuer becomes insolvent.",
          ]}
        />
      </Section>

      <Section id="yield-aml" title="The yield ban, AML duties and the power to freeze">
        <p>
          Permitted issuers may not pay interest or yield to holders simply for holding the coin.
          In its final rule, the OCC dropped a proposed presumption that certain affiliate and
          third-party reward arrangements break this ban, so watch how exchange and wallet "rewards"
          programmes are structured from 2027.
        </p>
        <p>
          Issuers are treated as financial institutions for anti-money-laundering purposes. They must
          run AML and sanctions programmes and be technically able to freeze, seize or block coins
          when lawfully ordered. For businesses, this means a stablecoin balance can be frozen if it
          is linked to sanctioned or illicit activity, which makes counterparty screening more
          important, not less.
        </p>
      </Section>

      <Section id="what-changes-for-businesses" title="What changes for businesses that use stablecoins">
        <Bullets
          items={[
            "Treasury: map every stablecoin you hold to its issuer and check whether that issuer is, or plans to become, a permitted issuer.",
            "Payments and settlement: confirm redemption routes and timelines for each coin, and keep more than one settlement rail available.",
            "Counterparty due diligence: screen incoming funds and wallets so you do not receive coins that could later be frozen.",
            "Contracts: name the specific stablecoin and issuer in settlement terms instead of writing \"USD stablecoin\".",
            "OTC trades: agree in advance whether proceeds settle in fiat or in a named stablecoin, and who bears redemption risk.",
          ]}
        />
        <p>
          Our{" "}
          <Link to="/transaction-systems" className="text-blue-600 underline">
            transaction and settlement systems
          </Link>{" "}
          work and{" "}
          <Link to="/liquidity-management" className="text-blue-600 underline">
            OTC execution
          </Link>{" "}
          services help businesses structure settlement around these rules.
        </p>
      </Section>

      <Section id="what-it-does-not-do" title="What the GENIUS Act does not do">
        <Bullets
          items={[
            "It does not settle the wider US market-structure question. The CLARITY Act passed the House in July 2025 but failed a Senate procedural vote in September 2026.",
            "It does not regulate yield-bearing or algorithmic tokens as payment stablecoins.",
            "It does not replace rules elsewhere. In the EU, MiCA governs stablecoins and crypto service providers, and its transition period ended on July 1, 2026.",
          ]}
        />
      </Section>

      <Section id="readiness-checklist" title="2027 readiness checklist">
        <Bullets
          items={[
            "List every stablecoin you hold, accept or settle in, with its issuer.",
            "Check each issuer's regulatory status and published reserve reports.",
            "Document redemption steps and test a small redemption.",
            "Add wallet and counterparty screening to incoming stablecoin flows.",
            "Update settlement terms and treasury policy to name approved coins.",
            "Review custody: who controls the keys to stablecoin balances, and with what approvals.",
          ]}
        />
        <p>
          Want a second opinion on your setup? Our{" "}
          <Link to="/custody-services" className="text-blue-600 underline">
            custody
          </Link>{" "}
          and{" "}
          <Link to="/security-governance" className="text-blue-600 underline">
            security governance
          </Link>{" "}
          specialists can review it before the rules take effect.
        </p>
      </Section>
    </ArticleLayout>
  );
}
