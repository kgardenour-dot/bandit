'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

interface App {
  name: string;
  tagline: string;
  lead?: string;
  description: string;
  color: string;
  accentColor: string;
  logo: string;
  logoWidth?: number;
  logoHeight?: number;
  logoClassName?: string;
  link?: string;
  buttonText: string;
  isExternal?: boolean;
}

const apps: App[] = [
  {
    name: 'FitLinks',
    tagline: 'Your workout library, organized',
    description: 'FitLinks makes it easy to save and organize all your favorite workout videos, exercise tutorials, and fitness resources from across the web. No more losing track of that perfect yoga flow or strength training routine. Create custom collections, tag your links, and access your complete fitness library whenever you need it. Whether you\'re building a home gym routine or exploring new exercises, FitLinks keeps everything you need in one organized place.',
    color: 'bg-gradient-to-br from-[#0B1220] via-[#12263f] to-[#1a3a78]',
    accentColor: 'border-transparent hover:border-[#5eead4]',
    logo: '/logos/fitlinks-icon.png',
    logoWidth: 1024,
    logoHeight: 1024,
    logoClassName: 'h-20 w-20 md:h-24 md:w-24 rounded-[22%] shadow-lg ring-1 ring-white/15',
    link: 'https://fitlinks.app',
    buttonText: 'Learn More',
    isExternal: true
  },
  {
    name: 'ChefLinks',
    tagline: 'Save it. Savor it.',
    lead: 'Your favorite recipes. One deliciously organized place.',
    description: 'ChefLinks brings your culinary inspiration together in one easy-to-use app. Save recipes from Instagram, TikTok, YouTube, blogs, and websites, organize them into personalized collections, and spend less time searching and more time cooking.',
    color: 'bg-gradient-to-br from-[#241614] via-[#4A2822] to-[#7A3E32]',
    accentColor: 'border-transparent hover:border-[#F0502F]',
    logo: '/logos/cheflinks-icon.png',
    logoWidth: 1024,
    logoHeight: 1024,
    logoClassName: 'h-20 w-20 md:h-24 md:w-24 rounded-[22%] shadow-lg ring-1 ring-white/15',
    buttonText: 'Coming Soon'
  },
  {
    name: 'Rigged',
    tagline: 'Built for the pursuit.',
    lead: 'Your gear. Your adventures. Your legacy.',
    description: 'Rigged is the ultimate outdoor companion for anglers and hunters. Organize your gear, build custom setups, plan your adventures, track your achievements, and preserve the memories that make every pursuit worthwhile.',
    color: 'bg-gradient-to-br from-[#081311] via-[#0E1A18] to-[#1E3B34]',
    accentColor: 'border-transparent hover:border-[#E75D20]',
    logo: '/logos/rigged-logo.png',
    logoWidth: 960,
    logoHeight: 448,
    buttonText: 'Coming Soon'
  }
];

function AppCard({ app, index }: { app: App; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group h-full"
    >
      <div className={`relative overflow-hidden rounded-3xl ${app.color} p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-4 ${app.accentColor} h-full flex flex-col`}>
        {/* Logo */}
        <motion.div
          className="mb-6 inline-block"
          whileHover={{ scale: 1.05, rotate: [0, -2, 2, -2, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={app.logo}
            alt={`${app.name} logo`}
            width={app.logoWidth ?? 200}
            height={app.logoHeight ?? 80}
            className={app.logoClassName ?? 'h-16 md:h-20 w-auto drop-shadow-lg'}
          />
        </motion.div>

        {/* Content */}
        <div className="flex-grow">
          <h3 className="text-4xl font-bold text-white mb-3 tracking-tight">
            {app.name}
          </h3>
          <p className="text-xl text-white/90 font-medium mb-4 italic">
            {app.tagline}
          </p>
          {app.lead && (
            <p className="text-lg text-white font-medium mb-4">
              {app.lead}
            </p>
          )}
          <p className="text-white/80 text-lg leading-relaxed mb-6">
            {app.description}
          </p>
        </div>

        {/* Button */}
        {app.link ? (
          <motion.a
            href={app.link}
            {...(app.isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full font-medium transition-all duration-300 border-2 border-white/30 hover:border-white/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {app.buttonText}
            {app.isExternal && (
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            )}
          </motion.a>
        ) : (
          <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full font-medium border-2 border-white/30">
            {app.buttonText}
          </span>
        )}

        {/* Decorative element */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
      </div>
    </motion.div>
  );
}

export default function AppShowcase() {
  return (
    <section id="apps" className="py-20 md:py-32 bg-off-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-taupe/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-slate mb-4 tracking-tight">
            Our Apps
          </h2>
          <p className="text-xl text-taupe max-w-2xl mx-auto">
            A family of creative apps, each with its own personality and purpose.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 auto-rows-fr">
          {apps.map((app, index) => (
            <AppCard key={app.name} app={app} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

