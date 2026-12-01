'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

/*
  Website concept by Livin Studio
  Custom premium website development
*/

interface PageLoaderProps {
  children: React.ReactNode;
}

export default function PageLoader({ children }: PageLoaderProps) {
  const [showContent, setShowContent] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const logoGlowRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if loader has already been shown this session
    const hasLoaded = sessionStorage.getItem('pageLoaderShown');

    if (hasLoaded) {
      setShowContent(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('pageLoaderShown', 'true');
          setShowContent(true);
        },
      });

      // Initial state
      gsap.set([loaderRef.current, logoRef.current, textRef.current, progressRef.current], {
        opacity: 0,
      });
      gsap.set(progressLineRef.current, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(logoGlowRef.current, { scale: 0.5, opacity: 0 });

      // 1. Background fades in
      tl.to(loaderRef.current, {
        opacity: 1,
        duration: 0.2,
        ease: 'power2.out',
      });

      // 2. Glow appears behind logo
      tl.to(
        logoGlowRef.current,
        {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          ease: 'power2.out',
        },
        '-=0.1'
      );

      // 3. Logo scales and fades in
      tl.to(
        logoRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          ease: 'power3.out',
        },
        '-=0.25'
      );

      // 4. Text fades upward
      tl.to(
        textRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
        },
        '-=0.2'
      );

      // 5. Progress bar line expands
      tl.to(
        progressLineRef.current,
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power2.inOut',
        },
        '-=0.2'
      );

      // 6. Subtle logo pulse while loading
      tl.to(
        logoRef.current,
        {
          scale: 1.02,
          duration: 0.3,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: 1,
        },
        '-=0.8'
      );

      // 7. Final exit animation
      tl.to(loaderRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.35,
        ease: 'power2.inOut',
        pointerEvents: 'none',
      });
    });

    // Safety net: never leave the page hidden if the animation stalls
    const safety = window.setTimeout(() => {
      sessionStorage.setItem('pageLoaderShown', 'true');
      setShowContent(true);
    }, 2600);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* Loader Overlay - only renders while loading */}
      {!showContent && (
        <div
          ref={loaderRef}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505]"
        >
          {/* Background ambient glow */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C1121F]/5 rounded-full blur-[100px]" />
          </div>

          {/* Logo Container */}
          <div className="relative flex items-center justify-center mb-8">
            {/* Rotating glow effect */}
            <div
              ref={logoGlowRef}
              className="absolute w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#C1121F]/20 blur-[40px] animate-pulse"
            />

            {/* Logo */}
            <div
              ref={logoRef}
              className="relative w-28 h-28 md:w-36 md:h-36"
            >
              <Image
                src="/logo.png"
                alt="Iron Pulse Fitness"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Loading Text */}
          <p
            ref={textRef}
            className="text-[#9CA3AF] text-xs md:text-sm tracking-[0.25em] uppercase mb-12"
          >
            Preparing Your Transformation
          </p>

          {/* Progress Bar */}
          <div
            ref={progressRef}
            className="relative w-[180px] md:w-[220px] h-[2px] bg-white/10 rounded-full overflow-hidden"
          >
            <div
              ref={progressLineRef}
              className="absolute inset-0 bg-gradient-to-r from-[#C1121F] to-[#8B0000] rounded-full"
              style={{
                boxShadow: '0 0 12px rgba(193, 18, 31, 0.6), 0 0 4px rgba(193, 18, 31, 0.4)',
              }}
            />
          </div>

          {/* Bottom brand text */}
          <div className="absolute bottom-8 text-center">
            <span className="text-[#9CA3AF]/40 text-[10px] tracking-[0.3em] uppercase">
              Iron Pulse Fitness
            </span>
          </div>
        </div>
      )}

      {/* Main Content - always mounted, shown when loader is done */}
      <div className={showContent ? 'visible' : 'invisible'}>
        {children}
      </div>
    </>
  );
}
