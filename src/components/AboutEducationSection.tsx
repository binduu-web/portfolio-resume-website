import { motion } from 'motion/react';
import { GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export default function AboutEducationSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* About Me */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-medium tracking-wider uppercase text-violet-300">
              01 / About Me
            </p>
            <h2 className="headline-balance mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Bridging machine learning curiosity with dependable engineering
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-300">
              {PORTFOLIO_OWNER.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-violet-300">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>Education</span>
                </div>
                <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-medium text-violet-200">
                  {PORTFOLIO_OWNER.education.status}
                </span>
              </div>

              <h3 className="headline-balance mt-5 font-display text-xl font-semibold text-white sm:text-2xl">
                {PORTFOLIO_OWNER.education.degree}
              </h3>

              <p className="mt-2.5 text-sm font-medium text-slate-200">
                {PORTFOLIO_OWNER.education.institution}
              </p>

              <div className="mt-7 border-t border-slate-200/10 pt-6">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-slate-400">
                  <BookOpen className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  <span>Primary Areas of Study</span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PORTFOLIO_OWNER.education.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/10 bg-[#060914]/50 px-3.5 py-2.5 text-sm leading-snug text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
