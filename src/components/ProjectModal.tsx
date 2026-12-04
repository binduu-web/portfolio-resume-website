import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Github, ExternalLink, Layers, CheckCircle2, Mail } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060f]/85 p-3 sm:p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200/15 bg-[#0b1024] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky close action bar for reliable mobile reachability */}
            <div className="sticky top-0 z-20 flex justify-end p-3 sm:p-4 pointer-events-none">
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/20 bg-[#060914]/90 text-slate-200 shadow-lg backdrop-blur-md transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="-mt-16 sm:-mt-[72px] relative aspect-[4/3] w-full overflow-hidden bg-[#080c1c]">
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
                    <li key={index} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200/10 pt-5">
                <h4 className="text-sm font-semibold text-white">Technologies</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-slate-200/12 bg-[#060914]/75 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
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
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-200">
                        <Github className="h-4 w-4 text-violet-300" aria-hidden="true" />
                        <span>{project.githubPlaceholderLabel}</span>
                      </span>
                      <span className="text-xs text-slate-400">
                        Reach out to request a walkthrough or repository access.
                      </span>
                    </div>
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/15 px-3.5 py-1.5 text-xs font-medium text-violet-200 transition-colors hover:bg-violet-500/25 hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Request Access</span>
                    </a>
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
