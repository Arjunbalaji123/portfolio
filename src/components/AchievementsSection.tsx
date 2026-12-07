import React from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, Shield, Sparkles, Target, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

const achievementIcons: Record<string, React.ReactNode> = {
  sih: <Sparkles className="w-5 h-5 text-[#D97736]" />,
  edutunter: <Trophy className="w-5 h-5 text-[#D97736]" />,
  innovatex: <Award className="w-5 h-5 text-[#D97736]" />,
  ncc: <Shield className="w-5 h-5 text-[#D97736]" />,
  badminton: <Medal className="w-5 h-5 text-[#D97736]" />,
  cricket: <Target className="w-5 h-5 text-[#D97736]" />,
};

export const AchievementsSection: React.FC = () => {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="w-full border-b border-editorial px-4 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16 xl:py-20 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* Left Sticky Description Panel */}
        <div className="lg:col-span-4 description-panel space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-[#D97736]">
            <Trophy className="w-4 h-4" />
            <span>Recognition</span>
          </div>

          <h2
            id="achievements-heading"
            className="font-editorial-serif text-3xl sm:text-4xl xl:text-5xl font-normal tracking-tight text-white"
          >
            Achievements &amp; <span className="text-[#D97736] italic">Recognition</span>
          </h2>

          <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
            Competitive national hackathon milestones, NCC leadership credentials, and district-level and collegiate athletics.
          </p>
        </div>

        {/* Right Scrollable Achievements Grid */}
        <div className="lg:col-span-8 content-panel grid grid-cols-1 md:grid-cols-2 gap-5">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="p-6 bg-[#1A1A1E] border border-white/10 rounded-sm hover:border-[#D97736]/50 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-[#D97736]/10 border border-[#D97736]/30 flex items-center justify-center shrink-0 mt-0.5">
                    {achievementIcons[item.id]}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/45 block">
                      {item.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <span className="px-2.5 py-1 bg-[#D97736]/15 border border-[#D97736]/40 text-[#D97736] text-[10px] font-mono-code font-semibold uppercase tracking-wider rounded-sm shrink-0">
                  {item.highlight}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 pt-3">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
