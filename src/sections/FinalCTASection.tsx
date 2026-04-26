'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const glow = glowRef.current;
    const content = contentRef.current;

    if (!section || !glow || !content) return;

    // Floating glow animation
    gsap.to(glow, {
      x: 30,
      y: 20,
      scale: 1.15,
      duration: 4,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });

    // Content fade in
    gsap.fromTo(
      content.querySelectorAll('.animate-in'),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-40 overflow-hidden bg-[#050505]"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-[#050505] to-[#050505]" />

      {/* Floating Ambient Glow */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C1121F]/10 rounded-full blur-[150px] pointer-events-none"
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        {/* Label */}
        <p className="animate-in text-xs tracking-[0.3em] text-[#C1121F] uppercase mb-6">
          Your Next Chapter
        </p>

        {/* Heading */}
        <h2 className="animate-in text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Your Strongest Self
          <br />
          <span className="text-[#C1121F]">Is Waiting</span>
        </h2>

        {/* Subtext */}
        <p className="animate-in text-base md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          The only thing standing between who you are and who you could become is your first step.
        </p>

        {/* Buttons */}
        <div className="animate-in flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-10 py-4 bg-[#C1121F] text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(193,18,31,0.5)]"
          >
            <span className="relative z-10">Join Now</span>
            <div className="absolute inset-0 bg-[#8B0000] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </button>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-10 py-4 border-2 border-white/30 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:border-white/60 hover:bg-white/5 hover:scale-105"
          >
            <span className="relative z-10">Book Free Trial</span>
          </button>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}