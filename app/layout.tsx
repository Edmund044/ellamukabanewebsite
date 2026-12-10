import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'E. Mukabane & Associates Advocates | Sports, Entertainment & Commercial Law Nairobi',
  description:
    'Strategic legal solutions for business, sports, and the creative industries in Kenya and East Africa. Regulated by the Law Society of Kenya (LSK).',
  openGraph: {
    title: 'E. Mukabane & Associates Advocates | Sports, Entertainment & Commercial Law Nairobi',
    description:
      'Strategic legal solutions for business, sports, and the creative industries in Kenya and East Africa.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E. Mukabane & Associates Advocates',
    description:
      'Strategic legal solutions for business, sports, and the creative industries in Kenya and East Africa.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="bg-canvas-warm-ivory text-charcoal-ink font-sans antialiased selection:bg-secondary-fixed selection:text-oxford-midnight"
      >
        {children}
      </body>
    </html>
  );
}
