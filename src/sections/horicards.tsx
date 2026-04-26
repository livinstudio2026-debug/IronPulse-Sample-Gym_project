'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import horiScrollImg1 from "../assets/scrollSec/1.jpg";
import horiScrollImg2 from "../assets/scrollSec/2.jpg";
import horiScrollImg3 from "../assets/scrollSec/3.jpg";
import horiScrollImg4 from "../assets/scrollSec/4.jpg";
import horiScrollImg5 from "../assets/scrollSec/5.jpg";
import horiScrollImg6 from "../assets/scrollSec/6.jpg";

gsap.registerPlugin(ScrollTrigger);

const NAVBAR_HEIGHT = 50;

const steps = [
  {
    number: '01',
    title: 'Consult',
    text: 'We begin by understanding your goals, lifestyle, and current fitness level.',
    image: horiScrollImg1,
  },
  {
    number: '02',
    title: 'Plan',
    text: 'A personalized training and nutrition roadmap is created for your body.',
    image: horiScrollImg2,
  },
  {
    number: '03',
    title: 'Train',
    text: 'Every session is designed to push your limits safely and effectively.',
    image: horiScrollImg3,
  },
  {
    number: '04',
    title: 'Track',
    text: 'We monitor progress continuously to ensure measurable improvement.',
    image: horiScrollImg4,
  },
  {
    number: '05',
    title: 'Evolve',
    text: 'Your program adapts as your strength and confidence grow.',
    image: horiScrollImg5,
  },
  {
    number: '06',
    title: 'Transform',
    text: 'You become the strongest version of yourself—physically and mentally.',
    image: horiScrollImg6,
  },
];

export default function HoriCards() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !wrapper || !cards.length) return;

    const getScrollAmount = () => {
      const viewport = window.innerWidth;
      const fullWidth = wrapper.scrollWidth;

      const extraSpace = viewport < 768 ? viewport * 0.45 : 120;

      return Math.max(fullWidth - viewport + extraSpace, 0);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: `top top+=${NAVBAR_HEIGHT}`,
        end: () => `+=${getScrollAmount()}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(wrapper, {
      x: () => -getScrollAmount(),
      ease: 'none',
    });

    tl.to(
      progressLineRef.current,
      {
        scaleX: 1,
        ease: 'none',
      },
      0
    );

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        {
          opacity: 0.4,
          scale: 0.92,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            containerAnimation: tl,
            start: 'left 90%',
            end: 'center center',
            scrub: true,
          },
        }
      );
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black overflow-hidden"
      style={{ paddingTop: `${NAVBAR_HEIGHT}px` }}
      aria-label="Transformation Journey Steps"
    >
      <div
        ref={wrapperRef}
        className="flex gap-6 md:gap-8 px-6 md:px-20 pb-12 will-change-transform"
      >
        {steps.map((step, index) => (
          <div
            key={step.number}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className="
              relative flex-shrink-0
              w-[88vw] sm:w-[75vw] md:w-[420px]
              rounded-3xl overflow-hidden
              bg-white/5 backdrop-blur-md
              border border-white/5 group
            "
          >
            <div className="relative h-52 md:h-60 overflow-hidden">
              <Image
                src={step.image}
                alt={`Step ${step.number}: ${step.title} - ${step.text}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 88vw, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>

            <div className="p-6 md:p-8">
              <span className="text-[#C1121F]/30 text-5xl font-bold">
                {step.number}
              </span>

              <h3 className="text-2xl md:text-3xl font-bold text-white mt-4 mb-3">
                {step.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {step.text}
              </p>
            </div>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none shadow-[inset_0_0_80px_rgba(193,18,31,0.08)]" />
          </div>
        ))}

        <div className="w-[50vw] md:w-[200px] flex-shrink-0" />
      </div>

      <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10 hidden md:block">
        <div
          ref={progressLineRef}
          className="h-full bg-[#C1121F] origin-left scale-x-0"
        />
      </div>
    </section>
  );
}