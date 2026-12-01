'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import test1 from "../assets/testimonials/1.jpg";
import test2 from "../assets/testimonials/2.jpg";
import test3 from "../assets/testimonials/3.jpg";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: 'I gained more than strength here. I gained confidence.',
    name: 'Arjun M.',
    goal: 'Weight Loss',
    image: test1,
  },
  {
    quote: 'The coaching pushed me further than I thought possible.',
    name: 'Priya S.',
    goal: 'Strength Training',
    image: test2,
  },
  {
    quote: 'I finally found a gym that feels personal.',
    name: 'Rahul K.',
    goal: 'General Fitness',
    image: test3,
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !track || !cards.length) return;

    const mm = gsap.matchMedia();

    gsap.fromTo(
      '.testimonial-header',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      }
    );

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: track,
          start: 'top 85%',
        },
      }
    );

    mm.add('(min-width: 768px)', () => {
      const loopWidth = track.scrollWidth / 2;

      const tween = gsap.to(track, {
        x: -loopWidth,
        duration: 24,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % loopWidth),
        },
      });

      return () => tween.kill();
    });

    return () => {
      mm.revert();
    };
  }, []);

  const displayTestimonials = isDesktop
    ? [...testimonials, ...testimonials]
    : testimonials;

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#111111] overflow-hidden"
      aria-label="Member Testimonials and Success Stories"
    >
      {/* Ambient glow */}
      <div className="absolute top-20 left-[-120px] w-72 h-72 bg-[#C1121F]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-[-120px] w-72 h-72 bg-[#C1121F]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="testimonial-header text-center mb-12 md:mb-16">
          <p className="text-xs tracking-[0.3em] text-[#C1121F] uppercase mb-4">
            Real Results
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Stories From Our </span>
            <span className="text-[#C1121F]">Members</span>
          </h2>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            People who committed to change and achieved it.
          </p>
          <p className="mt-3 text-xs text-gray-500">Sample stories written for this concept demo.</p>
        </div>

        {/* Track */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex md:flex-row flex-col md:gap-8 gap-6"
          >
            {displayTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="flex-shrink-0 w-full md:w-[380px] rounded-3xl bg-white/5 backdrop-blur-md border border-white/5 p-6 md:p-8 hover:shadow-[0_0_40px_rgba(193,18,31,0.12)] transition duration-500"
              >
                {/* Quote icon */}
                <div className="text-[#C1121F]/30 mb-5">
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Quote */}
                <p className="text-lg md:text-2xl text-white leading-relaxed mb-8">
                  "{testimonial.quote}"
                </p>

                {/* Person */}
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-[#C1121F]/20">
                    <Image
                      src={testimonial.image}
                      alt={`${testimonial.name} - ${testimonial.goal} member success story`}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <p className="text-white font-semibold">{testimonial.name}</p>
                    <p className="text-gray-400 text-sm">{testimonial.goal}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}