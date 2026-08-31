'use client';

import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { marked } from 'marked';

type Category = { id: string; name: string };

type Defaults = {
  id?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  categoryId?: string | null;
  published?: boolean;
};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btnPrimary" disabled={pending}>
      {pending ? 'Saving…' : label}
    </button>
  );
}

export default function PostForm({
  action,
  categories,
  defaults,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  categories: Category[];
  defaults?: Defaults;
  submitLabel: string;
}) {
  const [content, setContent] = useState(defaults?.content || '');
  const previewHtml = useMemo(() => {
    try {
      return marked.parse(content || '', { async: false }) as string;
    } catch {
      return '';
    }
  }, [content]);

  return (
    <form action={action} className="form">
      {defaults?.id && <input type="hidden" name="id" value={defaults.id} />}

      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" type="text" defaultValue={defaults?.title} required />
      </div>

      <div className="field">
        <label htmlFor="slug">Slug (optional — auto-generated from title if left blank)</label>
        <input id="slug" name="slug" type="text" defaultValue={defaults?.slug} placeholder="my-post-title" />
      </div>

      <div className="field">
        <label htmlFor="categoryId">Category</label>
        <select id="categoryId" name="categoryId" defaultValue={defaults?.categoryId || ''}>
          <option value="">No category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="excerpt">Excerpt (optional — auto-generated if left blank)</label>
        <input id="excerpt" name="excerpt" type="text" defaultValue={defaults?.excerpt} />
      </div>

      <div className="editorGrid">
        <div className="field" style={{ margin: 0 }}>
          <label htmlFor="content">Content (Markdown)</label>
          <textarea
            id="content"
            name="content"
            rows={18}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={'Write in Markdown — headings, **bold**, *italic*, ```code```, ![alt](url)...'}
          />
        </div>
        <div className="field" style={{ margin: 0 }}>
          <label>Live preview</label>
          <div className="previewPane prose" dangerouslySetInnerHTML={{ __html: previewHtml }} />
        </div>
      </div>

      <div className="checkboxField">
        <input
          id="published"
          name="published"
          type="checkbox"
          defaultChecked={defaults?.published}
        />
        <label htmlFor="published">Published (visible on the public blog)</label>
      </div>

      <div>
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  );
}
