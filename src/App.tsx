import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutEducationSection from './components/AboutEducationSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-canvas min-h-screen text-slate-100">
        <div
          aria-hidden="true"
          className="bg-grid-subtle pointer-events-none fixed inset-0 z-0"
        />

        <div className="relative z-10">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content">
            <HeroSection />
            <AboutEducationSection />
            <SkillsSection />
            <ProjectsSection />
            <AchievementsSection />
            <ResumeSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
