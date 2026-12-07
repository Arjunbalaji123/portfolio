import React, { useRef } from 'react';
import type { Project } from '../types';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';
import {
  X,
  Calendar,
  Tag,
  CheckCircle2,
  Code2,
  Layers,
  AlertCircle,
  Lightbulb,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectPreviewGraphic } from './ProjectPreviewGraphic';
import { HERO_DATA } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenContact,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useModalFocusTrap(Boolean(project), modalRef);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#141416] text-[#F0F0F2] border border-white/15 shadow-2xl p-5 sm:p-8 md:p-10 rounded-sm"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky top-0 float-right p-2 bg-[#1A1A1E] text-white hover:bg-[#D97736] hover:text-black transition-colors cursor-pointer border border-white/10 rounded-sm z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-2 mb-6 pr-12">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#D97736]">
                <span>Project {project.number}</span>
                <span>·</span>
                <span>{project.category}</span>
              </div>
              <h2
                id="project-modal-title"
                className="font-editorial-serif text-3xl sm:text-5xl font-normal tracking-tight text-white"
              >
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-white/65">{project.subtitle}</p>
            </div>

            {/* Visual Preview / Screenshot */}
            <div className="w-full aspect-[16/9] border border-white/10 rounded-sm overflow-hidden mb-6">
              <ProjectPreviewGraphic project={project} />
            </div>

            {/* Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <Tag className="w-4 h-4 text-[#D97736] shrink-0" />
                <div>
                  <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/45 block">
                    Role
                  </span>
                  <span className="text-sm font-semibold text-white">{project.role}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#D97736] shrink-0" />
                <div>
                  <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/45 block">
                    Timeline
                  </span>
                  <span className="text-sm font-semibold text-white">{project.year}</span>
                </div>
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-2 mb-6">
              <h3 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736]">
                Project Overview
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">{project.overview}</p>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-[#1A1A1E] border border-white/10 rounded-sm space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-white/75">
                  <AlertCircle className="w-4 h-4 text-[#D97736]" />
                  <span>Problem Addressed</span>
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 bg-[#1A1A1E] border border-white/10 rounded-sm space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-white/75">
                  <Lightbulb className="w-4 h-4 text-[#D97736]" />
                  <span>Solution Implemented</span>
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Technical Architecture */}
            <div className="p-5 bg-[#1A1A1E] border border-white/10 rounded-sm mb-6 space-y-3">
              <h3 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736] flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>Technical Architecture</span>
              </h3>
              <ul className="space-y-2">
                {project.architecture.map((layer, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-white/80 leading-relaxed flex items-start gap-2">
                    <span className="text-[#D97736] font-bold">→</span>
                    <span>{layer}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Implemented Features */}
            <div className="p-5 bg-[#1A1A1E] border border-white/10 rounded-sm mb-6 space-y-3">
              <h3 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736] flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                <span>Key Implemented Features</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.implementedFeatures.map((feat, idx) => (
                  <li key={idx} className="text-xs text-white/80 leading-relaxed flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97736] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack */}
            <div className="mb-8">
              <h3 className="text-xs font-mono-code uppercase tracking-wider text-white/50 mb-3">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-[#1A1A1E] border border-white/10 text-xs font-mono-code text-white rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links & Actions */}
            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="px-4 py-2.5 bg-[#1A1A1E] hover:bg-white hover:text-black border border-white/15 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 rounded-sm transition-colors"
                  >
                    <FolderGit2 className="w-4 h-4 text-[#D97736]" />
                    <span>View GitHub Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <a
                    href={HERO_DATA.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="px-4 py-2.5 bg-[#1A1A1E] hover:border-[#D97736] border border-white/15 text-xs font-mono-code text-white/80 hover:text-white inline-flex items-center gap-2 rounded-sm transition-colors"
                    title={project.repositoryNote}
                  >
                    <FolderGit2 className="w-4 h-4 text-[#D97736]" />
                    <span>GitHub Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="px-4 py-2.5 bg-[#1A1A1E] hover:bg-white hover:text-black border border-white/15 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 rounded-sm transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="px-5 py-2.5 bg-[#D97736] hover:bg-[#e38648] text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                Discuss This Project
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
