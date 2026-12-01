'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutImg from "../assets/about/1.jpg"

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Image fade in from left with parallax
    gsap.fromTo(
      imageRef.current,
      { opacity: 0, x: -80 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Parallax effect on scroll
    gsap.to(imageRef.current, {
      y: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    // Content fade in from right
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, x: 80 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Stagger content items
    const contentItems = contentRef.current?.querySelectorAll('.stagger-item');
    if (contentItems) {
      gsap.fromTo(
        contentItems,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Animated counters
    const counters = statsRef.current?.querySelectorAll('.counter-value');
    if (counters) {
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0', 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        const obj = { value: 0 };

        gsap.to(obj, {
          value: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          onUpdate: () => {
            counter.textContent = Math.floor(obj.value) + suffix;
          },
        });
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 bg-primary-charcoal overflow-hidden"
      aria-label="About Iron Pulse Fitness"
    >
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-graphite/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div ref={imageRef} className="relative opacity-0">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={aboutImg}
                alt="Premium gym interior featuring modern fitness equipment and training space at Iron Pulse"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-charcoal/40 to-transparent" />
            </div>
            {/* Decorative Border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent-metallic/20 rounded-2xl -z-10" />
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="opacity-0">
            <div className="stagger-item">
              <p className="text-xs tracking-[0.3em] text-accent-metallic uppercase mb-4 font-medium">
                Who We Are
              </p>
            </div>

            <div className="stagger-item">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                <span className="text-primary-white">Built For </span>
                <span className="text-accent-metallic">Champions</span>
              </h2>
            </div>

            <div className="stagger-item">
              <p className="text-support-gray text-lg leading-relaxed mb-6">
                Iron Pulse Fitness is more than a gym. It is a performance space created for people
                who refuse average. Every detail — from our equipment to our coaching — is designed
                to help you unlock your strongest self.
              </p>
            </div>

            <div className="stagger-item">
              <p className="text-support-gray text-lg leading-relaxed mb-10">
                We believe fitness is not only physical. It is discipline, confidence, and transformation.
              </p>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10"
            >
              <div className="stagger-item text-center lg:text-left">
                <div
                  className="counter-value text-4xl md:text-5xl font-bold text-primary-white mb-2"
                  data-target="1500"
                  data-suffix="+"
                >
                  1500+
                </div>
                <div className="text-sm text-support-gray uppercase tracking-wider">Members</div>
                <div className="mt-2 w-8 h-0.5 bg-accent-metallic mx-auto lg:mx-0" />
              </div>

              <div className="stagger-item text-center lg:text-left">
                <div
                  className="counter-value text-4xl md:text-5xl font-bold text-primary-white mb-2"
                  data-target="25"
                  data-suffix=""
                >
                  25
                </div>
                <div className="text-sm text-support-gray uppercase tracking-wider">Expert Coaches</div>
                <div className="mt-2 w-8 h-0.5 bg-accent-metallic mx-auto lg:mx-0" />
              </div>

              <div className="stagger-item text-center lg:text-left">
                <div
                  className="counter-value text-4xl md:text-5xl font-bold text-primary-white mb-2"
                  data-target="8"
                  data-suffix=""
                >
                  8
                </div>
                <div className="text-sm text-support-gray uppercase tracking-wider">Years</div>
                <div className="mt-2 w-8 h-0.5 bg-accent-metallic mx-auto lg:mx-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}