import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Small shared building blocks for the redesigned pages, so spacing, type
// and buttons stay consistent everywhere.

export function Container({ className = "", children }) {
  return <div className={`max-w-7xl mx-auto px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = "light" }) {
  const styles =
    tone === "dark"
      ? "bg-white/10 text-brand-200 ring-1 ring-white/15"
      : "bg-brand-50 text-brand-700 ring-1 ring-brand-100";
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${styles}`}>
      {children}
    </span>
  );
}

export function SectionHeader({ eyebrow, title, intro, align = "center", tone = "light", as: H = "h2" }) {
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  const titleCls = tone === "dark" ? "text-white" : "text-ink-900";
  const introCls = tone === "dark" ? "text-ink-300" : "text-ink-600";
  return (
    <div className={`max-w-3xl ${alignCls}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <H className={`mt-4 text-3xl md:text-[2.6rem] md:leading-[1.15] font-bold tracking-tight ${titleCls}`}>{title}</H>
      {intro && <p className={`mt-4 text-base md:text-lg leading-relaxed ${introCls}`}>{intro}</p>}
    </div>
  );
}

const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 shadow-[0_8px_24px_-8px_rgba(11,75,240,0.6)] hover:shadow-[0_12px_28px_-8px_rgba(11,75,240,0.7)]",
  secondary: "bg-white text-ink-900 ring-1 ring-ink-200 hover:ring-brand-300 hover:text-brand-700",
  light: "bg-white text-brand-700 hover:bg-brand-50",
  ghostDark: "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15",
};

export function ButtonLink({ to, href, variant = "primary", size = "md", arrow = false, className = "", children, ...rest }) {
  const sizeCls = size === "lg" ? "px-6 py-3.5 text-base" : size === "sm" ? "px-4 py-2 text-sm" : "px-5 py-3 text-[15px]";
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 ${sizeCls} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight size={18} aria-hidden="true" />}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={to} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

export function IconBadge({ icon: Icon, tone = "brand", size = "md" }) {
  const tones = {
    brand: "bg-brand-50 text-brand-600 ring-brand-100",
    amber: "bg-amber-50 text-amber-600 ring-amber-100",
    emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    rose: "bg-rose-50 text-rose-600 ring-rose-100",
    dark: "bg-white/10 text-brand-200 ring-white/15",
  };
  const dim = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-11 w-11 rounded-xl";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ring-1 ${dim} ${tones[tone]}`}>
      <Icon size={size === "lg" ? 26 : 22} strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
}

// Breadcrumb trail shown under the header on inner pages.
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.path && i < items.length - 1 ? (
              <Link to={item.path} className="hover:text-brand-700">
                {item.name}
              </Link>
            ) : (
              <span className="text-ink-700" aria-current={i === items.length - 1 ? "page" : undefined}>
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
