import { Mail, Linkedin, Github } from 'lucide-react';
import { PORTFOLIO_OWNER, CONTACT_CHANNELS } from '../data/portfolioData';

export default function Footer() {
  const emailChannel = CONTACT_CHANNELS.find((c) => c.id === 'email');
  const linkedinChannel = CONTACT_CHANNELS.find((c) => c.id === 'linkedin');
  const githubChannel = CONTACT_CHANNELS.find((c) => c.id === 'github');

  return (
    <footer className="border-t border-slate-200/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {PORTFOLIO_OWNER.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {PORTFOLIO_OWNER.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#resume" className="hover:text-white transition-colors">
            Resume
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {emailChannel?.href && (
            <a
              href={emailChannel.href}
              aria-label="Email Bindu Shree Y"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}

          <a
            href={linkedinChannel?.href || '#contact'}
            target={linkedinChannel?.href ? '_blank' : undefined}
            rel={linkedinChannel?.href ? 'noopener noreferrer' : undefined}
            aria-label={linkedinChannel?.href ? 'LinkedIn Profile' : 'Configure LinkedIn in Contact section'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={githubChannel?.href || '#contact'}
            target={githubChannel?.href ? '_blank' : undefined}
            rel={githubChannel?.href ? 'noopener noreferrer' : undefined}
            aria-label={githubChannel?.href ? 'GitHub Profile' : 'Configure GitHub in Contact section'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
