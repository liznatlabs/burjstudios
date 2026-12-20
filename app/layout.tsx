import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Instrument_Serif, Manrope } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import './globals.css';

const display = Big_Shoulders({ subsets: ['latin'], axes: ['opsz'], variable: '--font-display', adjustFontFallback: false });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });
const body = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL; NEXT_PUBLIC_SITE_URL overrides it once a custom domain is attached.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: 'website',
    siteName: 'Burj Studio',
    title: 'Burj Studio — Creating New Life',
    description: 'Creative production and digital marketing in Bangalore: ad films, video, weddings, photography, branding, websites and social media.',
    images: [{ url: '/assets/og.jpg', width: 1200, height: 630, alt: 'Burj Studio: Creating New Life' }],
  },
  twitter: { card: 'summary_large_image' },
  title: {
    default: 'Burj Studio — Creating New Life | Creative Production & Digital Marketing, Bangalore',
    template: '%s | Burj Studio',
  },
  description:
    'Burj Studios is a creative production and digital marketing company in Bangalore: video production, TVC and ad films, weddings, photography, branding, websites and social media.',
  icons: { icon: '/assets/logo-mark.png' },
};

export const viewport: Viewport = { themeColor: '#0b0706', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`js ${display.variable} ${serif.variable} ${body.variable}`}>
      <body>
        <noscript>
          <style>{`.js .reveal, .js .hero__foot, .js .hero__eagle img { opacity: 1 !important; transform: none !important; scale: 1 !important; } .js .word > span { transform: none !important; } .js .panel { display: block !important; }`}</style>
        </noscript>
        <div className="grain" aria-hidden="true" />
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
