import React, { useState } from 'react';
import type { Project } from '../types';
import { ShieldCheck, Search, Compass, Lock, Database, Filter, Sparkles } from 'lucide-react';

interface ProjectPreviewGraphicProps {
  project: Project;
  compact?: boolean;
}

export const ProjectPreviewGraphic: React.FC<ProjectPreviewGraphicProps> = ({
  project,
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-full h-full bg-[#111114] overflow-hidden select-none">
      {/* Lazy-loaded background cover image with graceful fallback */}
      {!imgFailed && (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover opacity-30 group-hover:opacity-45 group-hover:scale-105 transition-all duration-500"
        />
      )}

      {/* Dark editorial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/75 to-[#111114]/40" />

      {/* Product-specific UI Schematic Preview */}
      <div className={`relative z-10 h-full w-full flex flex-col justify-between ${compact ? 'p-3' : 'p-4'}`}>
        {/* Top window bar */}
        <div className="flex items-center justify-between text-[10px] font-mono-code text-white/65 border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#D97736]" />
            <span className="uppercase tracking-wider">{project.title}</span>
          </div>
          <span className="text-white/40">{project.category}</span>
        </div>

        {/* Center Preview Body */}
        {project.previewType === 'dashboard' && (
          <div className="my-auto space-y-2 py-2">
            <div className="flex items-center justify-between bg-[#1A1A1E]/95 border border-white/10 rounded-sm px-3 py-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D97736]" />
                <span className="text-[11px] font-semibold text-white">Verified Skill Registry</span>
              </div>
              <span className="px-2 py-0.5 text-[9px] font-mono-code bg-[#D97736]/20 text-[#D97736] border border-[#D97736]/40 rounded-sm">
                JWT Auth
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#1A1A1E]/90 border border-white/10 rounded-sm p-2">
                <div className="flex items-center gap-1.5 text-[10px] text-white/60 mb-1">
                  <Lock className="w-3 h-3 text-[#D97736]" />
                  <span>REST API</span>
                </div>
                <div className="text-[10px] font-mono-code text-white/90">Express + Node.js</div>
              </div>
              <div className="bg-[#1A1A1E]/90 border border-white/10 rounded-sm p-2">
                <div className="flex items-center gap-1.5 text-[10px] text-white/60 mb-1">
                  <Database className="w-3 h-3 text-[#D97736]" />
                  <span>Relational DB</span>
                </div>
                <div className="text-[10px] font-mono-code text-white/90">PostgreSQL</div>
              </div>
            </div>
          </div>
        )}

        {project.previewType === 'marketplace' && (
          <div className="my-auto space-y-2 py-2">
            <div className="flex items-center justify-between bg-[#1A1A1E]/95 border border-white/10 rounded-sm px-3 py-2">
              <div className="flex items-center gap-2 text-[11px] text-white/80">
                <Search className="w-3.5 h-3.5 text-[#D97736]" />
                <span>Search unused storage...</span>
              </div>
              <span className="flex items-center gap-1 text-[9px] font-mono-code text-[#D97736]">
                <Filter className="w-3 h-3" />
                Signals
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#1A1A1E]/90 border border-white/10 rounded-sm p-2">
                <span className="text-[9px] font-mono-code text-[#D97736] block">Angular Router</span>
                <span className="text-[10px] font-semibold text-white">P2P Space Listings</span>
              </div>
              <div className="bg-[#1A1A1E]/90 border border-white/10 rounded-sm p-2">
                <span className="text-[9px] font-mono-code text-[#D97736] block">Validation</span>
                <span className="text-[10px] font-semibold text-white">Auth + CAPTCHA</span>
              </div>
            </div>
          </div>
        )}

        {project.previewType === 'museum' && (
          <div className="my-auto space-y-2 py-2">
            <div className="bg-[#1A1A1E]/95 border border-white/10 rounded-sm px-3 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D97736]" />
                <span className="text-[11px] font-semibold text-white">Interactive Exhibitions</span>
              </div>
              <Sparkles className="w-3.5 h-3.5 text-[#D97736]" />
            </div>
            <div className="bg-[#1A1A1E]/90 border border-white/10 rounded-sm p-2 space-y-1.5">
              <div className="flex items-center justify-between text-[9px] font-mono-code text-white/60">
                <span>Timeline Navigation</span>
                <span>Favorites · Archive</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-[#D97736] rounded-full" />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Stack Tag */}
        <div className="flex items-center justify-between text-[10px] font-mono-code text-white/50 pt-1">
          <span>{project.role}</span>
          <span>{project.year}</span>
        </div>
      </div>
    </div>
  );
};
