import { useEffect, useState } from 'react';
import { X, Github, ExternalLink, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060f]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200/15 bg-[#0b1024] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/15 bg-[#060914]/85 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080c1c]">
          {!imgError ? (
            <>
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b1024] via-transparent to-transparent"
              />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0e1535] to-[#080c1c] p-6 text-center">
              <Layers className="h-9 w-9 text-violet-300" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-semibold text-slate-100">
                {project.title}
              </p>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium text-violet-300">{project.context}</p>
          <h3
            id="project-modal-title"
            className="headline-balance mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-slate-300">{project.summary}</p>

          <div className="mt-6 border-t border-slate-200/10 pt-5">
            <h4 className="text-sm font-semibold text-white">Key Highlights</h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
              {project.details.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-slate-200/10 pt-5">
            <h4 className="text-sm font-semibold text-white">Technologies</h4>
            <p className="mt-2 text-sm text-slate-300">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/10 pt-6">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Open GitHub Repository</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-200">
                  <Github className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  <span>GitHub Repository Link Pending</span>
                </span>
                <span className="text-xs text-slate-400">
                  Add your repository URL in <code className="font-mono text-violet-200">src/data/portfolioData.ts</code> when ready to publish.
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200/15 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/70"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
