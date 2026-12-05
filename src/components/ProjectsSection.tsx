import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { PROJECTS_DATA, HERO_DATA } from '../data/portfolioData';
import type { Project } from '../types';
import { ProjectPreviewGraphic } from './ProjectPreviewGraphic';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-b border-editorial px-4 sm:px-8 py-12 md:py-16 bg-[#141416]"
    >
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-[#D97736] mb-2">
            <Layers className="w-4 h-4" />
            <span>Project Showcase</span>
          </div>
          <h2
            id="projects-heading"
            className="font-editorial-serif text-3xl sm:text-5xl font-normal tracking-tight text-white"
          >
            Featured <span className="text-[#D97736] italic">Projects</span>
          </h2>
          <p className="text-sm text-white/60 mt-2 max-w-2xl leading-relaxed">
            Full-stack platforms, Angular single-page applications, and interactive frontend systems built from the ground up. Select any project to inspect its architecture and implementation details.
          </p>
        </div>

        <a
          href={HERO_DATA.github}
          target="_blank"
          rel="noreferrer noopener"
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A1A1E] border border-white/15 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#D97736] hover:border-[#D97736] hover:text-black transition-colors rounded-sm"
        >
          <FolderGit2 className="w-4 h-4" />
          <span>GitHub Profile</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* 3 Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PROJECTS_DATA.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="group flex flex-col justify-between bg-[#1A1A1E] border border-white/10 rounded-sm overflow-hidden hover:border-[#D97736]/60 transition-colors"
          >
            {/* Interactive Preview Trigger */}
            <div>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Open project details for ${project.title}`}
                className="w-full aspect-[16/10] block text-left border-b border-white/10 cursor-pointer focus-visible:outline-offset-[-2px]"
              >
                <ProjectPreviewGraphic project={project} compact />
              </button>

              <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono-code text-[#D97736] uppercase tracking-wider block">
                      Project {project.number}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5 group-hover:text-[#D97736] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-white/60 mt-0.5">{project.subtitle}</p>
                  </div>
                </div>

                {/* Short description */}
                <p className="text-xs text-white/75 leading-relaxed">{project.shortDescription}</p>

                {/* Exactly two concise description bullets */}
                <ul className="space-y-2 border-t border-white/10 pt-3">
                  {project.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-xs text-white/70 leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-[#D97736] font-bold mt-0.5" aria-hidden="true">
                        •
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack & Action Footer */}
            <div className="px-5 pb-5 pt-2 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-white/5 border border-white/10 rounded-sm text-[10px] font-mono-code font-medium text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full py-2.5 px-4 bg-[#141416] hover:bg-[#D97736] text-white hover:text-black border border-white/15 hover:border-[#D97736] text-xs font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>View Architecture &amp; Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
