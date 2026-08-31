import { prisma } from '@/lib/prisma';
import PostForm from '@/components/PostForm';
import { createPostAction } from '../actions';

export const dynamic = 'force-dynamic';

export default async function NewPostPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });

  return (
    <>
      <div className="adminHeader">
        <h1>New post</h1>
      </div>
      <PostForm action={createPostAction} categories={categories} submitLabel="Create post" />
    </>
  );
}
