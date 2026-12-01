
import type { ReactNode } from 'react';
import type { StaticImageData } from 'next/image';

import serviceImage1 from "../assets/services/1.jpg";
import serviceImage2 from "../assets/services/2.jpg";
import serviceImage3 from "../assets/services/3.jpg";
import serviceImage4 from "../assets/services/4.jpg";

export interface ServiceContent {
  whoIsFor: string[];
  benefits: string[];
  process: { step: string; description: string }[];
  expectedResults: string[];
  whyChooseUs: string[];
}

export interface Service {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  icon: ReactNode;
  heroImage: StaticImageData;
  content: ServiceContent;
}

export const services: Service[] = [
  {
    slug: 'personal-training',
    title: 'Personal Training',
    subtitle: 'Your Goals. Your Coach. Your Results.',
    shortDescription: 'One-on-one coaching tailored to your body and goals.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    heroImage: serviceImage1,
    content: {
      whoIsFor: [
        'Individuals seeking personalized fitness guidance',
        'Beginners who need proper form and technique instruction',
        'People with specific fitness goals (muscle gain, weight loss, athletic performance)',
        'Those who have struggled with generic workout plans',
        'Anyone wanting accountability and customized programming',
      ],
      benefits: [
        'Customized workout programming based on your unique goals',
        'Real-time feedback on form and technique to prevent injuries',
        'Accelerated results through optimized training methods',
        'Personalized nutrition guidance integrated with your training',
        'Flexible scheduling that adapts to your lifestyle',
        'Continuous progress tracking and program adjustments',
      ],
      process: [
        { step: '01 - Assessment', description: 'We begin with a comprehensive fitness assessment including movement patterns, strength baseline, cardiovascular fitness, and body composition analysis.' },
        { step: '02 - Goal Setting', description: 'Together we define clear, measurable goals and create a realistic timeline for achievement based on your current fitness level and lifestyle.' },
        { step: '03 - Custom Programming', description: 'Your coach designs a personalized training program that evolves weekly based on your progress, recovery, and feedback.' },
        { step: '04 - Training Sessions', description: 'Each session is conducted with precision, focusing on proper form, optimal intensity, and progressive overload for continuous improvement.' },
        { step: '05 - Review & Evolve', description: 'Monthly comprehensive reviews ensure your program stays aligned with your goals, making adjustments as you progress.' },
      ],
      expectedResults: [
        'Visible strength improvements within 4-6 weeks',
        'Increased muscle mass and improved body composition',
        'Enhanced cardiovascular endurance and stamina',
        'Better movement quality and reduced pain',
        'Improved confidence and mental clarity',
        'Sustainable fitness habits that last a lifetime',
      ],
      whyChooseUs: [
        'Certified coaches with 5+ years of hands-on experience',
        'Science-backed training methodologies proven effective',
        'State-of-the-art equipment and dedicated training spaces',
        'Holistic approach addressing nutrition, recovery, and mindset',
        'Proven track record with 500+ successful transformations',
        'Ongoing support between sessions via app and messaging',
      ],
    },
  },
  {
    slug: 'strength-programs',
    title: 'Strength Programs',
    subtitle: 'Build Power. Build Legacy.',
    shortDescription: 'Structured performance training for real progress.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    heroImage: serviceImage2,
    content: {
      whoIsFor: [
        'Athletes looking to improve performance in their sport',
        'Fitness enthusiasts wanting to get stronger and more powerful',
        'Individuals who want to build serious muscle mass',
        'People tired of random workouts with no clear progression',
        'Those preparing for strength competitions or events',
      ],
      benefits: [
        'Progressive overload programming for continuous strength gains',
        'Advanced periodization to prevent plateaus and overtraining',
        'Specialized lifting techniques (powerlifting, Olympic lifting foundations)',
        'Comprehensive mobility work to support heavy training',
        'Recovery protocols optimized for strength adaptation',
        'Team environment with competitive spirit and camaraderie',
      ],
      process: [
        { step: '01 - Strength Assessment', description: 'We test your current maxes on key lifts (squat, deadlift, bench) and assess your movement quality to establish a baseline.' },
        { step: '02 - Program Design', description: 'Based on your assessment, we create a periodized program that systematically builds strength through progressive loading phases.' },
        { step: '03 - Technique Mastery', description: 'Our coaches teach proper lifting mechanics for all major movements, ensuring safety and maximum efficiency in every rep.' },
        { step: '04 - Progressive Training', description: 'Follow a structured mesocycle that increases intensity methodically while managing fatigue and recovery properly.' },
        { step: '05 - Testing & Celebration', description: 'Regular testing phases allow you to see your gains in real numbers, celebrating PRs and new achievements along the way.' },
      ],
      expectedResults: [
        '25-40% increase in major lift maxes within 6 months',
        'Significantly improved power output for athletic performance',
        'Denser, more functional muscle mass',
        'Better joint health and movement efficiency',
        'Mental toughness and discipline that transfers to life',
        'Community of supportive training partners',
      ],
      whyChooseUs: [
        'Powerlifting and strength coaching certifications',
        'Specialized strength equipment including competition-grade barbells',
        'Structured programs with clear progression pathways',
        'Expert coaching on Olympic lifting derivatives',
        'Recovery facility with sauna and cold plunge options',
        'Regular strength testing and achievement recognition',
      ],
    },
  },
  {
    slug: 'weight-loss',
    title: 'Weight Loss Coaching',
    subtitle: 'Transform. Sustain. Thrive.',
    shortDescription: 'Science-backed fat loss programs with accountability.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    heroImage: serviceImage3,
    content: {
      whoIsFor: [
        'Individuals struggling to lose weight despite multiple attempts',
        'Those who find it hard to stick to restrictive diets',
        'People looking for sustainable fat loss without extreme measures',
        'Anyone wanting to improve their body composition and health markers',
        'Those who need accountability and structured guidance',
      ],
      benefits: [
        'Metabolic assessment to understand your unique calorie needs',
        'Flexible nutrition strategies that fit your lifestyle, not the other way around',
        'Resistance training to preserve muscle while burning fat',
        'Cardio programming optimized for fat oxidation',
        'Behavioral coaching for long-term habit formation',
        'Regular body composition tracking beyond just the scale',
      ],
      process: [
        { step: '01 - Metabolic Analysis', description: 'We assess your metabolic rate, hormone profile, and health markers to understand what truly drives your weight.' },
        { step: '02 - Personalized Strategy', description: 'No one-size-fits-all here. Your plan is built around your preferences, schedule, and food likes/dislikes for maximum adherence.' },
        { step: '03 - Nutrition Education', description: 'Learn the fundamentals of nutrition without fads or gimmicks. Understand portions, macro balance, and meal timing for results.' },
        { step: '04 - Strategic Training', description: 'Training is designed to maximize calorie burn, preserve hard-earned muscle, and improve metabolic health simultaneously.' },
        { step: '05 - Ongoing Support', description: 'Weekly check-ins, daily accountability, and constant adjustments keep you on track through challenges and plateaus.' },
      ],
      expectedResults: [
        'Sustainable fat loss of 1-2 lbs per week',
        'Noticeable body composition changes in 4-6 weeks',
        'Improved energy levels and sleep quality',
        'Better blood work and health markers within 3 months',
        'Sustainable habits that don\'t feel like a diet',
        'Confidence boost and improved self-image',
      ],
      whyChooseUs: [
        'Registered dietitians and certified nutrition coaches on staff',
        'Real food focus — no meal replacements or extreme restriction',
        'Personal training integrated with nutrition for holistic results',
        'Advanced body composition analysis (inBody scanning)',
        'Behavioral coaching for relationship with food and body',
        '12-week transformation program with guarantees',
      ],
    },
  },
  {
    slug: 'nutrition-planning',
    title: 'Nutrition Planning',
    subtitle: 'Fuel Performance. Fuel Life.',
    shortDescription: 'Custom nutrition guidance for sustainable transformation.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    heroImage: serviceImage4,
    content: {
      whoIsFor: [
        'Athletes seeking to optimize performance through nutrition',
        'Individuals wanting to build sustainable eating habits',
        'People struggling with yo-yo dieting and food guilt',
        'Those preparing for events, competitions, or photo shoots',
        'Anyone wanting to understand how food impacts their body and performance',
      ],
      benefits: [
        'Macronutrient calculation based on your specific goals and activity level',
        'Meal planning that works with your schedule and food preferences',
        'Flexible dieting approach that allows for treats without guilt',
        'Supplement recommendations backed by science, not marketing',
        'Pre/post workout nutrition timing for optimal recovery',
        'Mindset work to develop a healthy relationship with food',
      ],
      process: [
        { step: '01 - Nutrition Assessment', description: 'We analyze your current eating patterns, food preferences, allergies, budget, and lifestyle to build a realistic plan.' },
        { step: '02 - Goal Calibration', description: 'Whether performance, aesthetics, or health — we set targets that are challenging yet achievable and timeline-driven.' },
        { step: '03 - Custom Meal Plans', description: 'Receive personalized meal plans with recipes and portion guides, or opt for flexible macro targets if you prefer eating intuitively.' },
        { step: '04 - Education & Tools', description: 'Learn about nutrient timing, meal prep strategies, healthy shopping lists, and how to eat out without derailing progress.' },
        { step: '05 - Monitoring & Adjustments', description: 'Track progress through photos, measurements, and energy levels. Make data-driven adjustments every 2-3 weeks.' },
      ],
      expectedResults: [
        'Clear understanding of your personal nutritional needs',
        'Improved energy and reduced afternoon slumps',
        'Better digestion and gut health within weeks',
        'Visible physique changes within 4-8 weeks',
        'Knowledge to maintain results independently long-term',
        'Freedom from food anxiety and diet culture',
      ],
      whyChooseUs: [
        'Registered dietitians with sports nutrition certifications',
        'Evidence-based approach, no fad diets or magic pills',
        'Personalized for your taste, budget, and cooking skill',
        'Integration with our training programs for synergistic results',
        'Meal prep workshops and cooking demos included',
        'Long-term relationship — we teach, not just prescribe',
      ],
    },
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}