import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

export default function MDXContent({ content }) {
  return (
    <article className="blog-content max-w-none text-base">
      <MDXRemote
        source={content}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm], // ← enables tables ✅
          },
        }}
      />
    </article>
  );
}