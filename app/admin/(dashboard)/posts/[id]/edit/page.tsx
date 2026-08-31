import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import PostForm from '@/components/PostForm';
import { updatePostAction } from '../../actions';

export const dynamic = 'force-dynamic';

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const [post, categories] = await Promise.all([
    prisma.post.findUnique({ where: { id: params.id } }),
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
  ]);

  if (!post) notFound();

  return (
    <>
      <div className="adminHeader">
        <h1>Edit post</h1>
      </div>
      <PostForm
        action={updatePostAction}
        categories={categories}
        submitLabel="Save changes"
        defaults={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt || '',
          content: post.content,
          categoryId: post.categoryId,
          published: post.published,
        }}
      />
    </>
  );
}
