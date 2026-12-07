import { useMemo, useState } from "react";
import { blogs } from "../Blog/data/blogboxes";
import BlogGrid from "./BlogGrid";
import SearchBar from "./SearchBar";
import { Container, Eyebrow } from "../ui";

const Home = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(blogs.map((b) => b.category))], []);

  const q = search.trim().toLowerCase();
  const filteredBlogs = blogs.filter(
    (blog) =>
      (category === "All" || blog.category === category) &&
      (!q || blog.title.toLowerCase().includes(q) || blog.description.toLowerCase().includes(q))
  );

  return (
    <>
      <section className="relative overflow-hidden bg-ink-50 bg-grid-faint">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
        <Container className="relative py-14 md:py-20">
          <Eyebrow>Insights</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-4xl md:text-5xl font-extrabold leading-[1.08] tracking-tight text-ink-900">
            Crypto guides that help you stay safe and decide well
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">
            Scams to watch for, what to do when a platform will not release your funds, how to buy and sell safely,
            and what new rules mean for you.
          </p>
          <div className="mt-8 max-w-xl">
            <SearchBar setSearch={setSearch} />
          </div>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ring-1 transition ${
                  category === c
                    ? "bg-brand-600 text-white ring-brand-600"
                    : "bg-white text-ink-700 ring-ink-200 hover:ring-brand-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container>
          {filteredBlogs.length ? (
            <BlogGrid blogs={filteredBlogs} />
          ) : (
            <p className="text-center text-ink-600">No articles match your search.</p>
          )}
        </Container>
      </section>
    </>
  );
};

export default Home;
