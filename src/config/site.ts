/*
  Iron Pulse — one place for launch settings.

  DEMO MODE: true while Iron Pulse is a fictional portfolio concept.
  For a real gym: set demo to false, then replace the details below with the gym's own.
*/

export const SITE = {
  demo: true,

  // Who built the site (footer credit + demo WhatsApp messages)
  studioName: 'Livin Studio',
  studioUrl: 'https://livinstudio2026-debug.github.io/Portfolio-Livin-Studio/',
  studioEmail: 'livinstudio2026@gmail.com',

  // WhatsApp number: digits only, with country code.
  // DEMO: the designer's portfolio number. REAL GYM: replace with the gym's number.
  waNumber: '917904535371',

  // Deliberately not real, dialable details while this is a demo
  phoneDisplay: '+91 00000 00000',
  email: 'hello@ironpulse.example',
  address: '123 Steel Road, Coimbatore',
};

/**
 * Public URL of the site, used for canonical, Open Graph and Twitter tags.
 * Priority: SITE_URL env > Vercel production domain > Vercel deployment URL > localhost.
 * On Vercel nothing needs to be set: share previews get the right domain on every deploy.
 */
export function getSiteUrl(): string {
  const explicit = process.env.SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (prod) return `https://${prod}`;
  const dep = process.env.VERCEL_URL;
  if (dep) return `https://${dep}`;
  return 'http://localhost:3000';
}

/** wa.me link. In demo mode the message says it comes from the demo, so the designer knows the context. */
export function waLink(text: string): string {
  const msg = SITE.demo ? `Hi, I'm viewing the Iron Pulse demo site by ${SITE.studioName}. ${text}` : text;
  return `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(msg)}`;
}
