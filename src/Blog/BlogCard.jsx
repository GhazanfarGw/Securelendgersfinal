import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const BlogCard = ({ blog }) => (
  <Link
    to={`/${blog.slug}`}
    className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink-200 transition hover:-translate-y-1 hover:ring-brand-300 hover:shadow-[0_30px_50px_-30px_rgba(6,13,34,0.4)]"
  >
    <div className="aspect-[1200/630] overflow-hidden bg-ink-100">
      <img
        src={blog.image}
        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        alt={blog.imageAlt || ""}
        loading="lazy"
        width="1200"
        height="630"
      />
    </div>
    <div className="flex flex-1 flex-col p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{blog.category}</p>
      <h2 className="mt-3 text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{blog.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-600">{blog.description}</p>
      <span className="mt-auto pt-5 flex items-center justify-between text-sm">
        <span className="text-ink-500">{blog.date}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-brand-700">
          Read <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </span>
    </div>
  </Link>
);

export default BlogCard;
