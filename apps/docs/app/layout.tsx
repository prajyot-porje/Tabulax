import type { Metadata } from 'next';
import { GeistMono } from 'geist/font/mono';
import { Poppins } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tabulax — Zero-AI Structured Table Extractor for Excel & CSV',
  description: 'Extract multi-table regions, multi-level headers, and infer data types from Excel (.xlsx) and CSV files with 95%+ accuracy. Zero AI dependency.',
  keywords: ['excel', 'csv', 'multi-table', 'header-detection', 'structured-data', 'tabulax', 'prajyot-porje'],
  authors: [{ name: 'Prajyot Porje', url: 'https://prajyotporje.in' }],
  icons: {
    icon: [
      { url: '/logo/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/logo/icon.svg',
    apple: '/logo/icon.svg',
  },
  openGraph: {
    title: 'Tabulax — Zero-AI Structured Table Extractor for Excel & CSV',
    description: 'Extract multi-table regions, multi-level headers, and infer data types from Excel (.xlsx) and CSV files with 95%+ accuracy.',
    url: 'https://tabulax-documentation.vercel.app',
    siteName: 'Tabulax Documentation',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${GeistMono.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo/icon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/logo/icon.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('tabulax-theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased font-sans transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
