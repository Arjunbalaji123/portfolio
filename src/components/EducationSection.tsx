import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="w-full border-b border-editorial px-4 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16 xl:py-20 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* Left Sticky Description Panel */}
        <div className="lg:col-span-4 description-panel space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-[#D97736]">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>

          <h2
            id="education-heading"
            className="font-editorial-serif text-3xl sm:text-4xl xl:text-5xl font-normal tracking-tight text-white"
          >
            Education <span className="text-[#D97736] italic">Timeline</span>
          </h2>

          <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
            Formal computer science and software systems education grounding my software engineering work.
          </p>
        </div>

        {/* Right Scrollable Academic Timeline */}
        <div className="lg:col-span-8 content-panel relative pl-6 sm:pl-8 border-l border-white/15 space-y-6">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="relative p-5 sm:p-6 bg-[#1A1A1E] border border-white/10 rounded-sm hover:border-[#D97736]/45 transition-colors"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full bg-[#D97736] ring-4 ring-[#141416]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-[11px] font-mono-code uppercase tracking-wider text-white/50 block">
                    {edu.period}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">{edu.degree}</h3>
                </div>

                <span className="self-start sm:self-auto px-3 py-1 bg-[#D97736]/15 border border-[#D97736]/40 text-[#D97736] text-xs font-mono-code font-bold rounded-sm">
                  {edu.scoreLabel}
                </span>
              </div>

              <p className="text-sm font-semibold text-white/85">{edu.institution}</p>
              <p className="text-xs sm:text-sm text-white/60 mt-2 leading-relaxed">{edu.summary}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
