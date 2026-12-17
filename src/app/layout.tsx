import type * as React from 'react';
import type { Metadata, Viewport } from 'next';
import { Noto_Sans_Gujarati, Noto_Serif_Gujarati } from 'next/font/google';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { getCategories } from '@/lib/api';
import { siteConfig } from '@/lib/config';
import './globals.css';

const sans = Noto_Sans_Gujarati({
  subsets: ['gujarati', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});
const serif = Noto_Serif_Gujarati({
  subsets: ['gujarati', 'latin'],
  weight: ['600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.nameEn,
  keywords: ['ગુજરાતી સમાચાર', 'Gujarati news', 'Gujarat news', 'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#7a1f1f' },
    { media: '(prefers-color-scheme: dark)', color: '#171310' },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categories = await getCategories().catch(() => []);
  return (
    <html lang="gu" className={`${sans.variable} ${serif.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          મુખ્ય સામગ્રી પર જાઓ (Skip to content)
        </a>
        <SiteHeader categories={categories} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter categories={categories} />
      </body>
    </html>
  );
}
