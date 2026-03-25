import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SpendWise | Personal Finance Tracker',
  description: 'Simple and secure way to track your income and expenses.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0f172a] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}