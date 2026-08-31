import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { renderMarkdown, excerptFromMarkdown } from '@/lib/markdown';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

async function getPost(slug: string) {
  return prisma.post.findFirst({
    where: { slug, published: true },
    include: { category: true },
  });
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — Dr. Jyotsna Priyam`,
    description: post.excerpt || excerptFromMarkdown(post.content),
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const html = renderMarkdown(post.content);

  return (
    <article className="postDetail">
      <div className="meta">
        {post.category && <span>{post.category.name}</span>}
        <span>{formatDate(post.publishedAt ?? post.createdAt)}</span>
      </div>
      <h1>{post.title}</h1>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      <Link href="/blog" className="backLink">
        ← Back to all posts
      </Link>
    </article>
  );
}
