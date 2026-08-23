import './globals.css';
import type { Metadata } from 'next';
import { Providers } from './providers';

import ChatwootLoader from "./ChatwootLoader";
export const metadata: Metadata = {
  title: 'StudyFlow — Plataforma de Gestão de Estudos com IA',
  description:
    'Centralize toda a sua rotina de estudos em um único ambiente inteligente. Cronogramas, flashcards, revisão espaçada, IA e muito mais para estudantes, concurseiros, vestibulandos e universitários.',
  keywords: [
    'gestão de estudos',
    'cronograma inteligente',
    'revisão espaçada',
    'flashcards IA',
    'plataforma de estudos',
    'concursos',
    'vestibular',
    'ENEM',
    'pomodoro',
    'simulados',
  ],
  authors: [{ name: 'StudyFlow' }],
  creator: 'StudyFlow',
  publisher: 'StudyFlow',
  metadataBase: new URL('https://studyflow.com.br'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://studyflow.com.br',
    siteName: 'StudyFlow',
    title: 'StudyFlow — Plataforma de Gestão de Estudos com IA',
    description:
      'Centralize toda a sua rotina de estudos em um único ambiente inteligente. Cronogramas, flashcards, revisão espaçada e IA para maximizar seu desempenho.',
    images: [{ url: '/images/landing.webp', width: 1200, height: 630, alt: 'StudyFlow' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StudyFlow — Plataforma de Gestão de Estudos com IA',
    description: 'Centralize toda a sua rotina de estudos em um único ambiente inteligente.',
    images: ['/images/landing.webp'],
    creator: '@studyflow',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'StudyFlow',
              applicationCategory: 'EducationApplication',
              operatingSystem: 'Web, iOS, Android',
              description: 'Plataforma completa de gestão de estudos com inteligência artificial.',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
              aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '12847' },
            }),
          }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
              <ChatwootLoader />
      </body>
    </html>
  );
}
