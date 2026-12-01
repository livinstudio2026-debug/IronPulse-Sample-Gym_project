'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { SITE, waLink } from '@/config/site';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/*
  Website concept by Livin Studio
  Custom premium website development
*/

gsap.registerPlugin(ScrollTrigger);

const quickLinks = ['Home', 'About', 'Programs', 'Transformations', 'Contact'];
const contactInfo = [
  { label: 'Phone', value: SITE.phoneDisplay },
  { label: 'Email', value: SITE.email },
  { label: 'Address', value: SITE.address },
];
const socialLinks = ['Instagram', 'Facebook', 'YouTube'];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    gsap.fromTo(
      footer.querySelectorAll('.footer-animate'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footer,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#050505] border-t border-white/5"
    >
      {/* Top Accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C1121F]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Column 1 - Brand */}
          <div className="footer-animate lg:col-span-1">
            <a href="#home" className="flex items-center gap-0 sm:gap-3 mb-5">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 ">
                <Image src="/logo.png" alt="Iron Pulse Fitness" fill className="object-contain" />
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-wide">IRON PULSE</span>
                <span className="block text-xs tracking-[0.15em] text-gray-500 uppercase">Fitness</span>
              </div>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed">
              Where strength meets discipline.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="footer-animate">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-500 hover:text-[#C1121F] transition-colors duration-200 text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div className="footer-animate">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Contact
            </h3>
            <ul className="space-y-3">
              {contactInfo.map((item) => (
                <li key={item.label} className="text-gray-500 text-sm">
                  <span className="text-gray-600">{item.label}:</span>{' '}
                  {item.label === 'Email' ? (
                    <a
                      href={`mailto:${item.value}`}
                      className="hover:text-[#C1121F] transition-colors duration-200"
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Social */}
          <div className="footer-animate">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Follow Us
            </h3>
            <ul className="space-y-3">
              {socialLinks.map((social) => (
                <li key={social}>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    title="Demo site: no real account"
                    aria-label={`${social} (demo site: no real account)`}
                    className="text-gray-500 hover:text-[#C1121F] transition-colors duration-200 text-sm"
                  >
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-animate mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-600 text-xs">
            © 2026 Iron Pulse Fitness. Fictional brand concept, not a real gym.
          </p>
          <p className="mt-2 text-xs text-white/40">
            Website concept by{' '}
            <a
              href={SITE.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-accent-metallic transition-colors"
            >
              {SITE.studioName}
            </a>
            <span aria-hidden="true"> · </span>
            <a
              href={waLink('I saw the Iron Pulse website demo.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-metallic transition-colors"
            >
              WhatsApp
            </a>
            <span aria-hidden="true"> · </span>
            <a
              href={`mailto:${SITE.studioEmail}`}
              className="hover:text-accent-metallic transition-colors"
            >
              Email
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}