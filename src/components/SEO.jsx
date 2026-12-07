import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { trackPageView } from "../lib/analytics";
import { SITE_NAME, DEFAULT_OG_IMAGE } from "../seo/site";

const SEO = ({
  title,
  description,
  url,
  image = DEFAULT_OG_IMAGE,
  schema,
  type = "website",
  noindex = false,
  publishedTime,
  modifiedTime,
}) => {
  const schemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
  const location = useLocation();

  // Every route renders exactly one <SEO>, so the page view is sent from here,
  // after the page's own <title> is in place (lazy-loaded pages included).
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search, title]);

  return (
    <Helmet prioritizeSeoTags>
      {/* Basic SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {url && <link rel="canonical" href={url} />}
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}
      />

      {/* Open Graph (Facebook + LinkedIn) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={title} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

      {/* X / Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured data: one script per schema object */}
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
