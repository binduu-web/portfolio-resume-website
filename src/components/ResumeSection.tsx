import { motion } from 'motion/react';
import { Download, FileText, Printer } from 'lucide-react';
import { PORTFOLIO_OWNER, TECHNICAL_SKILLS, PROJECTS } from '../data/portfolioData';

export default function ResumeSection() {
  return (
    <section id="resume" className="border-t border-slate-200/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-2xl p-8 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-sm font-medium text-violet-300">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </div>

              <h2 className="headline-balance mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Curriculum Vitae &amp; Academic Profile
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Download a clean PDF summary of my education at REVA University, core technical
                skills, and AI/ML project work.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={PORTFOLIO_OWNER.resume.filePath}
                  download={PORTFOLIO_OWNER.resume.fileName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-violet-500 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200/20 px-5 py-3 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/50 hover:bg-slate-800/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                >
                  <Printer className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  <span>Print Page</span>
                </button>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                File path: <code className="font-mono text-slate-300">public{PORTFOLIO_OWNER.resume.filePath}</code>{' '}
                (replace this PDF file anytime with your updated copy).
              </p>
            </div>

            {/* Structured summary preview */}
            <div className="border-t border-slate-200/10 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">Candidate</p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {PORTFOLIO_OWNER.name}
                  </p>
                  <p className="text-sm text-slate-300">
                    {PORTFOLIO_OWNER.education.degree} &middot; {PORTFOLIO_OWNER.education.institution}
                  </p>
                </div>

                <div className="border-t border-slate-200/10 pt-4">
                  <p className="text-xs font-medium text-slate-400">Core Stack</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
                  </p>
                </div>

                <div className="border-t border-slate-200/10 pt-4">
                  <p className="text-xs font-medium text-slate-400">Featured Projects</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {PROJECTS.map((p) => p.title).join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
