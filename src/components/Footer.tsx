import { Mail, Linkedin, Github, ArrowUp } from 'lucide-react';
import { PORTFOLIO_OWNER, CONTACT_CHANNELS } from '../data/portfolioData';

export default function Footer() {
  const emailChannel = CONTACT_CHANNELS.find((c) => c.id === 'email');
  const linkedinChannel = CONTACT_CHANNELS.find((c) => c.id === 'linkedin');
  const githubChannel = CONTACT_CHANNELS.find((c) => c.id === 'github');

  return (
    <footer className="border-t border-slate-200/10 bg-[#050812]/80 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {PORTFOLIO_OWNER.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {PORTFOLIO_OWNER.name}. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300"
        >
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#achievements" className="hover:text-white transition-colors">
            Achievements
          </a>
          <a href="#resume" className="hover:text-white transition-colors">
            Resume
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          {emailChannel?.href && (
            <a
              href={emailChannel.href}
              aria-label="Email Bindu Shree Y"
              title={emailChannel.value}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          <a
            href={linkedinChannel?.href || '#contact'}
            target={linkedinChannel?.href ? '_blank' : undefined}
            rel={linkedinChannel?.href ? 'noopener noreferrer' : undefined}
            aria-label={linkedinChannel?.href ? 'LinkedIn Profile' : 'LinkedIn — connect via Contact section'}
            title={linkedinChannel?.href ? 'LinkedIn' : 'LinkedIn available upon request'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={githubChannel?.href || '#contact'}
            target={githubChannel?.href ? '_blank' : undefined}
            rel={githubChannel?.href ? 'noopener noreferrer' : undefined}
            aria-label={githubChannel?.href ? 'GitHub Profile' : 'GitHub — connect via Contact section'}
            title={githubChannel?.href ? 'GitHub' : 'GitHub available upon request'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            title="Back to top"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-200 transition-colors hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
