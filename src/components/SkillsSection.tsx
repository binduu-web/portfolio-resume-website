import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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

  const getCategoryCount = (category: FilterCategory) =>
    category === 'All'
      ? TECHNICAL_SKILLS.length
      : TECHNICAL_SKILLS.filter((skill) => skill.category === category).length;

  return (
    <section id="skills" className="border-t border-slate-200/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-wider uppercase text-violet-300">
              02 / Technical Skills
            </p>
            <h2 className="headline-balance mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Languages, web technologies, and AI foundations
            </h2>
          </div>

          {/* Interactive segmented filter buttons */}
          <div
            role="group"
            aria-label="Filter technical skills by category"
            className="inline-flex w-fit shrink-0 flex-wrap items-center gap-1 rounded-xl border border-slate-200/12 bg-slate-900/75 p-1 sm:flex-nowrap"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-violet-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-violet-100' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="relative mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => {
              const Icon = SKILL_ICON_MAP[skill.id] || Code2;
              return (
                <motion.article
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="surface-card group flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/15 text-violet-300 transition-colors group-hover:border-violet-400/40 group-hover:bg-violet-500/25">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-slate-200/10 bg-slate-900/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300">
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
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
