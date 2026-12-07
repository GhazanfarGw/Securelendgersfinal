import BlogCard from "./BlogCard";

const BlogGrid = ({ blogs }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {blogs.map((blog) => (
      <BlogCard key={blog.slug} blog={blog} />
    ))}
  </div>
);

export default BlogGrid;
