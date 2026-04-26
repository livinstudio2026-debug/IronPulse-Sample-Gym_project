import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

/*
  Created by Livin
  Custom premium website development
*/

const inter = Inter({ subsets: ['latin'], preload: true });

export const metadata: Metadata = {
  metadataBase: new URL('https://ironpulse.fit'),
  title: 'Iron Pulse Fitness | Premium Personal Training & Transformation Gym',
  description: 'Transform your body with expert personal training, strength coaching, weight loss programs, and nutrition guidance at Iron Pulse Fitness. Join 1500+ members achieving real results.',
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
    'strength coaching',
    'fat loss program',
    'muscle building',
    'gym Mumbai',
  ],
  authors: [{ name: 'Livin' }],
  creator: 'Livin',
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
    locale: 'en_US',
    url: 'https://ironpulse.fit',
    siteName: 'Iron Pulse Fitness',
    title: 'Iron Pulse Fitness | Premium Personal Training & Transformation Gym',
    description: 'Transform your body with expert personal training, strength coaching, weight loss programs, and nutrition guidance.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Iron Pulse Fitness - Premium Gym and Training',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Iron Pulse Fitness | Premium Personal Training & Transformation Gym',
    description: 'Transform your body with expert personal training, strength coaching, weight loss programs, and nutrition guidance.',
    images: ['/og-image.jpg'],
    creator: '@IronPulseFit',
  },
  alternates: {
    canonical: 'https://ironpulse.fit',
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
  },
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Gym',
  name: 'Iron Pulse Fitness',
  description: 'Premium personal training and fitness transformation gym',
  email: 'hello@ironpulse.fit',
  telephone: '+91-98765-43210',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Steel Road',
    addressLocality: 'Mumbai',
    addressCountry: 'IN',
  },
  website: 'https://ironpulse.fit',
  sameAs: [
    'https://instagram.com/ironpulsefit',
    'https://facebook.com/ironpulsefit',
    'https://youtube.com/ironpulsefit',
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '05:00',
    closes: '22:00',
  },
  priceRange: '$$',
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