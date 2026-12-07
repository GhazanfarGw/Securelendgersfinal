import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";

// Sticky call-to-action bar for phones and tablets. It appears after the
// visitor scrolls past the hero, so the main lead action is always one tap away.
export default function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-ink-200 bg-white/95 backdrop-blur-xl px-4 py-3 transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2">
        <Link
          to="/case-review"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 font-semibold text-white"
        >
          Start case review <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link
          to="/contact-us"
          aria-label="Ask a question"
          className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-ink-900 ring-1 ring-ink-200"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Ask
        </Link>
      </div>
    </div>
  );
}
