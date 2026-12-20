import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Instrument_Serif, Manrope } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import './globals.css';

const display = Big_Shoulders({ subsets: ['latin'], axes: ['opsz'], variable: '--font-display', adjustFontFallback: false });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });
const body = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });

export const metadata: Metadata = {
  title: {
    default: 'Burj Studio — Creating New Life | Creative Production & Digital Marketing, Bangalore',
    template: '%s | Burj Studio',
  },
  description:
    'Burj Studios is a creative production and digital marketing company in Bangalore: video production, TVC and ad films, weddings, photography, branding, websites and social media.',
  icons: { icon: '/assets/logo-mark.png' },
};

export const viewport: Viewport = { themeColor: '#0b0706' };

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
