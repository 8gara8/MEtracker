import type { Metadata } from 'next';
import { Masthead } from '@/components/layout/Masthead';
import { SiteFooter } from '@/components/layout/SiteFooter';
import './fonts.css';
import './globals.css';

// The fonts are files in public/fonts (see app/fonts.css), not fetched from
// Google at build time. These are the Latin files that nearly every page uses
// (Plex Mono 300 and 500 are rare: they load on demand like the other subsets).
const PRELOADED_FONTS = [
  'newsreader-var-latin.woff2',
  'newsreader-italic-var-latin.woff2',
  'plex-sans-var-latin.woff2',
  'plex-mono-400-latin.woff2',
  'plex-mono-600-latin.woff2',
];

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3000'),
  ),
  title: 'ME War Intel Brief',
  description:
    'Daily intelligence brief on the 2026 US-Israeli war on Iran (Operation Epic Fury).',
  openGraph: {
    title: 'ME War Intel Brief',
    description:
      'Daily intelligence brief on the 2026 US-Israeli war on Iran (Operation Epic Fury).',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {PRELOADED_FONTS.map((f) => (
          <link
            key={f}
            rel="preload"
            href={`/fonts/${f}`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body className="min-h-screen bg-paper-bg text-paper-ink">
        <div className="mx-auto max-w-page px-[14px] py-4 md:px-6 md:py-[22px] xl:px-11 xl:py-7">
          <Masthead />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
