'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GoBackButton from './GoBackButton';
import PremiumHero from './PremiumHero';
import { Service } from '@/data/services';

gsap.registerPlugin(ScrollTrigger);

interface ServiceContentProps {
  service: Service;
}

export default function ServiceContent({ service }: ServiceContentProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Animate each content block on scroll
    const blocks = section.querySelectorAll('.content-block');

    blocks.forEach((block, index) => {
      const isEven = index % 2 === 0;

      gsap.fromTo(
        block,
        {
          opacity: 0,
          x: isEven ? -60 : 60,
          y: 30,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stagger children items within each block
      const items = block.querySelectorAll('.stagger-item');
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const { content } = service;

  return (
    <section ref={sectionRef} className="relative bg-primary-black">
      <GoBackButton />

      <div className="max-w-6xl mx-auto px-6 py-24 space-y-28">
        {/* Who Is This For */}
        <div className="content-block grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <span className="inline-block text-xs tracking-[0.3em] text-accent-metallic uppercase mb-4">
              Who Is This For
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Perfect For Those Who Want To
              <span className="text-accent-metallic block mt-2">Take It Seriously</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent-metallic to-accent-crimson rounded-full" />
          </div>

          <div className="space-y-4">
            {content.whoIsFor.map((item, i) => (
              <div key={i} className="stagger-item flex items-start gap-4 p-5 bg-white/[0.03] rounded-xl border border-white/5 hover:bg-white/[0.06] transition-colors">
                <div className="w-6 h-6 rounded-full bg-accent-metallic/20 border border-accent-metallic/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-accent-metallic" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-support-gray leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="content-block">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] text-accent-metallic uppercase mb-4 block">
              What You Get
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Key <span className="text-accent-metallic">Benefits</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.benefits.map((benefit, i) => (
              <div
                key={i}
                className="stagger-item group relative p-8 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-accent-metallic/30 transition-all duration-500 hover:bg-white/[0.05] hover:shadow-[0_0_40px_rgba(193,18,31,0.1)]"
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-metallic/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <span className="text-4xl font-bold text-accent-metallic/20 mb-4 block">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <p className="text-white font-medium leading-relaxed">{benefit}</p>

                <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-accent-metallic/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 text-accent-metallic" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="content-block">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] text-accent-metallic uppercase mb-4 block">
              How It Works
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Your <span className="text-accent-metallic">Journey</span> With Us
            </h2>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-metallic/50 via-accent-metallic/20 to-transparent -translate-x-1/2" />

            <div className="space-y-8 md:space-y-14">
              {content.process.map((step, i) => (
                <div key={i} className="stagger-item relative">
                  {/* Mobile Layout */}
                  <div className="flex md:hidden items-start gap-5">
                    {/* Step Circle */}
                    <div className="relative flex-shrink-0">
                      <div className="w-9 h-9 rounded-full bg-primary-black border-2 border-accent-metallic flex items-center justify-center shadow-lg shadow-accent-metallic/20">
                        <span className="text-accent-metallic text-xs font-bold">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    {/* Mobile Card */}
                    <div className="flex-1 pt-1">
                      <div className="p-5 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-accent-metallic/20 transition-all duration-300">
                        <h3 className="text-lg font-bold text-white mb-2">
                          {step.step.split(' - ')[1] || step.step}
                        </h3>

                        <p className="text-support-gray text-sm leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden md:flex items-start gap-8">
                    {/* Left Side */}
                    <div className="flex-1 flex justify-end">
                      {i % 2 === 0 && (
                        <div className="w-full max-w-xl">
                          <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-accent-metallic/20 transition-all duration-300">
                            <h3 className="text-xl font-bold text-white mb-3">
                              {step.step.split(' - ')[1] || step.step}
                            </h3>

                            <p className="text-support-gray leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Center Circle */}
                    <div className="relative flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-primary-black border-2 border-accent-metallic flex items-center justify-center shadow-lg shadow-accent-metallic/30">
                        <span className="text-accent-metallic text-sm font-bold">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex-1 flex justify-start">
                      {i % 2 === 1 && (
                        <div className="w-full max-w-xl">
                          <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-accent-metallic/20 transition-all duration-300">
                            <h3 className="text-xl font-bold text-white mb-3">
                              {step.step.split(' - ')[1] || step.step}
                            </h3>

                            <p className="text-support-gray leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expected Results */}
        <div className="content-block">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-charcoal to-primary-graphite p-12 md:p-16">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent-metallic/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <span className="text-xs tracking-[0.3em] text-accent-metallic uppercase mb-4 block">
                What To Expect
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">
                Transformations That <span className="text-accent-metallic">Last</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {content.expectedResults.map((result, i) => (
                  <div key={i} className="stagger-item flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-metallic/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-accent-metallic" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-white font-medium leading-relaxed">{result}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="content-block">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-xs tracking-[0.3em] text-accent-metallic uppercase mb-4 block">
                The Iron Pulse Difference
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                Why <span className="text-accent-metallic">Choose Us</span> For Your Journey
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-accent-metallic to-accent-crimson rounded-full mb-8" />
              <p className="text-support-gray leading-relaxed text-lg">
                We don&apos;t just train you — we transform you. Our comprehensive approach combines expert coaching, premium facilities, and genuine care for your success.
              </p>
            </div>

            <div className="space-y-5">
              {content.whyChooseUs.map((item, i) => (
                <div
                  key={i}
                  className="stagger-item group flex items-start gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-accent-metallic/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-metallic/30 to-accent-crimson/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="text-white leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="content-block">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-metallic/20 via-primary-charcoal to-primary-black p-12 md:p-20 text-center">
            {/* Animated Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-metallic/10 rounded-full blur-3xl animate-pulse-slow" />

            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Ready to <span className="text-accent-metallic">Begin?</span>
              </h2>
              <p className="text-support-gray text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                Your transformation starts with a single step. Book a free consultation today and let&apos;s discuss your goals.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/#contact"
                  className="group relative px-10 py-4 bg-accent-metallic text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(193,18,31,0.5)]"
                >
                  <span className="relative z-10">Book Consultation</span>
                  <div className="absolute inset-0 bg-accent-crimson transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
                <a
                  href="/#programs"
                  className="px-10 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:border-white/60 hover:bg-white/5 transition-all duration-300"
                >
                  View All Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}