import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { CheckCircle } from '@phosphor-icons/react';
import { NAV_LINKS, RESUME_URL, type ProjectItem } from './data/portfolio';
import { downloadPdfFile, getActiveSectionId } from './utils/portfolioUtils';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { CodingBento } from './components/CodingBento';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Timeline } from './components/Timeline';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>('projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectModalTab, setProjectModalTab] = useState<'preview' | 'architecture'>('preview');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const anyModalOpen = Boolean(selectedProject) || commandPaletteOpen || resumeOpen;

  // Initialize Lenis smooth scrolling cleanly inside root useEffect
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock/pause Lenis scrolling and body overflow whenever any modal or Command Palette is open
  useEffect(() => {
    if (anyModalOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  // Track active navigation section on scroll
  useEffect(() => {
    const updateActive = () => {
      const sectionRects = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        return {
          id: link.id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : 0,
        };
      });
      setActiveSection(getActiveSectionId(window.scrollY, sectionRects, 220));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSelectedProject(null);
        setResumeOpen(false);
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleCopyText = useCallback(
    (value: string, label: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(value)
          .then(() => showToast(`${label} copied to clipboard`))
          .catch(() => showToast(`${label}: ${value}`));
      } else {
        showToast(`${label}: ${value}`);
      }
    },
    [showToast]
  );

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const ok = await downloadPdfFile(RESUME_URL, 'Lucky_Ali_Resume.pdf');
    showToast(
      ok
        ? 'Downloading Lucky_Ali_Resume.pdf'
        : 'Opened Lucky_Ali_Resume.pdf'
    );
  }, [showToast]);

  const handleOpenProjectModal = useCallback(
    (project: ProjectItem, tab: 'preview' | 'architecture') => {
      setCommandPaletteOpen(false);
      setResumeOpen(false);
      setProjectModalTab(project.hasPublicLiveDemo ? tab : 'architecture');
      setSelectedProject(project);
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060608] text-[#FAFAFA]">
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero
            onExploreProjects={() => handleNavigate('projects')}
            onOpenResume={() => setResumeOpen(true)}
            onDownloadResume={handleDownloadResume}
          />
          <ProjectsSection onOpenProjectModal={handleOpenProjectModal} />
          <CodingBento />
          <SkillsMatrix />
          <Timeline />
          <ContactSection
            onCopyText={handleCopyText}
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          />
        </main>

        {/* Modals & Command Palette */}
        <ProjectModal
          project={selectedProject}
          initialTab={projectModalTab}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          onNavigate={handleNavigate}
          onOpenProject={handleOpenProjectModal}
          onOpenResume={() => setResumeOpen(true)}
          onDownloadResume={handleDownloadResume}
          onCopyText={handleCopyText}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onDownloadResume={handleDownloadResume}
        />

        {/* Subtle Copy Confirmation Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="glass-surface fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border-emerald-500/35 bg-[#101318]/95 px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
            >
              <CheckCircle
                size={16}
                weight="duotone"
                className="text-emerald-400"
              />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
