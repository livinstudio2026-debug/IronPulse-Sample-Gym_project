'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { services } from '@/data/services';

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.service-card');
    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    cards.forEach((card, i) => {
      (card as HTMLElement).style.animationDelay = `${i * 0.1}s`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="relative py-24 md:py-32 bg-primary-charcoal"
      aria-label="Fitness Programs and Services"
    >
      {/* Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent-metallic/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-accent-metallic uppercase mb-4 font-medium">
            What We Offer
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span className="text-primary-white">Programs Built Around </span>
            <span className="text-accent-metallic">Your Goals</span>
          </h2>
          <p className="text-support-gray text-lg max-w-2xl mx-auto leading-relaxed">
            Expert coaching designed to help you move better, train harder, and achieve lasting results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="service-card group relative bg-white/[0.03] backdrop-blur-sm border border-white/5 rounded-2xl p-8 transition-all duration-500 hover:bg-white/[0.06] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(193,18,31,0.15)]"
            >
              {/* Red Glow Effect on Hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent-metallic/10 to-transparent pointer-events-none" />

              {/* Icon */}
              <div className="relative mb-6 text-accent-metallic transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                {service.icon}
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-xl font-semibold text-primary-white mb-3 group-hover:text-accent-metallic/90 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-support-gray text-sm leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent-metallic/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}