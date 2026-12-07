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
      className="w-full border-b border-editorial px-4 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16 xl:py-20 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* Left Sticky Description Panel */}
        <div className="lg:col-span-4 description-panel space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-[#D97736]">
              <Layers className="w-4 h-4" />
              <span>Project Showcase</span>
            </div>

            <h2
              id="projects-heading"
              className="font-editorial-serif text-3xl sm:text-4xl xl:text-5xl font-normal tracking-tight text-white"
            >
              Featured <span className="text-[#D97736] italic">Projects</span>
            </h2>

            <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
              Full-stack platforms, Angular single-page applications, and interactive frontend systems built from the ground up. Select any project card to inspect its architecture and implementation details.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-white/10">
            <span className="text-[11px] font-mono-code uppercase tracking-wider text-white/45 block">
              Quick Inspect
            </span>
            <div className="flex flex-col gap-2">
              {PROJECTS_DATA.map((p) => (
                <div key={p.id} className="flex items-stretch gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(p)}
                    className="flex-1 text-left px-3 py-2 bg-[#1A1A1E] hover:border-[#D97736] border border-white/10 rounded-sm flex items-center justify-between text-xs transition-colors cursor-pointer group"
                  >
                    <span className="font-semibold text-white group-hover:text-[#D97736] transition-colors">
                      {p.number} · {p.title}
                    </span>
                    <span className="text-[11px] font-mono-code text-white/45">
                      {p.year}
                    </span>
                  </button>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${p.title} GitHub repository`}
                      title={`Open ${p.title} GitHub repository`}
                      className="px-2.5 bg-[#1A1A1E] hover:bg-[#D97736] hover:text-black hover:border-[#D97736] text-white/75 border border-white/10 rounded-sm flex items-center justify-center transition-colors shrink-0"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <a
            href={HERO_DATA.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A1A1E] border border-white/15 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#D97736] hover:border-[#D97736] hover:text-black transition-colors rounded-sm"
          >
            <FolderGit2 className="w-4 h-4" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Right Scrollable Project Cards */}
        <div className="lg:col-span-8 content-panel space-y-6">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              data-radar-zone="project"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group bg-[#1A1A1E] border border-white/10 rounded-sm overflow-hidden hover:border-[#D97736]/60 transition-colors grid grid-cols-1 md:grid-cols-12"
            >
              {/* Interactive Preview Trigger */}
              <button
                type="button"
                data-radar-preview="true"
                onClick={() => onSelectProject(project)}
                aria-label={`Open project details for ${project.title}`}
                className="md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[250px] block text-left border-b md:border-b-0 md:border-r border-white/10 cursor-pointer focus-visible:outline-offset-[-2px]"
              >
                <ProjectPreviewGraphic project={project} compact />
              </button>

              {/* Card Details */}
              <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono-code text-[#D97736] uppercase tracking-wider block">
                        Project {project.number} · {project.category}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5 group-hover:text-[#D97736] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-white/60 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Short description */}
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {project.shortDescription}
                  </p>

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

                {/* Tech Stack & Action Footer */}
                <div className="space-y-4 pt-2">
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

                  <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="flex-1 py-2.5 px-4 bg-[#141416] hover:bg-[#D97736] text-white hover:text-black border border-white/15 hover:border-[#D97736] text-xs font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>View Architecture &amp; Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`View ${project.title} GitHub repository`}
                        className="py-2.5 px-4 bg-[#141416] hover:bg-white hover:text-black text-white/85 border border-white/15 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                      >
                        <FolderGit2 className="w-3.5 h-3.5 text-[#D97736]" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
