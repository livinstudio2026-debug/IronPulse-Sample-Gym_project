'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

/*
  Website concept by Livin Studio
  Custom premium website development
*/

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      if (navbarRef.current && logoRef.current) {
        if (scrollY > 50) {
          gsap.to(navbarRef.current, {
            backgroundColor: 'rgba(5, 5, 5, 0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            duration: 0.3,
            ease: 'power2.out',
          });
          gsap.to(logoRef.current, {
            scale: 0.85,
            duration: 0.3,
            ease: 'power2.out',
          });
        } else {
          gsap.to(navbarRef.current, {
            backgroundColor: 'transparent',
            backdropFilter: 'blur(0px)',
            borderBottom: '1px solid transparent',
            duration: 0.3,
            ease: 'power2.out',
          });
          gsap.to(logoRef.current, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen && mobileMenuRef.current) {
      gsap.fromTo(
        mobileMenuRef.current.querySelectorAll('.mobile-menu-item'),
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power3.out',
        }
      );
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav
        ref={navbarRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 max-w-[100vw]"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo & Brand */}
            <a
              href="#home"
              className="flex items-center gap-0 sm:gap-3 group"
              aria-label="Iron Pulse Fitness Home"
            >
              <div ref={logoRef} className="relative w-16 h-16 sm:w-20 sm:h-20 transition-transform duration-300">
                <Image
                  src="/logo.png"
                  alt="Iron Pulse Fitness Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-wide text-primary-white group-hover:text-accent-metallic transition-colors duration-200">
                  IRON PULSE
                </span>
                <span className="text-xs tracking-[0.2em] text-support-gray uppercase">
                  Fitness
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative text-sm font-medium text-primary-white hover:text-accent-metallic transition-colors duration-200 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-metallic transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <a
                href="#contact"
                className="px-6 py-2.5 bg-accent-metallic text-white text-sm font-semibold rounded-full
                           hover:bg-accent-crimson transition-all duration-300
                           glow-red hover:glow-red-hover hover:scale-105"
              >
                Join Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <div className="flex flex-col justify-center items-center w-6 h-5 gap-1.5">
                <span
                  className={`block w-6 h-0.5 bg-primary-white transition-all duration-300 origin-center ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-primary-white transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-primary-white transition-all duration-300 origin-center ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        ref={mobileMenuRef}
        className={`fixed inset-0 z-40 bg-primary-black/98 backdrop-blur-xl lg:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="mobile-menu-item text-2xl font-semibold text-primary-white hover:text-accent-metallic transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mobile-menu-item mt-4 px-8 py-3 bg-accent-metallic text-white font-semibold rounded-full
                       hover:bg-accent-crimson transition-all duration-300 glow-red hover:glow-red-hover"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Join Now
          </a>
        </div>
      </div>
    </>
  );
}