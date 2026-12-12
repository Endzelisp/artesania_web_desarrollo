import type { Metadata } from 'next';
import { Lora, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { PieceModal } from '../components/PieceModal';
import { StorefrontProvider } from '../components/StorefrontProvider';
import './globals.css';

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const SITE_TITLE = 'Artesanía en Cerámica y Madera — Piezas a mano hechas con amor';
const SITE_DESCRIPTION =
  'Piezas a mano hechas con amor: gres vivo, esmaltes de alta temperatura y modelado 100% manual sin moldes.';

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${lora.variable} ${plusJakartaSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased selection:bg-gres-glaze/20 selection:text-gres-ink">
        <StorefrontProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main id="inicio" className="flex-1">
              {children}
            </main>
            <Footer />
            <PieceModal />
          </div>
        </StorefrontProvider>
      </body>
    </html>
  );
}
