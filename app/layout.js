// ================================================================
// app/layout.js — REMPLACE TON layout.js ACTUEL
// Inclut: metadata globales, Open Graph, Twitter Cards,
//         Schema.org JSON-LD, Google Analytics
// ================================================================

import './globals.css'
import { Playfair_Display, Inter } from 'next/font/google'
import Script from 'next/script'
import ConditionalLayout from '@/components/ConditionalLayout'
import { SchemaDentiste } from '@/components/SchemaOrg'
import { Suspense } from 'react'
import { PageViewTracker } from '@/components/PageViewTracker'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

// ── MÉTADONNÉES GLOBALES ──────────────────────────────────────────
export const metadata = {
  // ── Identité de base ──
  metadataBase: new URL('https://www.dentiste.com'),
  title: {
    default: 'Dr Serge Chaussé | Chirurgien dentiste — Montréal',
    template: '%s | Dr Serge Chaussé — Dentiste Montréal',
  },
  description: 'Dr Serge Chaussé, dentiste généraliste depuis 1984 à Montréal. Services d\'implants dentaires, de CEREC 3D, d\'All-on-4 et d\'orthodontie. Consultation gratuite.',
  keywords: [
    'dentiste Montréal',
    'chirurgien dentiste Montréal',
    'implants dentaires Montréal',
    'Dr Serge Chaussé',
    'CEREC Montréal',
    'All-on-4 Montréal',
    'orthodontie Montréal',
    'dentiste Plateau Mont-Royal',
    'dentiste Saint-Jean-sur-Richelieu',
    'dentiste Rosemont Montréal',
    'dentiste Longueuil',
    'blanchiment dentaire Montréal',
    'réhabilitation dentaire Montréal',
  ],
  authors: [{ name: 'Dr Serge Chaussé', url: 'https://www.dentiste.com' }],
  creator: 'Dr Serge Chaussé',
  publisher: 'Dr Serge Chaussé',

  // ── Canonical & langue ──
  alternates: {
    canonical: 'https://www.dentiste.com',
    languages: { 'fr-CA': 'https://www.dentiste.com' },
  },

  // ── Open Graph (Facebook, LinkedIn, WhatsApp) ──
  openGraph: {
    type: 'website',
    locale: 'fr_CA',
    url: 'https://www.dentiste.com',
    siteName: 'Dr Serge Chaussé — Chirurgien dentiste',
    title: 'Dr Serge Chaussé | Chirurgien dentiste — Montréal',
    description: 'Dentiste généraliste depuis 1984 à Montréal. Services d\'implants dentaires, de CEREC, d\'All-on-4 et d\'orthodontie. Consultation gratuite!',
    images: [
      {
        url: '/images/og-image.jpg',   // Crée une image 1200×630px avec photo + logo
        width: 1200,
        height: 630,
        alt: 'Dr Serge Chaussé — Chirurgien dentiste, Montréal',
        type: 'image/jpeg',
      },
    ],
  },

  // ── Twitter / X Card ──
  twitter: {
    card: 'summary_large_image',
    site: '@sergechausse',
    creator: '@sergechausse',
    title: 'Dr Serge Chaussé | Chirurgien dentiste — Montréal',
    description: 'Dentiste généraliste depuis 1984. Services d\'implants dentaires, de CEREC et d\'All-on-4. Consultation gratuite!',
    images: ['/images/og-image.jpg'],
  },

  // ── Indexation ──
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ── Icônes ──
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },

  // ── Vérification Google Search Console ──
  // (remplacer par ton vrai code après avoir ajouté le site dans Search Console)
  verification: {
    google: 'eBuF7NwtlMBYD-fZxMB_fuOjYHDWIFSgRbo0NpVLrec',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr-CA" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* ── Schema.org JSON-LD ── */}
        <SchemaDentiste />
      </head>
   <body>
  <Suspense fallback={null}>
    <PageViewTracker />
  </Suspense>

  {/* ── Google Analytics ── */}
  <Script
    src="https://www.googletagmanager.com/gtag/js?id=G-3K872PH6L4"
    strategy="afterInteractive"
  />
  <Script id="google-analytics" strategy="afterInteractive">
    {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-3K872PH6L4', {
        page_path: window.location.pathname,
      });
    `}
  </Script>

  <ConditionalLayout>
    {children}
  </ConditionalLayout>
</body>
    </html>
  )
}
