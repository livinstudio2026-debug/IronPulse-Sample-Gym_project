'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { waLink } from '@/config/site';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { text: 'Free fitness consultation', icon: 'check' },
  { text: 'Custom training plan', icon: 'check' },
  { text: 'Nutrition guidance', icon: 'check' },
  { text: '7-day free trial', icon: 'check' },
];

const fitnessGoals = [
  'Weight Loss',
  'Muscle Gain',
  'Strength',
  'General Fitness',
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  goal: string;
  message: string;
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [demoWaUrl, setDemoWaUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    goal: '',
    message: '',
  });

  useEffect(() => {
    const section = sectionRef.current;
    const form = formRef.current;

    if (!section || !form) return;

    // Animate left content
    gsap.fromTo(
      section.querySelectorAll('.content-animate'),
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Animate form fields
    gsap.fromTo(
      form.querySelectorAll('.field-animate'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: form,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      // Demo mode (no mail service connected): offer to hand the details over on WhatsApp instead.
      if (data.demo) {
        const lines = [
          'I just tried the Iron Pulse demo contact form.',
          `Name: ${formData.name}`,
          formData.phone ? `Phone: ${formData.phone}` : '',
          `Email: ${formData.email}`,
          `Goal: ${formData.goal}`,
          formData.message ? `Message: ${formData.message}` : '',
        ].filter(Boolean);
        setDemoWaUrl(waLink(lines.join('\n')));
      }
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', goal: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 md:py-32 bg-[#050505] overflow-hidden"
      aria-label="Contact Iron Pulse Fitness"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C1121F]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#C1121F]/3 rounded-full blur-2xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Content */}
          <div className="lg:pt-8">
            <p className="content-animate text-xs tracking-[0.3em] text-[#C1121F] uppercase mb-4">
              Start Today
            </p>

            <h2 className="content-animate text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Begin Your
              <br />
              <span className="text-[#C1121F]">Transformation</span>
            </h2>

            <p className="content-animate text-gray-400 text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Tell us your goals and our coaches will create a plan built specifically for you.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="content-animate flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-[#C1121F]/20 border border-[#C1121F]/40 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-[#C1121F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-300">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div>
            {submitted ? (
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 text-center">
                <div className="w-16 h-16 bg-[#C1121F]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[#C1121F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Your journey starts now.</h3>
                {demoWaUrl ? (
                  <>
                    <p className="text-gray-400 mb-6">
                      This is a demo, so nothing was stored. Tap below to send these details on WhatsApp instead.
                    </p>
                    <a
                      href={demoWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#073b1d] transition-transform duration-200 hover:scale-[1.03]"
                    >
                      Send these details on WhatsApp
                    </a>
                  </>
                ) : (
                  <p className="text-gray-400">Our team will contact you within 24 hours.</p>
                )}
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-10 space-y-5"
              >
                {/* Name */}
                <div className="field-animate">
                  <label htmlFor="name" className="sr-only">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    aria-required="true"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#C1121F]/50 focus:ring-1 focus:ring-[#C1121F]/20 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="field-animate">
                  <label htmlFor="email" className="sr-only">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    aria-required="true"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#C1121F]/50 focus:ring-1 focus:ring-[#C1121F]/20 transition-all duration-300"
                  />
                </div>

                {/* Phone */}
                <div className="field-animate">
                  <label htmlFor="phone" className="sr-only">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    aria-required="false"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#C1121F]/50 focus:ring-1 focus:ring-[#C1121F]/20 transition-all duration-300"
                  />
                </div>

                {/* Goal */}
                <div className="field-animate">
                  <label htmlFor="goal" className="sr-only">Fitness Goal</label>
                  <select
                    id="goal"
                    name="goal"
                    required
                    aria-required="true"
                    autoComplete="off"
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-gray-400 focus:outline-none focus:border-[#C1121F]/50 focus:ring-1 focus:ring-[#C1121F]/20 transition-all duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Fitness Goal</option>
                    {fitnessGoals.map((goal) => (
                      <option key={goal} value={goal}>{goal}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="field-animate">
                  <label htmlFor="message" className="sr-only">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Message (Optional)"
                    aria-required="false"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#C1121F]/50 focus:ring-1 focus:ring-[#C1121F]/20 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-3 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="field-animate w-full bg-[#C1121F] text-white font-semibold py-4 rounded-xl hover:bg-[#8B0000] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(193,18,31,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isLoading ? 'Sending...' : 'Claim Free Trial'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
