import { Link } from "react-router-dom";
import ArticleLayout, { Section, Bullets } from "./ArticleLayout";

const toc = [
  { id: "targeted-twice", label: "Why scam victims get targeted twice" },
  { id: "red-flags", label: "Red flags of a recovery scam" },
  { id: "fake-law-firms", label: "Fake law firms and fake officials" },
  { id: "scam-vs-real-help", label: "Scam vs real help, side by side" },
  { id: "questions-to-ask", label: "Questions to ask any recovery service" },
  { id: "if-you-paid", label: "If you already paid a recovery scammer" },
  { id: "where-to-report", label: "Where to report" },
  { id: "sources", label: "Sources" },
];

const ROWS = [
  ["Who made contact", "They found you, by DM, text, call or a comment under your post.", "You found them and reached out first."],
  ["Promises", "Guaranteed recovery, often of the full amount, sometimes within days.", "An honest assessment, including when recovery is unlikely."],
  ["Authority", "Claims to work with the FBI, IC3, a court or a government agency, or to be able to seize funds.", "Clear about what it is and is not. A private firm cannot issue seizure orders."],
  ["Money", "Asks for a fee in crypto or gift cards, then a second fee, a tax or a release fee.", "Explains any costs in writing before paid work starts, and does not invent new fees to release funds."],
  ["Your wallet", "Asks for your seed phrase, private keys, passwords or remote access to your device.", "Never needs your seed phrase, keys or passwords."],
  ["Pressure", "Urgency: act today or the funds are lost for good.", "Time to read, ask questions and decide."],
];

