import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// Posts are Markdown files in content/blog/. The file name (without .md) is the URL slug.
// Files starting with "_" (e.g. drafts) are ignored.
const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  /** ISO date string (YYYY-MM-DD) */
  date: string;
  description?: string;
}

export interface Post extends PostMeta {
  html: string;
}

function postFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith(".md") && !file.startsWith("_"));
}

function readPost(slug: string) {
  const file = path.join(POSTS_DIR, `${slug}.md`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  if (!data.title || !data.date) {
    throw new Error(`content/blog/${slug}.md needs "title" and "date" in its front matter`);
  }
  // YAML turns an unquoted date into a Date object; normalise both forms to YYYY-MM-DD.
  const date = new Date(data.date).toISOString().slice(0, 10);
  const meta: PostMeta = { slug, title: String(data.title), date, description: data.description };
  return { meta, content };
}

/** All posts, newest first. */
export function getAllPosts(): PostMeta[] {
  return postFiles()
    .map((file) => readPost(file.replace(/\.md$/, "")).meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | null {
  if (!postFiles().includes(`${slug}.md`)) return null;
  const { meta, content } = readPost(slug);
  return { ...meta, html: marked.parse(content, { async: false }) };
}

/** e.g. "19 December 2026". UTC so the server's time zone can't shift the day. */
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
