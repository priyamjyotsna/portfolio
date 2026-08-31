import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { deletePostAction } from './posts/actions';
import ConfirmButton from '@/components/ConfirmButton';

export const dynamic = 'force-dynamic';

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default async function AdminDashboard() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: { category: true },
  });

  return (
    <>
      <div className="adminHeader">
        <h1>Posts</h1>
        <Link href="/admin/posts/new" className="btn btnPrimary">
          + New post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p style={{ color: 'var(--ink-faint)' }}>No posts yet. Create your first one.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Updated</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{post.category?.name || '—'}</td>
                <td>
                  <span className={`badge ${post.published ? 'badgePublished' : 'badgeDraft'}`}>
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>{formatDate(post.updatedAt)}</td>
                <td className="rowActions">
                  <Link href={`/admin/posts/${post.id}/edit`}>Edit</Link>
                  {post.published && (
                    <Link href={`/blog/${post.slug}`} target="_blank">
                      View
                    </Link>
                  )}
                  <form action={deletePostAction} style={{ display: 'inline' }}>
                    <input type="hidden" name="id" value={post.id} />
                    <ConfirmButton message={`Delete "${post.title}"? This can't be undone.`} className="danger">
                      Delete
                    </ConfirmButton>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
