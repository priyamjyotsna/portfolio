'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/slug';
import { isAuthed } from '@/lib/auth';

async function requireAuth() {
  if (!(await isAuthed())) {
    throw new Error('Not authorized');
  }
}

export async function createCategoryAction(formData: FormData) {
  await requireAuth();
  const name = String(formData.get('name') || '').trim();
  if (!name) return;

  let slug = slugify(name);
  let i = 1;
  const base = slug;
  while (await prisma.category.findUnique({ where: { slug } })) {
    i += 1;
    slug = `${base}-${i}`;
  }

  await prisma.category.create({ data: { name, slug } });
  revalidatePath('/admin/categories');
  revalidatePath('/blog');
}

export async function deleteCategoryAction(formData: FormData) {
  await requireAuth();
  const id = String(formData.get('id') || '');
  if (!id) return;
  await prisma.category.delete({ where: { id } });
  revalidatePath('/admin/categories');
  revalidatePath('/blog');
}
