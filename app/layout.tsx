import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SparkleNest Cleaning - Professional Home Cleaning Services',
  description:
    'Book professional home cleaning services with real-time pricing. Standard, deep, and move-out cleaning options available.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">✨</text></svg>',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
