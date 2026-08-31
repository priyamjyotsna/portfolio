import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr. Jyotsna Priyam — Computational Genomics & Bio-Software',
  description:
    'Cancer-genomics researcher who builds the software too — peer-reviewed MYC & renal-cancer science, citable bioinformatics tools, and clinical apps used by real patients.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
