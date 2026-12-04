import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Layers, Lock } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="surface-card group flex flex-col overflow-hidden rounded-2xl hover:-translate-y-0.5"
    >
      {/* 4:3 visual thumbnail with fallback */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title} details`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#080c1c] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
      >
        {!imgError ? (
          <>
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0b1024]/90 via-[#0b1024]/25 to-transparent"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#10183c] to-[#080c1c] p-6 text-center">
            <Layers className="h-8 w-8 text-violet-300" aria-hidden="true" />
            <p className="mt-2 font-display text-base font-semibold text-slate-100">
              {project.title}
            </p>
          </div>
        )}

        <span className="absolute top-3.5 left-3.5 rounded-full border border-slate-200/15 bg-[#060914]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-violet-200 backdrop-blur-md">
          {projectNumber}
        </span>

        <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full border border-slate-200/15 bg-[#060914]/80 px-2.5 py-1 text-[11px] font-medium text-slate-100 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
          <span>Inspect</span>
          <ArrowUpRight className="h-3 w-3 text-violet-300" aria-hidden="true" />
        </span>
      </button>

      {/* Card content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-xs font-medium text-violet-300">{project.context}</p>
          <h3 className="headline-balance mt-2 font-display text-2xl font-semibold text-white">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {project.summary}
          </p>

          <div className="mt-5 border-t border-slate-200/10 pt-4">
            <p className="text-[11px] font-medium tracking-wide uppercase text-slate-400">
              Tech Stack
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label={`Technologies used in ${project.title}`}>
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-slate-200/10 bg-[#060914]/65 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/10 pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-violet-600/95 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <span>Project Overview</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200/15 px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(project)}
              title="Source code details available upon request"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200/12 bg-slate-900/40 px-3.5 py-2 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              <Lock className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              <span>Code on Request</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="border-t border-slate-200/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider uppercase text-violet-300">
            03 / Selected Projects
          </p>
          <h2 className="headline-balance mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Applied AI, computer vision, and software engineering builds
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Four focused projects spanning healthcare analysis, wildlife identification, sign
            language prediction, and geospatial road resilience.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
