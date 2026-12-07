import { useParams } from "react-router-dom"
import { blogs } from "../Blog/data/blogboxes"
import SEO from "../components/SEO"
import { SITE_URL, absoluteUrl, breadcrumbSchema, providerRef, LOGO_URL } from "../seo/site"
import { Container, Eyebrow, Breadcrumbs } from "../ui"

const toIso = (dateText) => {
  const d = new Date(dateText)
  return isNaN(d) ? undefined : d.toISOString().slice(0, 10)
}

const BlogPage = () => {

  const { slug } = useParams()

  const blog = blogs.find((b) => b.slug === slug)

  if (!blog) return null

  const Content = blog.content
  const url = `${SITE_URL}/${blog.slug}`
  const image = absoluteUrl(blog.image)
  const published = toIso(blog.date)
  const modified = toIso(blog.updated || blog.date)

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: blog.title,
      description: blog.description,
      image: [image],
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      datePublished: published,
      dateModified: modified,
      articleSection: blog.category,
      author: { "@type": "Organization", name: "Secure Ledger Solutions Research Desk", url: `${SITE_URL}/` },
      publisher: { ...providerRef, logo: { "@type": "ImageObject", url: LOGO_URL } },
      inLanguage: "en",
    },
    breadcrumbSchema([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Insights", url: `${SITE_URL}/blog` },
      { name: blog.title, url },
    ]),
  ]

  return (
    <>
      <SEO
        title={blog.seoTitle || `${blog.title} | Secure Ledger Solutions`}
        description={blog.metaDescription || blog.description}
        url={url}
        image={image}
        type="article"
        publishedTime={published}
        modifiedTime={modified}
        schema={schema}
      />

      {/* Hero. Posts that render their own <h1> (ownH1) show it in the article
          header right below, so every article has exactly one <h1>. */}
      <section className="relative overflow-hidden bg-ink-950 bg-grid-dark text-white">
        <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-600/40 blur-3xl" />
        <Container className={`relative ${blog.ownH1 ? "py-8 md:py-10" : "py-12 md:py-16"}`}>
          <div className="[&_a]:text-ink-300 [&_span]:text-ink-300">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Insights", path: "/blog" },
                { name: blog.title },
              ]}
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <Eyebrow tone="dark">{blog.category}</Eyebrow>
            <span className="text-ink-300">
              Published {blog.date}
              {blog.updated && blog.updated !== blog.date ? ` · Updated ${blog.updated}` : ""}
            </span>
          </div>
          {!blog.ownH1 && (
            <h1 className="mt-5 max-w-4xl text-3xl md:text-5xl font-extrabold leading-[1.1] tracking-tight">
              {blog.title}
            </h1>
          )}
        </Container>
      </section>

      <Content />
    </>
  )
}

export default BlogPage
