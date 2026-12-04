import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TerminalWindow,
  ArrowDownRight,
  FileText,
  DownloadSimple,
  GithubLogo,
  LinkedinLogo,
  Code,
  ChartBar,
  EnvelopeSimple,
} from '@phosphor-icons/react';
import {
  PROFILE,
  PORTRAIT_URL,
  PORTRAIT_FALLBACK_URL,
} from '../data/portfolio';

interface HeroProps {
  onExploreProjects: () => void;
  onOpenResume: () => void;
  onDownloadResume: () => void;
}

export function Hero({
  onExploreProjects,
  onOpenResume,
  onDownloadResume,
}: HeroProps) {
  const [portraitSrc, setPortraitSrc] = useState(PORTRAIT_URL);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleImageError = () => {
    if (portraitSrc !== PORTRAIT_FALLBACK_URL) {
      setPortraitSrc(PORTRAIT_FALLBACK_URL);
    } else {
      setPortraitFailed(true);
    }
  };

  const socialItems = [
    {
      label: `GitHub (${PROFILE.socials.github.handle})`,
      shortLabel: 'GitHub',
      href: PROFILE.socials.github.url,
      icon: GithubLogo,
      external: true,
    },
    {
      label: 'LinkedIn Profile',
      shortLabel: 'LinkedIn',
      href: PROFILE.socials.linkedin.url,
      icon: LinkedinLogo,
      external: true,
    },
    {
      label: `LeetCode (${PROFILE.socials.leetcode.handle})`,
      shortLabel: 'LeetCode',
      href: PROFILE.socials.leetcode.url,
      icon: Code,
      external: true,
    },
    {
      label: 'Codolio Profile',
      shortLabel: 'Codolio',
      href: PROFILE.socials.codolio.url,
      icon: ChartBar,
      external: true,
    },
    {
      label: `Email ${PROFILE.email}`,
      shortLabel: 'Email',
      href: PROFILE.socials.email.url,
      icon: EnvelopeSimple,
      external: false,
    },
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-800/70 pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Pure CSS Ambient Lighting & Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="hero-cobalt-spotlight pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Executive Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-zinc-800 bg-[#111115]/90 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-zinc-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] sm:text-xs">
              <TerminalWindow
                size={15}
                weight="duotone"
                className="shrink-0 text-blue-400"
              />
              <span className="truncate">{PROFILE.eyebrow}</span>
            </div>

            {/* Display Headline */}
            <h1 className="display-metallic mt-6 text-balance text-5xl font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[68px] lg:leading-[1.04]">
              {PROFILE.name}
            </h1>

            {/* Structured Role / Domain Strip */}
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs font-medium text-blue-300/95 sm:text-[13px]">
              {PROFILE.roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-2.5">
                  <span className="text-zinc-200">{role}</span>
                  {index < PROFILE.roles.length - 1 && (
                    <span aria-hidden="true" className="text-blue-500/80">
                      •
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Crisp Engineering Summary */}
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-zinc-400 sm:text-base sm:leading-[1.7]">
              {PROFILE.summary}
            </p>

            {/* Primary & Secondary CTA Row */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={onExploreProjects}
                className="btn-cobalt inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold text-white sm:w-auto"
              >
                <span>Explore Live Projects</span>
                <ArrowDownRight size={17} weight="regular" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="glass-surface glass-surface-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-medium text-zinc-100 sm:w-auto"
              >
                <FileText size={17} weight="regular" className="text-blue-400" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                aria-label="Download Lucky Ali Resume PDF"
                className="glass-surface glass-surface-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-200 hover:text-white sm:w-auto"
              >
                <DownloadSimple size={17} weight="regular" className="text-blue-400" />
                <span>Download PDF</span>
              </button>
            </div>

            {/* Elevated Dark-Glass Social Icon Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.shortLabel}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="glass-surface glass-surface-hover group inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white"
                  >
                    <Icon
                      size={17}
                      weight="regular"
                      className="text-zinc-400 transition-colors group-hover:text-blue-400"
                    />
                    <span className="hidden sm:inline">{item.shortLabel}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Clean, High-Visibility Executive Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-[430px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-2xl border border-zinc-700/80 bg-[#0B0D13] shadow-[0_28px_80px_-20px_rgba(37,99,235,0.35),inset_0_1px_0_0_rgba(255,255,255,0.12)]">
              {/* Crisp Cobalt Top Specular Rim Light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-blue-400/90 to-transparent"
              />

              {/* Full-Visibility High-Resolution Portrait */}
              <div className="relative aspect-[3/3.65] w-full overflow-hidden bg-[#0B0D13]">
                {!portraitFailed ? (
                  <>
                    <img
                      src={portraitSrc}
                      alt="Lucky Ali — Full-Stack and Gen AI Engineer"
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                      className="h-full w-full object-cover object-top"
                    />
                    {/* Whisper-subtle edge integration without dimming face or blazer */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#0B0D13]/75 via-[#0B0D13]/20 to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-blue-950/30 to-[#111115] p-8 text-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/40 bg-[#09090B] font-mono text-2xl font-bold text-blue-400">
                      {PROFILE.monogram}
                    </span>
                    <p className="mt-4 text-sm font-medium text-zinc-300">
                      {PROFILE.name}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
