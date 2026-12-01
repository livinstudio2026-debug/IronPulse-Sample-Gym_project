'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function GoBackButton() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleGoBack = () => {
    router.push('/#programs');
  };

  return (
    <button
      onClick={handleGoBack}
      className={`
        fixed bottom-8 left-6 z-50
        flex items-center gap-2
        px-5 py-3 rounded-full
        bg-white/5 backdrop-blur-md border border-white/10
        text-white text-sm font-medium
        transition-all duration-500
        hover:bg-white/10 hover:border-white/20 hover:scale-105
        md:bottom-10 md:left-10
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
      aria-label="Go back to programs section"
    >
      {/* Arrow */}
      <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
      </svg>

      {/* Text */}
      <span className="relative overflow-hidden">
        <span className="block transition-transform duration-300 group-hover:-translate-y-full">
          Back
        </span>
        <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
          Back
        </span>
      </span>

      {/* Hover Glow */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-accent-metallic/10 to-transparent pointer-events-none" />
    </button>
  );
}