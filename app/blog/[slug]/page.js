import Link from "next/link";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import MDXContent from "@/components/MDXContent";

// Pre-generate all blog post routes at build time
export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Dynamic SEO per post
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: `${post.title} | Dev Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">

      {/* Back Button */}
      <Link
        href="/"
        className="inline-block mb-8 text-blue-600 hover:underline text-sm"
      >
        ← Back to all posts
      </Link>

      {/* Post Header */}
      <header className="mb-10">

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          <span>✍️ {post.author}</span>
          <span>
            📅 {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span>⏱ {post.readingTime}</span>
        </div>

      </header>

      {/* MDX Content */}
      <MDXContent content={post.content} />

    </main>
  );
}