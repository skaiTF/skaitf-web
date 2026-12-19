import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getAllPosts, getPost } from "../../lib/blog";

// Every post is generated at build time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: `${post.title} | skaiTF`, description: post.description };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="px-6 text-white">
      <div className="mx-auto w-full max-w-3xl py-24">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-accent">
          <ArrowLeft size={16} />
          All posts
        </Link>

        <header className="mt-8 mb-10">
          <time dateTime={post.date} className="text-sm text-zinc-400">
            {formatDate(post.date)}
          </time>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">{post.title}</h1>
          <span className="section-underline mt-4" />
        </header>

        {/* HTML comes from our own Markdown files in content/blog, not from user input */}
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.html }} />
      </div>
    </article>
  );
}
