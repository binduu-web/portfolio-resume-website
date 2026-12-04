import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Mail, Cpu } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="relative pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-violet-300">
              {PORTFOLIO_OWNER.title}
            </p>

            <h1 className="headline-balance mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PORTFOLIO_OWNER.name}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PORTFOLIO_OWNER.introduction}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-violet-500 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_OWNER.resume.filePath}
                download={PORTFOLIO_OWNER.resume.fileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200/20 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-violet-400/50 hover:bg-slate-800/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 px-3 py-3 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 rounded-lg"
              >
                <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Architectural visual */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-72 overflow-hidden rounded-2xl border border-slate-200/15 bg-[#0b1024] sm:h-96 lg:h-full lg:min-h-[380px]">
              {!imgError ? (
                <>
                  <img
                    src={PORTFOLIO_OWNER.heroImage}
                    alt={PORTFOLIO_OWNER.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060914]/85 via-[#060914]/20 to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0e1535] via-[#13173d] to-[#080c1c] p-8 text-center">
                  <Cpu className="h-10 w-10 text-violet-300" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-slate-100">
                    AI &amp; ML Engineering
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Software &middot; Computer Vision &middot; Geospatial Analysis
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-medium tracking-wide text-violet-200/90">
                  REVA University &middot; B.Tech CSE (AI &amp; ML)
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  Building Intelligent Systems &amp; Modern Web Software
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width academic & project summary strip */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-y border-slate-200/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-400">University</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-100">
              REVA University
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Program</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-100">
              B.Tech CSE (AI &amp; ML)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Academic Standing</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-100">
              Second Year Undergraduate
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Featured Builds</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-100 tabular-nums">
              4 Core AI &amp; Software Projects
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
