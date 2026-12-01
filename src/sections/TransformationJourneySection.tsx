'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HoriCards from './horicards';

gsap.registerPlugin(ScrollTrigger);


export default function TransformationJourneySection() {


  return (
    <section
      id="transformations"
      className="relative h-auto min-h-screen bg-[#050505] overflow-hidden"
      aria-label="Transformation Journey"
    >
      {/* Header */}
      <div className="pt-20 pb-12 text-center px-6">
        <p className="text-xs tracking-[0.3em] text-[#C1121F] uppercase mb-4">
          The Process
        </p>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="text-white">Your Transformation </span>
          <span className="text-[#C1121F]">Journey</span>
        </h2>

        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
          From your first step to your strongest version, we guide every phase of your progress.
        </p>
      </div>

      <HoriCards/>

      
    </section>
  );
}