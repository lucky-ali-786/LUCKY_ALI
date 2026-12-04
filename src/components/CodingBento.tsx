import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Sparkle,
  Graph,
  HardDrives,
  Trophy,
  ChartLineUp,
  Target,
  ArrowUpRight,
  GithubLogo,
  ChartBar,
  ArrowClockwise,
  Fire,
  Medal,
} from '@phosphor-icons/react';
import {
  ACHIEVEMENTS,
  ENGINEERING_PILLARS,
  LEETCODE_CONSISTENCY,
  PROFILE,
  type AchievementItem,
  type EngineeringPillar,
} from '../data/portfolio';
import {
  buildHeatmapFromLeetCodeCalendar,
  type HeatmapCell,
  type LeetCodeHeatmapResult,
} from '../utils/portfolioUtils';

function PillarIcon({ icon }: { icon: EngineeringPillar['icon'] }) {
  switch (icon) {
    case 'code':
      return <Code size={18} weight="duotone" className="text-blue-400" />;
    case 'sparkle':
      return <Sparkle size={18} weight="duotone" className="text-blue-400" />;
    case 'graph':
      return <Graph size={18} weight="duotone" className="text-blue-400" />;
    case 'server':
      return <HardDrives size={18} weight="duotone" className="text-blue-400" />;
  }
}

function AchievementIcon({ icon }: { icon: AchievementItem['icon'] }) {
  switch (icon) {
    case 'trophy':
      return <Trophy size={22} weight="duotone" className="text-blue-400" />;
    case 'chart':
      return <ChartLineUp size={22} weight="duotone" className="text-blue-400" />;
    case 'target':
      return <Target size={22} weight="duotone" className="text-blue-400" />;
  }
}

const HEATMAP_COLORS: Record<HeatmapCell['level'], string> = {
  0: 'bg-zinc-900 border-zinc-800/80',
  1: 'bg-blue-950/90 border-blue-900/60',
  2: 'bg-blue-800/80 border-blue-700/60',
  3: 'bg-blue-600/90 border-blue-500/60',
  4: 'bg-blue-400 border-blue-300/70',
};

interface LeetCodeLiveStats {
  heatmap: LeetCodeHeatmapResult;
  totalSolved?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
  streak?: number;
  totalActiveDays?: number;
}

const LEETCODE_HANDLE = PROFILE.socials.leetcode.handle;

