'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const textSequence = [
  'Every transformation starts with a decision.',
  'A decision to become stronger.',
  'A decision to become unstoppable.',
  'That journey begins here.',
];

export default function StoryVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  // Load the video only when the section is close to the screen, and send phones a smaller file.
  // (The original 25 MB file started downloading on page load, even though this section is far down the page.)
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return; // data saver on: keep the poster image, skip the video

    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const isPhone = window.matchMedia('(max-width: 768px)').matches;
      video.src = isPhone ? '/videos/gym-hero-mobile.mp4' : '/videos/gym-hero.mp4';
      video.load();
      video.play().catch(() => {});
    };

    if (!('IntersectionObserver' in window)) {
      load();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: '1500px 0px' }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const videoWrapper = videoWrapperRef.current;
    const video = videoRef.current;

    if (!section || !videoWrapper || !video) return;

    gsap.set(videoWrapper, {
      clipPath: 'circle(25px at 50% 50%)',
    });

    gsap.set(textRefs.current, {
      opacity: 0,
      y: 40,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=2500',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    // Circular reveal
    tl.to(videoWrapper, {
      clipPath: 'circle(150% at 50% 50%)',
      duration: 2,
      ease: 'power2.out',
    });

    // Zoom effect
    tl.to(
      video,
      {
        scale: 1.1,
        duration: 2,
        ease: 'none',
      },
      0
    );

    // Text animation sequence
    textSequence.forEach((_, index) => {
      const text = textRefs.current[index];
      if (!text) return;

      const startTime = 2 + index * 0.8;

      tl.to(
        text,
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
        },
        startTime
      );

      if (index !== textSequence.length - 1) {
        tl.to(
          text,
          {
            opacity: 0,
            y: -20,
            duration: 0.4,
          },
          startTime + 0.45
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-screen overflow-hidden bg-black"
    >
      {/* Video wrapper */}
      <div
        ref={videoWrapperRef}
        className="absolute inset-0"
        style={{
          clipPath: 'circle(25px at 50% 50%)',
        }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover scale-100"
          muted
          loop
          playsInline
          preload="none"
          poster="/videos/gym-hero-poster.jpg"
          aria-label="Gym training showcase video"
        />

        {/* overlays */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(193,18,31,0.18)] pointer-events-none" />
      </div>

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Text */}
      <div className="relative z-20 flex items-center justify-center h-full px-6">
        <div className="relative w-full max-w-5xl text-center">
          {textSequence.map((text, index) => (
            <p
              key={index}
              ref={(el) => {
                textRefs.current[index] = el;
              }}
              className={`absolute inset-0 flex items-center justify-center text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight ${
                index === textSequence.length - 1
                  ? 'text-[#C1121F]'
                  : 'text-white'
              }`}
            >
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