export default function Blog07() {
  return (
    <ArticleLayout
      title="How to Spot a Crypto Recovery Scam (and What Real Help Looks Like)"
      updated="December 7, 2026"
      toc={toc}
      intro={
        <>
          <p>
            If you have lost crypto to a scam, you are likely to be contacted by someone offering to get it back.
            Many of these offers are a second scam. They target people who have already lost money, and they
            take more.
          </p>
          <p>
            The FBI has warned about this pattern several times since 2023. This guide sets out the warning signs
            in those alerts and in FTC guidance, explains how fake law firms and fake officials work, and lists the
            questions to ask any recovery service, including us.
          </p>
        </>
      }
    >
      <Section id="targeted-twice" title="Why scam victims get targeted twice">
        <p>
          Recovery scammers look for people who have just lost money. Victims are easy to find: they post about
          their losses on social media, comment in crypto forums, leave reviews of the platform that cheated them,
          or end up on lists that scammers share and sell.
        </p>
        <p>
          A victim is also more likely to say yes. They are stressed, want their money back, and may feel
          embarrassed to tell family or the police. A confident stranger who says they can fix it is very
          persuasive in that moment.
        </p>
        <p>
          The FBI describes the result. A fake recovery firm charges an upfront fee, then either stops responding
          after the first deposit or delivers an incomplete or inaccurate tracing report and asks for more money.
        </p>
      </Section>

      <Section id="red-flags" title="Red flags of a recovery scam">
        <p>Any one of these is a reason to stop and check. Several together almost always means a scam.</p>
        <Bullets
          items={[
            <><strong>They contacted you first.</strong> The FTC's advice is simple: anyone who unexpectedly offers to recover your money for an upfront fee is a scammer.</>,
            <><strong>They guarantee recovery.</strong> No one can promise to get crypto back. Blockchain transactions cannot be reversed, and recovery depends on where the funds went and who controls them.</>,
            <><strong>They claim government powers or partnerships.</strong> The FBI notes that private recovery companies cannot issue seizure orders. Law firms are not "official authorized partners" of government agencies.</>,
            <><strong>They want payment in crypto or gift cards.</strong> The FBI lists both as warning signs.</>,
            <><strong>The fees keep coming.</strong> A "retainer", then a "processing fee", then a "tax", "withdrawal fee" or "release fee" before you can get your money.</>,
            <><strong>They ask for your seed phrase, private keys or passwords,</strong> or want you to install remote-access software. Anyone with your seed phrase controls your wallet.</>,
            <><strong>They know about your case but you never told them.</strong> Unexpected contact that mentions your loss, especially if you have not reported it to any agency, is a red flag.</>,
            <><strong>They push you to act now</strong> and to keep it secret from your bank, family or the police.</>,
          ]}
        />
      </Section>

      <Section id="fake-law-firms" title="Fake law firms and fake officials">
        <p>
          In June 2024 the FBI warned that criminals were posing as lawyers from fictitious law firms to target
          crypto scam victims, reaching them on social media and messaging apps, and through websites that look
          legitimate. It reported nearly $10 million in losses to these schemes between February 2023 and February
          2024.
        </p>
        <p>
          An August 2025 update added more detail. Scammers impersonate real lawyers and real firms, and send
          documents with a genuine firm's name, logo or letterhead. Some claim to work with the FBI, the IC3 or
          foreign governments.
        </p>
        <Bullets
          items={[
            <>The FBI and other law enforcement agencies do not charge victims a fee to investigate a crime.</>,
            <>If someone says they are from the FBI or work with it, contact your local FBI field office yourself to check. Use the details on fbi.gov, not the ones they give you.</>,
            <>If a law firm contacts you, look the firm and the lawyer up independently, with the bar association in their jurisdiction, and call the firm on a number you found yourself.</>,
          ]}
        />
      </Section>

      <Section id="scam-vs-real-help" title="Scam vs real help, side by side">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-ink-200 rounded-lg">
            <thead className="bg-ink-50 text-ink-900">
              <tr>
                <th className="text-left p-3 w-1/5"> </th>
                <th className="text-left p-3">Recovery scam</th>
                <th className="text-left p-3">Real help</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([k, bad, good]) => (
                <tr key={k} className="border-t border-ink-200 align-top">
                  <td className="p-3 font-semibold text-ink-900">{k}</td>
                  <td className="p-3 text-red-700">{bad}</td>
                  <td className="p-3 text-emerald-700">{good}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Real help is often less exciting than a scammer's pitch. It usually means organising your evidence,
          tracing where the funds went, reporting to the right agencies, and pressing the platform or exchange that
          received the funds through the proper channels. Sometimes the honest answer is that recovery is unlikely.
        </p>
      </Section>

      <Section id="questions-to-ask" title="Questions to ask any recovery service">
        <p>Ask these before you share details or pay anything. A genuine service will answer them plainly.</p>
        <Bullets
          items={[
            "What exactly will you do, and what can you not do?",
            "What is realistic in a case like mine, and when would you tell me it is not worth pursuing?",
            "What will it cost, when, and what do I get for it? Can I have that in writing?",
            "Will you ever need my seed phrase, private keys, passwords or remote access? (The only right answer is no.)",
            "Who are you? Where are you based, and how can I verify that independently?",
            "Have I reported this to the police and the IC3 or my national fraud agency? If not, will you help me do it?",
          ]}
        />
        <p>
          We hold ourselves to the same test. We will never ask for your seed phrase, private keys or passwords,
          we do not guarantee recovery, and we explain any costs before paid work starts.{" "}
          <Link to="/crypto-scam-recovery" className="font-semibold text-brand-700 underline">
            See how our scam recovery assistance works
          </Link>
          .
        </p>
      </Section>

      <Section id="if-you-paid" title="If you already paid a recovery scammer">
        <Bullets
          items={[
            "Stop all payments and contact. Do not pay a new fee to unlock a refund.",
            "Save everything: messages, emails, websites, wallet addresses, transaction hashes and payment receipts.",
            "If you paid by card or bank transfer, call your bank or card provider straight away and ask about a chargeback or recall.",
            "If you shared a seed phrase or private key, move any remaining funds to a new wallet with a new seed phrase, from a clean device. Change passwords and turn on app-based two-factor authentication.",
            "If you installed remote-access software, remove it and have the device checked.",
            "Report the recovery scam as well as the original scam (see below).",
          ]}
        />
      </Section>

      <Section id="where-to-report" title="Where to report">
        <Bullets
          items={[
            <><strong>United States:</strong> the FBI's Internet Crime Complaint Center at ic3.gov, and the FTC at ReportFraud.ftc.gov. You can also contact your local FBI field office.</>,
            <><strong>United Kingdom:</strong> Report Fraud at reportfraud.police.uk (it replaced Action Fraud) for England, Wales and Northern Ireland. In Scotland, call Police Scotland on 101.</>,
            <><strong>Elsewhere:</strong> your local police and your national fraud or consumer protection agency.</>,
            <><strong>The platforms involved:</strong> the exchange or wallet provider that received your funds, and the social media or messaging platform the scammer used.</>,
          ]}
        />
        <p>
          A crime reference number helps with banks, exchanges and any later legal action. If you need help putting
          the evidence together,{" "}
          <Link to="/case-review" className="font-semibold text-brand-700 underline">
            start a confidential case review
          </Link>
          .
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <Bullets
          items={[
            <>FBI IC3, "Increase in Companies Falsely Claiming an Ability to Recover Funds Lost in Cryptocurrency Investment Scams", PSA230811, August 11, 2023.</>,
            <>FBI IC3, warning on fictitious law firms targeting cryptocurrency scam victims, PSA240624, June 24, 2024.</>,
            <>FBI IC3, update on fictitious law firms and cryptocurrency recovery scams, PSA250813, August 13, 2025.</>,
            <>US Federal Trade Commission, "Refund and Recovery Scams", consumer advice.</>,
          ]}
        />
      </Section>
    </ArticleLayout>
  );
}
