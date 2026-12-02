import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mangai.studio'),
  title: 'MANGAI Creator Studio',
  description: 'Crea tu universo, personajes y manga con la asistencia de KAI.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'MANGAI Creator Studio',
    description: 'Crea tu universo, personajes y manga con la asistencia de KAI.',
    type: 'website',
    images: [
      {
        url: '/og-mangai-studio.png',
        width: 1200,
        height: 630,
        alt: 'MANGAI — Casa Editorial y Estudio de Manga Genkō',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MANGAI Creator Studio',
    description: 'Crea tu universo, personajes y manga con la asistencia de KAI.',
    images: ['/og-mangai-studio.png'],
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
