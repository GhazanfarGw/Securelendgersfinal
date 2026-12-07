import { useParams } from "react-router-dom"
import { blogs } from "../Blog/data/blogboxes"
import SEO from "../components/SEO"
import { SITE_URL, absoluteUrl, breadcrumbSchema, providerRef, LOGO_URL } from "../seo/site"

const toIso = (dateText) => {
  const d = new Date(dateText)
  return isNaN(d) ? undefined : d.toISOString().slice(0, 10)
}

const BlogPage = () => {

  const { slug } = useParams()

  const blog = blogs.find((b) => b.slug === slug)

  if (!blog) return null

  const Content = blog.content
  const HeroTitle = blog.ownH1 ? "p" : "h1"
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
      { name: "Blog", url: `${SITE_URL}/blog` },
      { name: blog.title, url },
    ]),
  ]

  return (
    <>
      <div className="lg:max-w-6xl xl:max-w-7xl mx-auto justify-center w-full md:px-10 px-5 pt-5 md:pt-8">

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

        {/* Hero. Posts that render their own <h1> get a plain title here, so
            every article has exactly one <h1>. */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">

          <div className="md:top-1/4 md:px-10 px-5 pt-5 md:pt-16 max-w-6xl mx-auto">
            <HeroTitle className="text-xl max-w-3xl md:text-4xl text-[#fff] font-medium">
              {blog.title}
            </HeroTitle>

            <p className="text-sm mt-8 opacity-80">
              Published: {blog.date}
              {blog.updated && blog.updated !== blog.date ? ` · Updated: ${blog.updated}` : ""}
            </p>
          </div>

        </section>

        {/* Blog Content */}
          <Content />
      </div>
    </>
  )
}

export default BlogPage
