import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';
import { X, Download, Printer, Mail, Phone, ExternalLink } from 'lucide-react';
import {
  HERO_DATA,
  EDUCATION_DATA,
  SKILL_CATEGORIES,
  PROJECTS_DATA,
  ACHIEVEMENTS_DATA,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onDownloadPdf,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useModalFocusTrap(isOpen, modalRef);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#141416] text-[#F0F0F2] border border-white/15 shadow-2xl p-5 sm:p-8 rounded-sm"
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-white/10">
              <div>
                <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#D97736] block">
                  Curriculum Vitae
                </span>
                <h2 id="resume-modal-title" className="text-xl font-bold text-white">
                  Resume Preview
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="px-4 py-2 bg-[#D97736] hover:bg-[#e38648] text-black text-xs font-bold uppercase tracking-wider rounded-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-2 bg-[#1A1A1E] hover:bg-white hover:text-black border border-white/15 text-xs font-bold uppercase tracking-wider rounded-sm hidden sm:flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 bg-[#1A1A1E] hover:bg-[#D97736] hover:text-black border border-white/15 rounded-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet */}
            <div className="bg-[#1A1A1E] border border-white/10 p-5 sm:p-8 rounded-sm space-y-6 text-sm">
              {/* Header */}
              <div className="border-b border-white/10 pb-5 space-y-2">
                <h3 className="font-editorial-serif text-3xl sm:text-4xl font-semibold text-white">
                  {HERO_DATA.name}
                </h3>
                <p className="text-sm font-semibold text-[#D97736]">{HERO_DATA.title}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-white/70 pt-1">
                  <a
                    href={`mailto:${HERO_DATA.email}`}
                    className="inline-flex items-center gap-1 hover:text-[#D97736]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{HERO_DATA.email}</span>
                  </a>
                  <a
                    href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1 hover:text-[#D97736]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{HERO_DATA.phone}</span>
                  </a>
                  <a
                    href={HERO_DATA.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 hover:text-[#D97736]"
                  >
                    <span>github.com/Arjunbalaji123</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={HERO_DATA.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 hover:text-[#D97736]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736]">
                  Summary
                </h4>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {HERO_DATA.introduction}
                </p>
              </div>

              {/* Education */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736]">
                  Education
                </h4>
                <div className="space-y-2">
                  {EDUCATION_DATA.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm"
                    >
                      <div>
                        <span className="font-bold text-white">{edu.degree}</span>
                        <span className="text-white/65"> — {edu.institution}</span>
                      </div>
                      <span className="font-mono-code text-xs text-[#D97736]">
                        {edu.scoreLabel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736]">
                  Technical Skills
                </h4>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-white/80">
                      <strong className="text-white">{cat.title}:</strong>{' '}
                      {cat.items.map((i) => i.name).join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736]">
                  Featured Projects
                </h4>
                {PROJECTS_DATA.map((p) => (
                  <div key={p.id} className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-bold text-white">
                        {p.title} — <span className="font-normal text-white/75">{p.subtitle}</span>
                      </p>
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[#D97736] hover:underline"
                        >
                          <span>GitHub Repo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] font-mono-code text-[#D97736]">
                      {p.technologies.join(' · ')}
                    </p>
                    <ul className="space-y-1 pl-4 list-disc text-xs text-white/75">
                      {p.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#D97736]">
                  Achievements &amp; Recognition
                </h4>
                <ul className="space-y-1.5 text-xs text-white/80">
                  {ACHIEVEMENTS_DATA.map((a) => (
                    <li key={a.id}>
                      <strong className="text-white">{a.title}:</strong> {a.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
