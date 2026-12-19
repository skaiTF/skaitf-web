import type { Metadata } from "next";
import Link from "next/link";
import Section from "../components/Section";
import { formatDate, getAllPosts } from "../lib/blog";

export const metadata: Metadata = {
  title: "Blog | skaiTF",
  description: "Posts by Miguel \"skai\" Silva",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="text-white">
      <Section id="blog" title="Blog">
        {posts.length === 0 ? (
          <div className="hud-panel p-12 text-center text-zinc-400">No posts yet.</div>
        ) : (
          <ul className="flex flex-col gap-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="hud-card group block p-6">
                  <time dateTime={post.date} className="text-xs text-zinc-400">
                    {formatDate(post.date)}
                  </time>
                  <h3 className="mt-1 text-lg font-bold transition-colors group-hover:text-accent">{post.title}</h3>
                  {post.description && (
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{post.description}</p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}
