import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Mail, Cpu, Check, Sparkles } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    await downloadResumePdf(PORTFOLIO_OWNER.resume.filePath, PORTFOLIO_OWNER.resume.fileName);
    setDownloadState('done');
    window.setTimeout(() => setDownloadState('idle'), 2200);
  };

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
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
              </span>
              <span>{PORTFOLIO_OWNER.education.institution} &middot; {PORTFOLIO_OWNER.education.status}</span>
            </div>

            <p className="mt-5 text-sm font-medium tracking-wide text-violet-300">
              {PORTFOLIO_OWNER.title}
            </p>

            <h1 className="headline-balance mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
              <span className="bg-gradient-to-r from-white via-slate-100 to-violet-200 bg-clip-text text-transparent">
                {PORTFOLIO_OWNER.name}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PORTFOLIO_OWNER.introduction}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg shadow-violet-950/40 transition-all duration-150 hover:bg-violet-500 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PORTFOLIO_OWNER.resume.filePath}
                download={PORTFOLIO_OWNER.resume.fileName}
                onClick={handleDownload}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200/20 bg-slate-900/65 px-5 py-3 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-violet-400/50 hover:bg-slate-800/80 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                {downloadState === 'done' ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Resume Saved</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                    <span>
                      {downloadState === 'downloading' ? 'Downloading...' : 'Download Resume'}
                    </span>
                  </>
                )}
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-200/15 hover:bg-slate-900/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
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
            <div className="group relative h-72 overflow-hidden rounded-2xl border border-slate-200/15 bg-[#0b1024] shadow-2xl shadow-violet-950/25 sm:h-96 lg:h-full lg:min-h-[390px]">
              {!imgError ? (
                <>
                  <img
                    src={PORTFOLIO_OWNER.heroImage}
                    alt={PORTFOLIO_OWNER.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060914]/92 via-[#060914]/25 to-transparent"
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

              <div className="absolute top-4 right-4 hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200/15 bg-[#060914]/75 px-3 py-1 text-[11px] font-mono text-violet-200 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-violet-300" aria-hidden="true" />
                <span>AI &amp; ML Portfolio</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="rounded-xl border border-slate-200/12 bg-[#060914]/70 p-4 backdrop-blur-md">
                  <p className="text-xs font-medium tracking-wide text-violet-300">
                    REVA University &middot; B.Tech CSE (AI &amp; ML)
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    Building Intelligent Systems &amp; Modern Web Software
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width academic & project summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200/10 bg-slate-900/35 p-5 sm:mt-14 sm:gap-6 sm:p-6 lg:grid-cols-4"
        >
          <div className="lg:border-r lg:border-slate-200/10 lg:pr-4">
            <p className="text-xs font-medium text-slate-400">University</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100 sm:text-base">
              REVA University
            </p>
          </div>
          <div className="lg:border-r lg:border-slate-200/10 lg:pr-4">
            <p className="text-xs font-medium text-slate-400">Program</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100 sm:text-base">
              B.Tech CSE (AI &amp; ML)
            </p>
          </div>
          <div className="lg:border-r lg:border-slate-200/10 lg:pr-4">
            <p className="text-xs font-medium text-slate-400">Academic Standing</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100 sm:text-base">
              Second Year Undergraduate
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Featured Builds</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100 tabular-nums sm:text-base">
              4 Core AI &amp; Software Projects
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
