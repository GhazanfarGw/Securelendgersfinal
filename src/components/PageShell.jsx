import Header from "../Home/header";
import Footer from "../Home/Footer";
import MobileCTA from "./MobileCTA";

// Layout for the redesigned pages: header, page content, footer and the
// sticky mobile call to action.
export default function PageShell({ children }) {
  return (
    <>
      <Header />
      <main className="bg-white text-ink-900">{children}</main>
      <Footer />
      <MobileCTA />
    </>
  );
}
