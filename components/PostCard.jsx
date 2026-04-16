import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="bg-white rounded-xl shadow hover:shadow-md transition-shadow p-6 border border-gray-100 hover:border-blue-200 cursor-pointer h-full">

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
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
        <h2 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">
          {post.excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-400 mt-auto">
          <span>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span>⏱ {post.readingTime}</span>
        </div>

      </article>
    </Link>
  );
}