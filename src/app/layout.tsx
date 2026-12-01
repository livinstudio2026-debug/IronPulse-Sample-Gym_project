import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SITE, getSiteUrl } from '@/config/site';

/*
  Website concept by Livin Studio
  Custom premium website development
*/

const inter = Inter({ subsets: ['latin'], preload: true });

const siteUrl = getSiteUrl();
const title = 'Iron Pulse Fitness | Premium Personal Training & Transformation Gym';
const description =
  'Personal training, strength coaching, weight-loss programs and nutrition guidance in a premium gym built for real transformation. Concept website by Livin Studio.';

export const metadata: Metadata = {
  // Relative URLs below (og-image, canonical) resolve against this, so previews always use the live domain.
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'gym',
    'personal training',
    'fitness coaching',
    'weight loss gym',
    'strength training',
    'nutrition coaching',
    'premium gym',
    'fitness transformation',
    'personal trainer',
    'fat loss program',
    'muscle building',
  ],
  authors: [{ name: SITE.studioName }],
  creator: SITE.studioName,
  publisher: 'Iron Pulse Fitness',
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Iron Pulse Fitness',
    title,
    description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Iron Pulse Fitness: push beyond your limits',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
};

// Demo site: no invented phone, address, hours or social profiles in structured data.
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Gym',
  name: 'Iron Pulse Fitness',
  description: 'Concept website for a premium personal training and fitness transformation gym',
  url: siteUrl,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}