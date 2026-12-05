import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';
import { UserCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-b border-editorial px-4 sm:px-8 py-12 md:py-16 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-[#D97736]">
            <UserCheck className="w-4 h-4" />
            <span>About Me</span>
          </div>

          <h2
            id="about-heading"
            className="font-editorial-serif text-3xl sm:text-5xl font-normal tracking-tight text-white leading-tight"
          >
            {ABOUT_DATA.headline}
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed pt-2">
            {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
        >
          {ABOUT_DATA.focusAreas.map((area) => (
            <div
              key={area.label}
              className="p-4 bg-[#1A1A1E] border border-white/10 rounded-sm hover:border-[#D97736]/40 transition-colors"
            >
              <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#D97736] block mb-1">
                {area.label}
              </span>
              <p className="text-sm font-medium text-white/90">{area.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
