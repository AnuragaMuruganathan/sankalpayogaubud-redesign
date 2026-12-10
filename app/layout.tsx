import type { Metadata, Viewport } from 'next';
import { Marcellus } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import './globals.css';

const marcellus = Marcellus({ subsets: ['latin'], weight: '400', display: 'swap', variable: '--font-marcellus' });

export const metadata: Metadata = {
  metadataBase: new URL('https://sankalpa-yoga-redesign.vercel.app'),
  title: { default: 'Sankalpa Yoga Ubud | Yoga, healing & Balinese ritual in Sayan', template: '%s | Sankalpa Yoga Ubud' },
  description:
    'Yoga classes, private sessions and wellness day journeys in Sayan, Ubud. Hatha, Vinyasa, Yin, sound healing and Balinese purification rituals.',
  openGraph: { type: 'website', siteName: 'Sankalpa Yoga Ubud', images: ['/img/i3-1620.webp'] },
};

export const viewport: Viewport = { themeColor: '#f7f2ec', width: 'device-width', initialScale: 1 };

// Turns on reveal start-states before first paint; falls back to fully visible content if JS never boots.
const motionBoot = `(function(){var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){if(!d.dataset.motionReady)d.classList.remove('motion')},3500)}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={marcellus.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
