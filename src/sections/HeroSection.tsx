'use client';

import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import heroImg from "../assets/hero/1.jpg";
import Image from 'next/image';

/*
  Website concept by Livin Studio
  Custom premium website development
*/

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const container = imageContainerRef.current;
    if (!container || window.matchMedia('(pointer: coarse)').matches) return;

    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const rotateY = x * 16;
    const rotateX = -y * 12;
    const translateX = x * 12;
    const translateY = y * 8;

    container.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateX(${translateX}px) translateY(${translateY}px) scale(1.02)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const container = imageContainerRef.current;
    if (!container) return;

    container.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateX(0px) translateY(0px) scale(1)';
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(textRef.current, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.8 }, 0.3)
      .fromTo(imageRef.current, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.8 }, 0.5)
      .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.2);

    gsap.to(scrollRef.current, {
      y: 8,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 2,
    });
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary-black pt-20"
    >
      {/* Animated Background Layer */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-black via-primary-charcoal/50 to-primary-black z-10" />

        {/* Floating gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-accent-metallic/10 via-accent-metallic/5 to-transparent animate-float-slow blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-tl from-accent-crimson/10 via-accent-crimson/5 to-transparent animate-float-reverse blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-accent-metallic/5 via-transparent to-accent-crimson/5 animate-pulse-slow blur-3xl" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(193,18,31,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(193,18,31,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Diagonal accent lines */}
        <div className="absolute inset-0 overflow-hidden opacity-[0.04]">
          <div className="absolute top-0 left-1/4 w-[1px] h-[40%] bg-gradient-to-b from-accent-metallic/50 to-transparent animate-slide-down" />
          <div className="absolute top-0 right-1/3 w-[1px] h-[35%] bg-gradient-to-b from-accent-metallic/30 to-transparent animate-slide-up" />
          <div className="absolute bottom-0 left-1/3 w-[1px] h-[30%] bg-gradient-to-t from-accent-crimson/40 to-transparent animate-slide-down-delayed" />
          <div className="absolute bottom-0 right-1/4 w-[1px] h-[45%] bg-gradient-to-t from-accent-crimson/30 to-transparent animate-slide-up-delayed" />
        </div>

        {/* Subtle noise texture */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Vignette edges */}
        <div className="absolute inset-0 bg-gradient-to-radial from-transparent via-transparent to-primary-black/60 z-10" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-metallic/5 rounded-full blur-3xl z-20" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-metallic/3 rounded-full blur-2xl z-20" />

      {/* Main Content Container */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Text Content - Left Side */}
          <div ref={textRef} className="flex-1 text-center lg:text-left">
            {/* Demo notice */}
            <p className="inline-flex items-center gap-2 mb-5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] md:text-xs text-support-gray">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-metallic" aria-hidden="true" />
              Concept demo · Iron Pulse is a fictional brand
            </p>

            {/* Label */}
            <p className="text-xs md:text-sm tracking-[0.3em] text-accent-metallic uppercase mb-6 font-medium">
              Welcome to Iron Pulse
            </p>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="text-primary-white">Push Beyond Your </span>
              <span className="text-accent-metallic">Limits</span>
            </h1>
            <span className="sr-only">- Premium Personal Training and Fitness Transformation</span>

            {/* Subheadline */}
            <p className="text-base md:text-lg lg:text-xl text-support-gray max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              Where strength meets discipline and every workout transforms your future.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-8 py-4 bg-accent-metallic text-white font-semibold rounded-full transition-all duration-300 hover:bg-accent-crimson hover:scale-105 glow-red hover:glow-red-hover"
              >
                Start Today
              </button>
              <button
                onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-8 py-4 border-2 border-accent-metallic text-primary-white font-semibold rounded-full transition-all duration-300 hover:bg-accent-metallic/10 hover:scale-105"
              >
                Explore Programs
              </button>
            </div>
          </div>

          {/* Image - Right Side */}
          <div ref={imageRef} className="flex-1 w-full max-w-lg lg:max-w-none">
            <div
              ref={imageContainerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl shadow-accent-metallic/20 transition-transform duration-300 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Image
                src={heroImg}
                alt="Personal trainer working with client on strength training exercises at Iron Pulse Fitness gym"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}