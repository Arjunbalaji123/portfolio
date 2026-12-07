import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Binary,
  Boxes,
  Cpu,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { ENGINEERING_PILLARS } from '../data/portfolioData';
import { audioSynth } from '../engines/audioSynth';

const pillarIcons: Record<string, React.ReactNode> = {
  dsa: <Binary className="w-4 h-4 text-[#D97736]" />,
  'problem-solving': <Workflow className="w-4 h-4 text-[#D97736]" />,
  oop: <Boxes className="w-4 h-4 text-[#D97736]" />,
  dbms: <Database className="w-4 h-4 text-[#D97736]" />,
  'api-dev': <Globe className="w-4 h-4 text-[#D97736]" />,
  auth: <ShieldCheck className="w-4 h-4 text-[#D97736]" />,
  fullstack: <Layers className="w-4 h-4 text-[#D97736]" />,
  architecture: <Cpu className="w-4 h-4 text-[#D97736]" />,
};

export const EngineeringSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(ENGINEERING_PILLARS[0].id);
  const selectedPillar =
    ENGINEERING_PILLARS.find((item) => item.id === selectedId) ?? ENGINEERING_PILLARS[0];

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="w-full border-b border-editorial px-4 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16 xl:py-20 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* Left Sticky Description & Selected Pillar Panel */}
        <div className="lg:col-span-5 description-panel space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-[#D97736]">
              <Cpu className="w-4 h-4" />
              <span>Engineering &amp; Problem Solving</span>
            </div>

            <h2
              id="engineering-heading"
              className="font-editorial-serif text-3xl sm:text-4xl xl:text-5xl font-normal tracking-tight text-white"
            >
              Engineering <span className="text-[#D97736] italic">Mindset</span>
            </h2>

            <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-xl">
              How core computer science fundamentals, backend architecture, and structured problem-solving translate into reliable software applications. Select any card to inspect details below.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[#1A1A1E] border border-white/15 rounded-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-10 h-10 rounded-sm bg-[#D97736]/15 border border-[#D97736]/40 flex items-center justify-center shrink-0">
                {pillarIcons[selectedPillar.id]}
              </div>
              <div>
                <span className="text-[10px] font-mono-code uppercase tracking-widest text-[#D97736] block">
                  {selectedPillar.tag}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {selectedPillar.title}
                </h3>
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-[11px] font-mono-code uppercase tracking-wider text-white/45">
                Engineering Principle
              </h4>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {selectedPillar.summary}
              </p>
            </div>

            <div className="space-y-1.5 p-3.5 bg-[#141416] border border-white/10 rounded-sm">
              <h4 className="text-[11px] font-mono-code uppercase tracking-wider text-[#D97736]">
                Applied in My Work
              </h4>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                {selectedPillar.application}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedPillar.concepts.map((concept) => (
                <span
                  key={concept}
                  className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm text-[11px] font-mono-code text-white/85"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Scrollable Pillar Selector Cards */}
        <div className="lg:col-span-7 content-panel grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const isSelected = pillar.id === selectedId;
            return (
              <motion.button
                key={pillar.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                onClick={() => {
                  setSelectedId(pillar.id);
                  audioSynth.playNavigationTone(idx);
                }}
                aria-pressed={isSelected}
                className={`text-left p-5 rounded-sm border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1D1D22] border-[#D97736] shadow-lg'
                    : 'bg-[#1A1A1E] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-8 h-8 rounded-sm bg-[#D97736]/10 border border-[#D97736]/30 flex items-center justify-center shrink-0">
                    {pillarIcons[pillar.id]}
                  </div>
                  <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/50">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs text-white/65 mt-2 leading-relaxed">{pillar.summary}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
