import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Emmanuel Gideon Itiri | Backend & Full Stack Engineer',
  description: 'Backend Engineer Building Reliable Software That Solves Real Problems. Founder at Quukr.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans`} suppressHydrationWarning>{children}</body>
    </html>
  );
}
