import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from '@phosphor-icons/react';
import { TIMELINE_ENTRIES } from '../data/portfolio';

function renderHighlightedText(text: string, boldSegments?: string[]): ReactNode {
  if (!boldSegments || boldSegments.length === 0) {
    return text;
  }

  const escaped = boldSegments.map((s) =>
    s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (boldSegments.includes(part)) {
      return (
        <strong key={idx} className="font-semibold text-zinc-50">
          {part}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function Timeline() {
  return (
    <section
      id="timeline"
      className="relative scroll-mt-20 border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-blue-400">
            04 // EXPERIENCE &amp; EDUCATION
          </p>
          <h2 className="mt-2.5 text-balance text-3xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            Engineering Track Record
          </h2>
        </div>

        {/* Vertical Architectural Rail */}
        <div className="relative mt-10 pl-8 sm:pl-12">
          {/* Continuous vertical hairline */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-px bg-gradient-to-b from-blue-500/70 via-zinc-800 to-zinc-800/30 sm:left-[19px]"
          />

          <div className="space-y-6">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isWork = entry.type === 'work';
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Cobalt-ringed Phosphor milestone node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 top-6 flex h-8 w-8 items-center justify-center rounded-full border bg-[#09090B] sm:-left-12 sm:h-10 sm:w-10 ${
                      isWork
                        ? 'border-blue-500/70 shadow-[0_0_16px_rgba(37,99,235,0.4)]'
                        : 'border-zinc-700'
                    }`}
                  >
                    {isWork ? (
                      <Briefcase
                        size={17}
                        weight="duotone"
                        className="text-blue-400"
                      />
                    ) : (
                      <GraduationCap
                        size={18}
                        weight="duotone"
                        className="text-zinc-300"
                      />
                    )}
                  </span>

                  {/* Elevated Glass Card */}
                  <div
                    className={`glass-surface glass-surface-hover rounded-2xl p-5 sm:p-6 ${
                      isWork ? 'border-blue-500/30' : ''
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <p className="font-mono text-xs font-medium text-blue-400 tabular-nums">
                          {entry.period}
                        </p>
                        <h3 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-zinc-50 sm:text-xl">
                          {entry.roleOrDegree}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-300">
                          <span className="font-medium text-zinc-200">
                            {entry.organization}
                          </span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 text-zinc-400">
                            <MapPin size={13} weight="regular" />
                            <span>{entry.location}</span>
                          </span>
                        </div>
                      </div>

                      {entry.badge && (
                        <span className="inline-flex shrink-0 items-center self-start whitespace-nowrap rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-blue-300 tabular-nums">
                          {entry.badge}
                        </span>
                      )}
                    </div>

                    {entry.highlights && entry.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-zinc-800/80 pt-4">
                        {entry.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/80"
                            />
                            <span>
                              {renderHighlightedText(
                                bullet.text,
                                bullet.boldSegments
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
