// Helper functions to read and parse MDX files
// Runs on SERVER only — reads from filesystem

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

// Path to your posts folder
const POSTS_DIR = path.join(process.cwd(), "content/posts");

// Get ALL posts — used on homepage
export function getAllPosts() {
  const files = fs.readdirSync(POSTS_DIR);

  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((filename) => {
      const slug = filename.replace(".mdx", "");
      const filePath = path.join(POSTS_DIR, filename);
      const fileContent = fs.readFileSync(filePath, "utf-8");

      // gray-matter splits frontmatter and content
      const { data, content } = matter(fileContent);

      return {
        slug,
        title: data.title,
        date: data.date,
        tags: data.tags || [],
        excerpt: data.excerpt,
        author: data.author,
        readingTime: readingTime(content).text, // "5 min read"
      };
    });

  // Sort by date — newest first
  return posts.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}

// Get ONE post by slug — used on blog post page
export function getPostBySlug(slug) {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const fileContent = fs.readFileSync(filePath, "utf-8");

  const { data, content } = matter(fileContent);

  return {
    slug,
    title: data.title,
    date: data.date,
    tags: data.tags || [],
    excerpt: data.excerpt,
    author: data.author,
    readingTime: readingTime(content).text,
    content, // raw MDX content
  };
}

// Get all slugs — used for generateStaticParams
export function getAllSlugs() {
  const files = fs.readdirSync(POSTS_DIR);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(".mdx", ""));
}