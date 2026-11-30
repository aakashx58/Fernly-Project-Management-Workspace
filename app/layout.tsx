import type { Metadata } from 'next';
import './globals.css';
import { Geist, Plus_Jakarta_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'Fernly — Project Management Workspace',
  description:
    'Calm project management workspace with dashboard analytics, drag-and-drop kanban tasks, team calendar, and live appearance customization.',
  openGraph: {
    title: 'Fernly — Project Management Workspace',
    description:
      'Calm project management workspace with dashboard analytics, drag-and-drop kanban tasks, team calendar, and live appearance customization.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fernly — Project Management Workspace',
    description:
      'Calm project management workspace with dashboard analytics, drag-and-drop kanban tasks, team calendar, and live appearance customization.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn('font-sans', geist.variable, jakarta.variable)}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
