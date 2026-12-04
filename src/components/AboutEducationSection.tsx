import { motion } from 'motion/react';
import { GraduationCap, BookOpen } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export default function AboutEducationSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* About Me */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-medium text-violet-300">About Me</p>
            <h2 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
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
            <div className="surface-card rounded-2xl p-8">
              <div className="flex items-center gap-3 text-sm font-medium text-violet-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <span>Education</span>
              </div>

              <h3 className="headline-balance mt-4 font-display text-2xl font-semibold text-white">
                {PORTFOLIO_OWNER.education.degree}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                <span className="font-medium text-slate-100">
                  {PORTFOLIO_OWNER.education.institution}
                </span>
                <span aria-hidden="true" className="text-slate-500">
                  &middot;
                </span>
                <span>{PORTFOLIO_OWNER.education.status}</span>
              </div>

              <div className="mt-8 border-t border-slate-200/10 pt-6">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <BookOpen className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  <span>Primary Areas of Study</span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PORTFOLIO_OWNER.education.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="text-sm leading-snug text-slate-300"
                    >
                      {area}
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
