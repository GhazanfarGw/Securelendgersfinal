import React from "react";
import { useParams } from "react-router-dom";

import Dashboard from "./Blogsdisplay";
import PageShell from "../components/PageShell";
import NotFound from "../components/NotFound";
import { blogs } from "../Blog/data/blogboxes";

function Index() {
  const { slug } = useParams();

  // Unknown root-level URLs get a real 404 page (noindex) instead of a thin
  // "Blog Not Found" page that Google would report as a soft 404.
  if (!blogs.some((b) => b.slug === slug)) return <NotFound />;

  return (
    <PageShell>
      <Dashboard />
    </PageShell>
  )
}

export default Index
