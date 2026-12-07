import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const categoryIcons: Record<string, React.ReactNode> = {
  languages: <Code2 className="w-5 h-5 text-[#D97736]" />,
  frontend: <Layout className="w-5 h-5 text-[#D97736]" />,
  backend: <Server className="w-5 h-5 text-[#D97736]" />,
  databases: <Database className="w-5 h-5 text-[#D97736]" />,
  tools: <Wrench className="w-5 h-5 text-[#D97736]" />,
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-b border-editorial px-4 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16 xl:py-20 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* Left Sticky Description Panel */}
        <div className="lg:col-span-4 description-panel space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-[#D97736]">
            <Layers className="w-4 h-4" />
            <span>Technical Stack</span>
          </div>

          <h2
            id="skills-heading"
            className="font-editorial-serif text-3xl sm:text-4xl xl:text-5xl font-normal tracking-tight text-white"
          >
            Technical <span className="text-[#D97736] italic">Skills</span>
          </h2>

          <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
            Core languages, frontend frameworks, backend services, relational databases, and developer tooling applied across full-stack software engineering projects.
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat) => (
              <span
                key={cat.id}
                className="px-2.5 py-1 bg-[#1A1A1E] border border-white/10 rounded-sm text-[11px] font-mono-code text-white/75"
              >
                {cat.title}
              </span>
            ))}
          </div>
        </div>

        {/* Right Scrollable Skills Cards */}
        <div className="lg:col-span-8 content-panel grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="p-5 sm:p-6 bg-[#1A1A1E] border border-white/10 rounded-sm hover:border-[#D97736]/45 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-sm bg-[#D97736]/10 border border-[#D97736]/30 flex items-center justify-center shrink-0">
                    {categoryIcons[category.id]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">
                      {category.title}
                    </h3>
                    <p className="text-[11px] text-white/50 mt-0.5">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-3 text-xs"
                    >
                      <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm font-mono-code font-semibold text-white shrink-0">
                        {item.name}
                      </span>
                      <span className="text-white/55 text-right leading-snug pt-1">
                        {item.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
