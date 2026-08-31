import './blog.css';
import Link from 'next/link';

export const metadata = {
  title: 'Blog — Dr. Jyotsna Priyam',
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <nav className="blogNav">
        <Link href="/" className="brand">
          Dr.&nbsp;Jyotsna&nbsp;Priyam
        </Link>
        <div className="links">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
        </div>
      </nav>
      <div className="blogWrap">{children}</div>
    </div>
  );
}