export function CodingBento() {
  const [liveData, setLiveData] = useState<LeetCodeLiveStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);

  const fetchLeetCodeLive = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);

    try {
      const [profileRes, calendarRes] = await Promise.allSettled([
        fetch(`https://leetcode-api-faisalshohag.vercel.app/${LEETCODE_HANDLE}`, {
          cache: 'no-store',
        }),
        fetch(
          `https://alfa-leetcode-api.onrender.com/${LEETCODE_HANDLE}/calendar`,
          { cache: 'no-store' }
        ),
      ]);

      let rawCalendar: Record<string, number> | string | null = null;
      let totalSolved: number | undefined;
      let easySolved: number | undefined;
      let mediumSolved: number | undefined;
      let hardSolved: number | undefined;
      let streak: number | undefined;
      let totalActiveDays: number | undefined;

      if (profileRes.status === 'fulfilled' && profileRes.value.ok) {
        const pJson = await profileRes.value.json();
        if (pJson?.submissionCalendar) {
          rawCalendar = pJson.submissionCalendar;
        }
        if (typeof pJson?.totalSolved === 'number') totalSolved = pJson.totalSolved;
        if (typeof pJson?.easySolved === 'number') easySolved = pJson.easySolved;
        if (typeof pJson?.mediumSolved === 'number') mediumSolved = pJson.mediumSolved;
        if (typeof pJson?.hardSolved === 'number') hardSolved = pJson.hardSolved;
      }

      if (calendarRes.status === 'fulfilled' && calendarRes.value.ok) {
        const cJson = await calendarRes.value.json();
        if (!rawCalendar && cJson?.submissionCalendar) {
          rawCalendar = cJson.submissionCalendar;
        }
        if (typeof cJson?.streak === 'number') streak = cJson.streak;
        if (typeof cJson?.totalActiveDays === 'number') {
          totalActiveDays = cJson.totalActiveDays;
        }
      }

      if (!rawCalendar) {
        throw new Error('Could not reach live LeetCode calendar API.');
      }

      const heatmap = buildHeatmapFromLeetCodeCalendar(rawCalendar, new Date(), 52);
      setLiveData({
        heatmap,
        totalSolved,
        easySolved,
        mediumSolved,
        hardSolved,
        streak: streak ?? heatmap.maxStreak,
        totalActiveDays: totalActiveDays ?? heatmap.activeDays,
      });
    } catch {
      setErrorMessage('Unable to fetch live LeetCode activity right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeetCodeLive();
  }, [fetchLeetCodeLive]);

  return (
    <section
      id="coding"
      className="relative scroll-mt-20 border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-blue-400">
            02 // ENGINEERING &amp; COMPETITIVE PROGRAMMING
          </p>
          <h2 className="mt-2.5 text-balance text-3xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            Core Pillars &amp; Algorithmic Rigor
          </h2>
        </div>

        {/* Compact 4-Item Inline Engineering Focus Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {ENGINEERING_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.32,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface rounded-xl p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#0B0B0F]">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <h3 className="text-sm font-semibold text-zinc-100">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Asymmetric Dark-Glass Bento Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Hero Bento Card (Spans 2 columns on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10">
                  <Code size={22} weight="duotone" className="text-blue-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-zinc-50 tabular-nums">
                      1,600+ DSA Problems Solved
                    </h3>
                    {liveData && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                        Live LeetCode Sync
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">
                    Live submission activity synced from LeetCode ({LEETCODE_HANDLE}) alongside Codeforces &amp; GFG.
                  </p>
                </div>
              </div>

              {/* Top-Right Consistency Micro-Stats Strip */}
              <div
                data-testid="leetcode-consistency-stats"
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-lg border border-zinc-800/90 bg-[#0B0B0F] px-3 py-1.5 font-mono text-[11px] text-zinc-300 tabular-nums"
              >
                <span className="inline-flex items-center gap-1.5 font-medium text-blue-300">
                  <Medal size={13} weight="duotone" className="text-blue-400" />
                  <span>{LEETCODE_CONSISTENCY.badgeLabel}</span>
                </span>
                <span aria-hidden="true" className="text-zinc-700">
                  •
                </span>
                <span className="text-zinc-400">
                  Active Days:{' '}
                  <strong className="text-zinc-100">
                    {liveData?.totalActiveDays ?? LEETCODE_CONSISTENCY.fallbackActiveDays}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-zinc-700">
                  •
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Fire size={12} weight="duotone" className="text-blue-400" />
                  <span>Max Streak:</span>
                  <strong className="text-blue-300">
                    {liveData?.streak ?? LEETCODE_CONSISTENCY.fallbackMaxStreak}d
                  </strong>
                </span>
              </div>
            </div>

            {/* Live LeetCode Stats & Dynamic Hover Readout Bar */}
            <div
              data-testid="leetcode-live-stats"
              className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-y border-zinc-800/70 py-2.5 font-mono text-xs text-zinc-400 tabular-nums"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {typeof liveData?.totalSolved === 'number' ? (
                  <span>
                    LeetCode Solved:{' '}
                    <strong className="text-zinc-100">
                      {liveData.totalSolved.toLocaleString()}
                    </strong>
                    {typeof liveData.easySolved === 'number' &&
                      typeof liveData.mediumSolved === 'number' &&
                      typeof liveData.hardSolved === 'number' && (
                        <span className="ml-1.5 text-[11px] text-zinc-500">
                          (E {liveData.easySolved} · M {liveData.mediumSolved} · H{' '}
                          {liveData.hardSolved})
                        </span>
                      )}
                  </span>
                ) : (
                  <span className="text-zinc-500">
                    Syncing live LeetCode breakdown…
                  </span>
                )}
              </div>

              <div
                data-testid="leetcode-hover-readout"
                className="font-mono text-[11px] text-zinc-300 tabular-nums"
              >
                {hoveredCell ? (
                  <span>
                    <strong className="text-blue-300">{hoveredCell.count}</strong>{' '}
                    {hoveredCell.count === 1 ? 'submission' : 'submissions'} ·{' '}
                    {hoveredCell.dateLabel}
                  </span>
                ) : liveData ? (
                  <span className="text-zinc-400">
                    <strong className="text-blue-300">
                      {liveData.heatmap.totalSubmissions.toLocaleString()}
                    </strong>{' '}
                    submissions · past 12 months
                  </span>
                ) : (
                  <span className="text-zinc-500">Syncing LeetCode…</span>
                )}
              </div>
            </div>

            {/* Real 52-Week LeetCode Cobalt Intensity Heatmap */}
            <div className="mt-5 overflow-x-auto pb-1">
              {loading ? (
                <div
                  aria-label="Loading live LeetCode submission heatmap"
                  className="grid min-w-[540px] grid-cols-[repeat(52,minmax(0,1fr))] gap-[3px] sm:min-w-0 sm:w-full"
                >
                  {Array.from({ length: 52 }).map((_, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {Array.from({ length: 7 }).map((__, dIdx) => (
                        <div
                          key={`${wIdx}-${dIdx}`}
                          className="aspect-square w-full animate-pulse rounded-[2px] bg-zinc-900"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              ) : errorMessage || !liveData ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-zinc-800 bg-[#0B0B0F] px-4 py-8 text-center">
                  <p className="text-xs text-zinc-400">
                    {errorMessage ?? 'Live LeetCode heatmap unavailable.'}
                  </p>
                  <button
                    type="button"
                    onClick={fetchLeetCodeLive}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/15 px-3 py-1.5 font-mono text-xs font-medium text-blue-300 transition-colors hover:bg-blue-600/25 hover:text-white"
                  >
                    <ArrowClockwise size={14} weight="regular" />
                    <span>Retry LeetCode Sync</span>
                  </button>
                </div>
              ) : (
                <div className="min-w-[540px] sm:min-w-0 sm:w-full">
                  {/* Month Labels */}
                  <div className="mb-1.5 grid grid-cols-[repeat(52,minmax(0,1fr))] gap-[3px] font-mono text-[9.5px] text-zinc-500">
                    {liveData.heatmap.columns.map((_, wIdx) => {
                      const monthTag = liveData.heatmap.monthLabels.find(
                        (m) => m.weekIndex === wIdx
                      );
                      return (
                        <span key={wIdx} className="overflow-visible whitespace-nowrap">
                          {monthTag ? monthTag.label : ''}
                        </span>
                      );
                    })}
                  </div>

                  {/* Heatmap Grid */}
                  <div
                    data-testid="leetcode-heatmap-grid"
                    className="grid grid-cols-[repeat(52,minmax(0,1fr))] gap-[3px]"
                    role="img"
                    aria-label={`Live 52-week LeetCode submission heatmap for ${LEETCODE_HANDLE}`}
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    {liveData.heatmap.columns.map((week, wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                        {week.map((cell, dIdx) =>
                          cell.isFuture ? (
                            <span
                              key={`${wIdx}-${dIdx}`}
                              aria-hidden="true"
                              className="aspect-square w-full rounded-[2px] border border-transparent bg-transparent"
                            />
                          ) : (
                            <button
                              key={`${wIdx}-${dIdx}`}
                              type="button"
                              onMouseEnter={() => setHoveredCell(cell)}
                              onFocus={() => setHoveredCell(cell)}
                              aria-label={`${cell.count} submissions on ${cell.dateLabel}`}
                              className={`aspect-square w-full rounded-[2px] border transition-transform duration-150 hover:scale-125 focus-visible:scale-125 ${HEATMAP_COLORS[cell.level]}`}
                            />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Heatmap Intensity Legend + External Profile Action Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.socials.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-blue-500/45 hover:text-white"
                >
                  <Code size={14} weight="regular" className="text-blue-400" />
                  <span>LeetCode ({PROFILE.socials.leetcode.handle})</span>
                  <ArrowUpRight size={13} weight="regular" className="text-zinc-500" />
                </a>

                <a
                  href={PROFILE.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-blue-500/45 hover:text-white"
                >
                  <GithubLogo size={14} weight="regular" className="text-blue-400" />
                  <span>GitHub ({PROFILE.socials.github.handle})</span>
                  <ArrowUpRight size={13} weight="regular" className="text-zinc-500" />
                </a>

                <a
                  href={PROFILE.socials.codolio.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-blue-500/45 hover:text-white"
                >
                  <ChartBar size={14} weight="regular" className="text-blue-400" />
                  <span>Codolio</span>
                  <ArrowUpRight size={13} weight="regular" className="text-zinc-500" />
                </a>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={`h-2.5 w-2.5 rounded-[2px] border ${HEATMAP_COLORS[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </motion.div>

          {/* Achievement Cards Stack (Right Column + Bottom Row balance) */}
          <div className="flex flex-col gap-5">
            {ACHIEVEMENTS.slice(0, 1).map((achievement) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface glass-surface-hover flex flex-1 flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10">
                      <AchievementIcon icon={achievement.icon} />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-blue-300">
                      NATIONAL RECOGNITION
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-zinc-50">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm font-semibold text-blue-400">
                    {achievement.metric}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {achievement.detail}
                  </p>
                </div>

                <div className="mt-4 border-t border-zinc-800/80 pt-3 font-mono text-[11px] text-zinc-500">
                  {achievement.subtitle}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Remaining 2 Achievement Cards spanning bottom row symmetrically */}
          {ACHIEVEMENTS.slice(1).map((achievement, idx) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.38,
                delay: 0.08 + idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${
                idx === 0 ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10">
                    <AchievementIcon icon={achievement.icon} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-[-0.02em] text-zinc-50">
                      {achievement.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-sm font-semibold text-blue-400 tabular-nums">
                      <span>{achievement.metric}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-zinc-300">{achievement.subtitle}</span>
                    </div>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-400">
                      {achievement.detail}
                    </p>
                  </div>
                </div>

                {achievement.url && (
                  <a
                    href={achievement.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-blue-500/45 hover:text-white"
                  >
                    <span>{achievement.linkLabel ?? 'Verify'}</span>
                    <ArrowUpRight size={14} weight="regular" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
