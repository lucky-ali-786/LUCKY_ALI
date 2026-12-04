import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlass,
  FileText,
  List,
  X,
  Command,
} from '@phosphor-icons/react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onOpenCommandPalette,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-[#060608]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram + Name */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          aria-label="Lucky Ali — Scroll to top"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 pr-2 text-left transition-opacity hover:opacity-95"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/40 bg-[#111115] font-mono text-xs font-semibold tracking-tight text-zinc-100 shadow-[inset_0_1px_0_0_rgba(59,130,246,0.35)] transition-colors group-hover:border-blue-400/70">
            {PROFILE.monogram}
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-zinc-100">
            {PROFILE.name}
          </span>
        </button>

        {/* Center: Smooth-Scroll Navigation Links with active pill */}
        <nav
          aria-label="Primary Navigation"
          className="isolate hidden items-center gap-1 rounded-full border border-zinc-800/80 bg-[#111115]/70 p-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-zinc-50'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 z-0 rounded-full border border-zinc-700/70 bg-zinc-800/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Command Palette Trigger, Availability, Resume */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open Command Palette (Command K)"
            className="flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-800 bg-[#111115]/90 px-2.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-colors hover:border-zinc-700 hover:text-zinc-100 sm:px-3"
          >
            <MagnifyingGlass size={14} weight="regular" className="text-zinc-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="inline-flex items-center gap-0.5 rounded border border-zinc-700/80 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-400">
              <Command size={10} weight="regular" />K
            </kbd>
          </button>

          <div
            className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-zinc-800/90 bg-[#111115]/80 px-3 py-1.5 text-xs font-medium text-zinc-300 xl:flex"
            title="Available for Full-Stack, Gen AI, and Scalable Systems roles"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
            <span>{PROFILE.availabilityText}</span>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-700/80 bg-zinc-900/70 px-3.5 text-xs font-medium text-zinc-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors hover:border-blue-500/50 hover:bg-zinc-800/80 sm:inline-flex"
          >
            <FileText size={14} weight="regular" className="text-blue-400" />
            <span>Resume</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-[#111115] text-zinc-200 transition-colors hover:border-zinc-700 md:hidden"
          >
            {mobileOpen ? (
              <X size={20} weight="regular" />
            ) : (
              <List size={20} weight="regular" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-zinc-800/90 bg-[#09090B]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-blue-500/30 bg-blue-500/10 text-zinc-50'
                        : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      #{link.id}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
                <span>{PROFILE.availabilityText}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 text-xs font-medium text-zinc-100"
              >
                <FileText size={15} weight="regular" className="text-blue-400" />
                <span>View Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
