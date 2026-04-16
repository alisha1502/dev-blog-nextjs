// Server Component — reads MDX files on server

import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Dev Blog — Web Development Articles",
  description: "Articles about Next.js, React, Tailwind CSS and more",
};

export default function Home() {
  const posts = getAllPosts(); // reads .mdx files on server

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">

      {/* Hero */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          ✍️ Dev Blog
        </h1>
        <p className="text-gray-500 text-lg">
          Articles about Next.js, React, Tailwind CSS and modern web development.
        </p>
      </div>

      {/* Posts Count */}
      <p className="text-sm text-gray-400 mb-6">
        {posts.length} articles published
      </p>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

    </main>
  );
}