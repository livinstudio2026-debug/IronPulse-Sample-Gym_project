'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { StaticImageData } from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface PremiumHeroProps {
  title: string;
  subtitle: string;
  imageUrl: StaticImageData;
}

export default function PremiumHero({ title, subtitle, imageUrl }: PremiumHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    // Initial states
    gsap.set(image, { scale: 1.1, opacity: 0 });
    gsap.set(content.querySelectorAll('.hero-item'), { opacity: 0, y: 40 });
    gsap.set(overlayRef.current, { opacity: 0 });

    // Reveal animation timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to(overlayRef.current, { opacity: 1, duration: 0.5 })
      .to(image, { opacity: 1, duration: 1 }, 0.2)
      .to(content.querySelectorAll('.hero-item'), {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
      }, 0.4);

    // Parallax on scroll
    gsap.to(image, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[85vh] min-h-[600px] overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 scale-110"
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Dark Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"
      />

      {/* Left Accent Glow */}
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-accent-metallic/10 rounded-full blur-3xl" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col justify-end pb-20 px-6 lg:px-16 max-w-7xl mx-auto"
      >
        {/* Subtitle */}
        <div className="hero-item overflow-hidden mb-4">
          <p className="text-xs md:text-sm tracking-[0.3em] text-accent-metallic uppercase font-medium">
            {subtitle}
          </p>
        </div>

        {/* Title */}
        <div className="hero-item mb-6">
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold tracking-tight text-white">
            {title}
          </h1>
        </div>

        {/* Decorative Line */}
        <div className="hero-item w-24 h-1 bg-gradient-to-r from-accent-metallic to-accent-crimson rounded-full mb-8" />

        {/* Scroll Indicator */}
        <div className="hero-item flex items-center gap-3 text-support-gray text-sm">
          <span className="w-8 h-px bg-support-gray/50" />
          <span>Scroll to explore</span>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-black to-transparent" />

      {/* Top Gradient */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-primary-black/50 to-transparent" />
    </section>
  );
}