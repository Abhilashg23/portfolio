import type { ReactNode } from 'react';
import { Footer } from '@/components/site';
import { SiteMotion } from '@/components/site-motion';
import { SiteHeader } from '@/components/navigation';
import { asset } from '@/content/profile';
import './globals.css';

export const metadata = { icons: { icon: asset('/favicon.svg') } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head>
      <link rel="preload" href={asset('/fonts/inter.woff2')} as="font" type="font/woff2" crossOrigin="anonymous" />
      {/* Apply the saved theme before the first paint. */}
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src={asset('/theme.js')} />
    </head>
    <body>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className="shell" tabIndex={-1}>{children}</main>
      <Footer />
      <SiteMotion />
    </body>
  </html>;
}
