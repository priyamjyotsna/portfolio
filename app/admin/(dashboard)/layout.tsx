import './admin.css';
import Link from 'next/link';
import { logoutAction } from './logout-action';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <div className="adminWrap">
        <nav className="adminNav">
          <Link href="/admin" className="brand">
            Admin
          </Link>
          <div className="links">
            <Link href="/blog" target="_blank">
              View blog ↗
            </Link>
            <Link href="/admin/categories">Categories</Link>
            <form action={logoutAction} style={{ display: 'inline' }}>
              <button type="submit">Log out</button>
            </form>
          </div>
        </nav>
        {children}
      </div>
    </div>
  );
}
