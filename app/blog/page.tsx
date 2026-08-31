import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { excerptFromMarkdown } from '@/lib/markdown';

export const dynamic = 'force-dynamic';

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const activeCategory = searchParams?.category;

  const [categories, posts] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
    prisma.post.findMany({
      where: {
        published: true,
        ...(activeCategory ? { category: { slug: activeCategory } } : {}),
      },
      orderBy: { publishedAt: 'desc' },
      include: { category: true },
    }),
  ]);

  return (
    <>
      <div className="blogHeader profileHeader">
        <img
          src="https://avatars.githubusercontent.com/u/200632102?v=4"
          alt="Dr. Jyotsna Priyam"
          className="profilePhoto"
        />
        <div>
          <h1>Dr. Jyotsna Priyam</h1>
          <p className="profileTitle">
            IIT Mandi · ICGEB · AI-Driven Digital Health · Founder, Biomedical AI Platforms
          </p>
        </div>
      </div>

      {categories.length > 0 && (
        <div className="categoryFilters">
          <Link href="/blog" className={!activeCategory ? 'active' : ''}>
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/blog?category=${c.slug}`}
              className={activeCategory === c.slug ? 'active' : ''}
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}

      {posts.length === 0 ? (
        <div className="emptyState">No posts here yet — check back soon.</div>
      ) : (
        <div className="postList">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="postCard">
              <div className="meta">
                {post.category && <span>{post.category.name}</span>}
                <span>{formatDate(post.publishedAt ?? post.createdAt)}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt || excerptFromMarkdown(post.content)}</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
