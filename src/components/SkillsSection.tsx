import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Terminal,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Database,
  GitBranch,
  BrainCircuit,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { TECHNICAL_SKILLS, type SkillItem } from '../data/portfolioData';

type FilterCategory = 'All' | SkillItem['category'];

const FILTER_CATEGORIES: FilterCategory[] = ['All', 'Languages', 'Web & Data', 'AI & Tools'];

const SKILL_ICON_MAP: Record<string, LucideIcon> = {
  python: Code2,
  'c-programming': Terminal,
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  react: Atom,
  sql: Database,
  'git-github': GitBranch,
  'ai-ml': BrainCircuit,
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');

  const visibleSkills =
    activeCategory === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="border-t border-slate-200/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-violet-300">Technical Skills</p>
            <h2 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Languages, web technologies, and AI foundations
            </h2>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/12 bg-slate-900/70 p-1"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                    isActive
                      ? 'bg-violet-600 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, idx) => {
            const Icon = SKILL_ICON_MAP[skill.id] || Code2;
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="surface-card flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {skill.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
