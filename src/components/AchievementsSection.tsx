import { motion } from 'motion/react';
import { Award, FolderGit2, Compass } from 'lucide-react';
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
          <p className="text-sm font-medium text-violet-300">
            Achievements &amp; Learning Milestones
          </p>
          <h2 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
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
                className="surface-card flex flex-col justify-between rounded-2xl p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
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

        {/* Clean, honest slot for certifications & future credentials */}
        <div className="mt-8 rounded-2xl border border-slate-200/10 bg-slate-900/40 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Certifications &amp; Additional Credentials
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Verified course certificates and hackathon outcomes can be added directly to{' '}
              <code className="font-mono text-xs text-violet-200">src/data/portfolioData.ts</code>{' '}
              as they are completed.
            </p>
          </div>
          <a
            href="#resume"
            className="mt-4 inline-flex min-h-[40px] items-center text-sm font-medium text-violet-300 whitespace-nowrap shrink-0 transition-colors hover:text-violet-200 sm:mt-0"
          >
            View Resume Overview &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
