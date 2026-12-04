import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Download, Check } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Resume', href: '#resume', id: 'resume' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const SECTION_IDS = ['home', ...NAV_LINKS.map((link) => link.id)];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 16);

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0);

      const scrollOffset = scrollY + 140;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleResumeDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    await downloadResumePdf(PORTFOLIO_OWNER.resume.filePath, PORTFOLIO_OWNER.resume.fileName);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#060914]/90 backdrop-blur-md border-b border-slate-200/10 shadow-lg shadow-black/20'
          : 'bg-[#060914]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:gap-8">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-slate-50 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-400/35 bg-violet-500/15 font-mono text-xs font-semibold text-violet-200 transition-colors group-hover:border-violet-400/60 group-hover:bg-violet-500/25">
            BS
          </span>
          <span>{PORTFOLIO_OWNER.name}</span>
        </a>

        {/* Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-violet-400 to-indigo-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PORTFOLIO_OWNER.resume.filePath}
            download={PORTFOLIO_OWNER.resume.fileName}
            onClick={handleResumeDownload}
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-sm shadow-violet-950/50 transition-all duration-150 hover:bg-violet-500 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-200" aria-hidden="true" />
                <span>Saved PDF</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </>
            )}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200/15 text-slate-200 transition-colors hover:bg-slate-800/60 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-violet-500 via-indigo-400 to-violet-400 transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Responsive mobile drawer with backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-[#04060f]/70 backdrop-blur-xs md:hidden"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-40 border-t border-slate-200/10 bg-[#070b19]/98 px-6 py-4 shadow-2xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-violet-500/15 text-white border border-violet-400/30'
                          : 'text-slate-200 hover:bg-slate-800/60 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
                <a
                  href={PORTFOLIO_OWNER.resume.filePath}
                  download={PORTFOLIO_OWNER.resume.fileName}
                  onClick={handleResumeDownload}
                  className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  {downloaded ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                      <span>Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
