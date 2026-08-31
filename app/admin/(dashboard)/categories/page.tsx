import { prisma } from '@/lib/prisma';
import ConfirmButton from '@/components/ConfirmButton';
import { createCategoryAction, deleteCategoryAction } from './actions';

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { posts: true } } },
  });

  return (
    <>
      <div className="adminHeader">
        <h1>Categories</h1>
      </div>

      <form action={createCategoryAction} className="inlineForm" style={{ marginBottom: 36 }}>
        <div className="field">
          <label htmlFor="name">New category name</label>
          <input id="name" name="name" type="text" required placeholder="e.g. Bioinformatics" />
        </div>
        <button type="submit" className="btn btnPrimary">
          Add
        </button>
      </form>

      {categories.length === 0 ? (
        <p style={{ color: 'var(--ink-faint)' }}>No categories yet.</p>
      ) : (
        <div className="categoryList">
          {categories.map((c) => (
            <div key={c.id} className="categoryRow">
              <span>
                {c.name}{' '}
                <span style={{ color: 'var(--ink-faint)', fontSize: 13 }}>
                  ({c._count.posts} post{c._count.posts === 1 ? '' : 's'})
                </span>
              </span>
              <form action={deleteCategoryAction}>
                <input type="hidden" name="id" value={c.id} />
                <ConfirmButton
                  message={`Delete category "${c.name}"? Posts in it will become uncategorized.`}
                  className="rowActions"
                >
                  Delete
                </ConfirmButton>
              </form>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
