import { motion } from 'motion/react';
import { Award, FolderGit2, Compass, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';

const CATEGORY_ICON: Record<AchievementItem['category'], LucideIcon> = {
  Hackathon: Award,
  'Technical Project': FolderGit2,
  'Academic & Learning': Compass,
};

export default function AchievementsSection() {
  return (
    <section id="achievements" className="border-t border-slate-200/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider uppercase text-violet-300">
            04 / Achievements &amp; Milestones
          </p>
          <h2 className="headline-balance mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hackathons, technical builds, and academic progress
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            A factual record of my current hackathon work, core technical projects, and ongoing
            undergraduate focus in AI and Machine Learning.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="surface-card group flex flex-col justify-between rounded-2xl p-7 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/15 text-violet-300 transition-colors group-hover:border-violet-400/40 group-hover:bg-violet-500/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-slate-200/10 bg-slate-900/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300 tabular-nums">
                      {item.category} &middot; {item.period}
                    </span>
                  </div>

                  <h3 className="headline-balance mt-5 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-300">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Clean credentials & resume link banner */}
        <div className="mt-8 rounded-2xl border border-slate-200/10 bg-slate-900/45 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Certifications &amp; Additional Credentials
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Academic coursework, hackathon submissions, and verified technical credentials are
              maintained alongside my full resume.
            </p>
          </div>
          <a
            href="#resume"
            className="no-print group mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200 whitespace-nowrap shrink-0 transition-colors hover:bg-violet-500/20 hover:text-white sm:mt-0"
          >
            <span>View Resume Overview</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
