import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  EnvelopeSimple,
  Copy,
  Check,
  Phone,
  MapPin,
  GithubLogo,
  LinkedinLogo,
  Code,
  ChartBar,
  Command,
} from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';
import { formatISTTime } from '../utils/portfolioUtils';

interface ContactSectionProps {
  onCopyText: (value: string, label: string) => void;
  onOpenCommandPalette: () => void;
}

export function ContactSection({
  onCopyText,
  onOpenCommandPalette,
}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [istTime, setIstTime] = useState<string>(() => formatISTTime(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstTime(formatISTTime(new Date()));
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopy = (field: 'email' | 'phone', value: string, label: string) => {
    onCopyText(value, label);
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2200);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden pt-20 sm:pt-24"
    >
      {/* Pure CSS Ambient Cobalt Spotlight */}
      <div
        aria-hidden="true"
        className="contact-cobalt-spotlight pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Spotlight Dark-Glass CTA Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface relative overflow-hidden rounded-3xl border-zinc-800 px-6 py-12 text-center shadow-[0_24px_80px_-24px_rgba(37,99,235,0.28)] sm:px-12 sm:py-16"
        >
          {/* Subtle top specular blue sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"
          />

          <p className="font-mono text-xs font-medium tracking-widest text-blue-400">
            05 // CONTACT &amp; AVAILABILITY
          </p>
          <h2 className="display-metallic mx-auto mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Let&apos;s Build Something Scalable
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to Full-Stack, Gen AI, and Agentic Systems internships and
            remote engineering roles.
          </p>

          {/* Primary Action Bar */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={PROFILE.socials.email.url}
              className="btn-cobalt inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-2.5 text-sm font-semibold text-white sm:w-auto"
            >
              <EnvelopeSimple size={18} weight="regular" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={() => handleCopy('email', PROFILE.email, 'Email address')}
              className="glass-surface glass-surface-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-5 py-2.5 font-mono text-xs font-medium text-zinc-200 sm:w-auto sm:text-sm"
            >
              <span>{PROFILE.email}</span>
              {copiedField === 'email' ? (
                <Check size={16} weight="regular" className="text-emerald-400" />
              ) : (
                <Copy size={16} weight="regular" className="text-zinc-400" />
              )}
            </button>
          </div>

          {/* Direct Contact Info Badges */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleCopy('phone', PROFILE.phone, 'Phone number')}
              aria-label={`Copy phone number ${PROFILE.phone}`}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#0B0B0F]/90 px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-blue-500/40 hover:text-zinc-100 tabular-nums"
            >
              <Phone size={14} weight="duotone" className="text-blue-400" />
              <span>{PROFILE.phone}</span>
              {copiedField === 'phone' ? (
                <Check size={13} weight="regular" className="text-emerald-400" />
              ) : (
                <Copy size={13} weight="regular" className="text-zinc-500" />
              )}
            </button>

            <div className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#0B0B0F]/90 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
              <MapPin size={14} weight="duotone" className="text-blue-400" />
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </motion.div>

        {/* Pro Minimal Footer */}
        <footer className="mt-16 border-t border-zinc-800/80 py-8">
          <div className="flex flex-col items-center justify-between gap-5 text-xs text-zinc-400 md:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono">
              <span className="text-zinc-300">© 2026 {PROFILE.name}</span>
              <span aria-hidden="true" className="text-zinc-700">
                ·
              </span>
              <span className="tabular-nums text-zinc-400">
                Ranchi, IN · {istTime}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-[#111115] px-3 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200"
            >
              <span>Press</span>
              <kbd className="inline-flex items-center gap-0.5 rounded border border-zinc-700 bg-zinc-900 px-1 py-0.5 text-[10px] text-zinc-300">
                <Command size={10} weight="regular" />K
              </kbd>
              <span>for commands</span>
            </button>

            <div className="flex items-center gap-2">
              {[
                {
                  label: 'GitHub',
                  href: PROFILE.socials.github.url,
                  icon: GithubLogo,
                },
                {
                  label: 'LinkedIn',
                  href: PROFILE.socials.linkedin.url,
                  icon: LinkedinLogo,
                },
                {
                  label: 'LeetCode',
                  href: PROFILE.socials.leetcode.url,
                  icon: Code,
                },
                {
                  label: 'Codolio',
                  href: PROFILE.socials.codolio.url,
                  icon: ChartBar,
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile`}
                    title={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#111115] text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-zinc-100"
                  >
                    <Icon size={16} weight="regular" />
                  </a>
                );
              })}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
