'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/slug';
import { excerptFromMarkdown } from '@/lib/markdown';
import { isAuthed } from '@/lib/auth';

async function requireAuth() {
  if (!(await isAuthed())) {
    throw new Error('Not authorized');
  }
}

async function uniqueSlug(base: string, ignoreId?: string): Promise<string> {
  let slug = slugify(base) || 'post';
  let i = 1;
  while (
    await prisma.post.findFirst({
      where: { slug, ...(ignoreId ? { NOT: { id: ignoreId } } : {}) },
    })
  ) {
    i += 1;
    slug = `${slugify(base)}-${i}`;
  }
  return slug;
}

export async function createPostAction(formData: FormData) {
  await requireAuth();

  const title = String(formData.get('title') || '').trim();
  const content = String(formData.get('content') || '');
  const categoryId = String(formData.get('categoryId') || '') || null;
  const published = formData.get('published') === 'on';
  const customSlug = String(formData.get('slug') || '').trim();
  const excerptInput = String(formData.get('excerpt') || '').trim();

  if (!title) throw new Error('Title is required');

  const slug = await uniqueSlug(customSlug || title);

  const post = await prisma.post.create({
    data: {
      title,
      slug,
      content,
      categoryId,
      published,
      excerpt: excerptInput || excerptFromMarkdown(content),
      publishedAt: published ? new Date() : null,
    },
  });

  revalidatePath('/blog');
  revalidatePath('/admin');
  redirect(`/admin/posts/${post.id}/edit`);
}

export async function updatePostAction(formData: FormData) {
  await requireAuth();

  const id = String(formData.get('id') || '');
  const title = String(formData.get('title') || '').trim();
  const content = String(formData.get('content') || '');
  const categoryId = String(formData.get('categoryId') || '') || null;
  const published = formData.get('published') === 'on';
  const customSlug = String(formData.get('slug') || '').trim();
  const excerptInput = String(formData.get('excerpt') || '').trim();

  if (!id || !title) throw new Error('Missing required fields');

  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) throw new Error('Post not found');

  const slug =
    customSlug && customSlug !== existing.slug
      ? await uniqueSlug(customSlug, id)
      : existing.slug;

  await prisma.post.update({
    where: { id },
    data: {
      title,
      slug,
      content,
      categoryId,
      published,
      excerpt: excerptInput || excerptFromMarkdown(content),
      publishedAt: published ? existing.publishedAt ?? new Date() : null,
    },
  });

  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  revalidatePath('/admin');
  redirect('/admin');
}

export async function deletePostAction(formData: FormData) {
  await requireAuth();
  const id = String(formData.get('id') || '');
  if (!id) return;
  const post = await prisma.post.delete({ where: { id } });
  revalidatePath('/blog');
  revalidatePath('/admin');
  if (post.slug) revalidatePath(`/blog/${post.slug}`);
}
