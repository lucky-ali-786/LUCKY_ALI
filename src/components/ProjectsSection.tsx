import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Stack,
  Graph,
  CodeBlock,
  ArrowsOutSimple,
  Globe,
  GitBranch,
  GithubLogo,
  ArrowUpRight,
  BookOpenText,
} from '@phosphor-icons/react';
import {
  ENGINEERING_NOTES,
  OTHER_EXPERIMENTS,
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectIconKey,
  type ProjectItem,
} from '../data/portfolio';
import { filterProjects } from '../utils/portfolioUtils';
import { ProjectMockup } from './ProjectMockups';

interface ProjectsSectionProps {
  onOpenProjectModal: (project: ProjectItem, initialTab: 'preview' | 'architecture') => void;
  experimentsExpanded: boolean;
  onToggleExperiments: () => void;
  onOpenEngineeringNotes: (noteId?: string) => void;
}

function ProjectIcon({ icon }: { icon: ProjectIconKey }) {
  switch (icon) {
    case 'shield':
      return <ShieldCheck size={20} weight="duotone" className="text-blue-400" />;
    case 'stack':
      return <Stack size={20} weight="duotone" className="text-blue-400" />;
    case 'graph':
      return <Graph size={20} weight="duotone" className="text-blue-400" />;
    case 'codeblock':
      return <CodeBlock size={20} weight="duotone" className="text-blue-400" />;
  }
}

export function ProjectsSection({
  onOpenProjectModal,
  experimentsExpanded,
  onToggleExperiments,
  onOpenEngineeringNotes,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory),
    [selectedCategory]
  );

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Section Header + Interactive Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-blue-400">
              01 // FEATURED SYSTEMS
            </p>
            <h2 className="mt-2.5 text-balance text-3xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
              Production Systems &amp; AI Engineering
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="isolate flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800/90 bg-[#111115]/90 p-1"
          >
            {PROJECT_FILTERS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-lg border border-blue-500/45 bg-blue-600/25 shadow-[inset_0_1px_0_0_rgba(96,165,250,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Responsive Showcase Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
          data-testid="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const defaultModalTab = project.hasPublicLiveDemo ? 'preview' : 'architecture';
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="glass-surface glass-surface-hover group flex flex-col overflow-hidden rounded-2xl"
                >
                  {/* macOS-style Browser Window Chrome */}
                  <div className="flex items-center justify-between gap-3 border-b border-zinc-800/90 bg-[#0D0D11] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/90" />
                    </div>

                    <div className="flex min-w-0 flex-1 items-center justify-center">
                      <div className="flex max-w-full items-center gap-2 truncate rounded-md border border-zinc-800 bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                        {project.hasPublicLiveDemo ? (
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.75)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <GithubLogo
                            size={12}
                            weight="regular"
                            className="shrink-0 text-blue-400"
                          />
                        )}
                        <span className="truncate">{project.displayUrl}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProjectModal(project, defaultModalTab)}
                      aria-label={
                        project.hasPublicLiveDemo
                          ? `Expand ${project.title} live preview and architecture`
                          : `Inspect ${project.title} system architecture`
                      }
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-transparent text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-800/70 hover:text-zinc-100"
                    >
                      <ArrowsOutSimple size={15} weight="regular" />
                    </button>
                  </div>

                  {/* Static 16:9 Styled Preview Viewport (No main-page iframe) */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-800/80 bg-[#090A0F]">
                    <ProjectMockup slug={project.slug} />

                    {/* Frosted Hover Overlay */}
                    <button
                      type="button"
                      onClick={() => onOpenProjectModal(project, defaultModalTab)}
                      aria-label={
                        project.hasPublicLiveDemo
                          ? `Launch ${project.title} Preview and Architecture`
                          : `Inspect ${project.title} System Architecture`
                      }
                      className="absolute inset-0 flex items-center justify-center bg-[#060608]/55 opacity-0 backdrop-blur-[3px] transition-opacity duration-200 focus-visible:opacity-100 group-hover:opacity-100"
                    >
                      <span className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-[#111115]/95 px-4 py-2 text-xs font-semibold text-zinc-100 shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
                        {project.hasPublicLiveDemo ? (
                          <>
                            <ArrowsOutSimple size={14} weight="regular" className="text-blue-400" />
                            <span>Launch Preview &amp; Architecture</span>
                          </>
                        ) : (
                          <>
                            <GitBranch size={14} weight="regular" className="text-blue-400" />
                            <span>Inspect System Architecture</span>
                          </>
                        )}
                      </span>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-[#0B0B0F] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                          <ProjectIcon icon={project.icon} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold tracking-[-0.02em] text-zinc-50">
                            {project.title}
                          </h3>
                          <p className="text-xs font-medium text-zinc-400">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>

                    {/* Highlighted Metric Bar */}
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/[0.06] px-3 py-2 font-mono text-xs font-medium text-blue-300 tabular-nums">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span className="truncate">{project.metricHighlight}</span>
                    </div>

                    {/* Tech Stack Tags (max 4) */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Footer Bar */}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-5">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.hasPublicLiveDemo && (
                          <button
                            type="button"
                            onClick={() => onOpenProjectModal(project, 'preview')}
                            className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-500/35 bg-blue-600/15 px-3 py-1.5 text-xs font-semibold text-blue-300 transition-colors hover:border-blue-400/60 hover:bg-blue-600/25 hover:text-white"
                          >
                            <Globe size={14} weight="regular" />
                            <span>Live Preview</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onOpenProjectModal(project, 'architecture')}
                          className={
                            project.hasPublicLiveDemo
                              ? 'inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white'
                              : 'inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-500/35 bg-blue-600/15 px-3.5 py-1.5 text-xs font-semibold text-blue-300 transition-colors hover:border-blue-400/60 hover:bg-blue-600/25 hover:text-white'
                          }
                        >
                          <GitBranch
                            size={14}
                            weight="regular"
                            className={project.hasPublicLiveDemo ? 'text-zinc-400' : 'text-blue-400'}
                          />
                          <span>
                            {project.hasPublicLiveDemo ? 'Architecture' : 'System Architecture'}
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} GitHub repository`}
                          title="GitHub Repository"
                          className={
                            project.hasPublicLiveDemo
                              ? 'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white'
                              : 'inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white'
                          }
                        >
                          <GithubLogo size={16} weight="regular" />
                          {!project.hasPublicLiveDemo && (
                            <>
                              <span>GitHub</span>
                              <ArrowUpRight size={13} weight="regular" />
                            </>
                          )}
                        </a>
                        {project.hasPublicLiveDemo && project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live deployment in new tab`}
                            title="Open Live"
                            className="inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                          >
                            <span>Live</span>
                            <ArrowUpRight size={14} weight="regular" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Subtle Progressive-Disclosure Footer Row: Other Experiments + Engineering Notes */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/70 pt-5">
          <button
            type="button"
            onClick={onToggleExperiments}
            aria-expanded={experimentsExpanded}
            aria-controls="other-experiments"
            data-testid="toggle-experiments-btn"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-zinc-800/90 bg-[#111115]/80 px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-blue-500/40 hover:text-white"
          >
            <span>
              {experimentsExpanded ? 'Hide other builds ↑' : 'View more builds →'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenEngineeringNotes()}
            data-testid="open-notes-btn"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-zinc-800/90 bg-[#111115]/80 px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-blue-500/40 hover:text-blue-200"
          >
            <BookOpenText size={14} weight="duotone" className="text-blue-400" />
            <span>Read Engineering Notes ({ENGINEERING_NOTES.length}) →</span>
          </button>
        </div>

        {/* Collapsible Other Experiments Drawer (Single-Row Compact List) */}
        <AnimatePresence initial={false}>
          {experimentsExpanded && (
            <motion.div
              id="other-experiments"
              data-testid="other-experiments-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="glass-surface mt-4 overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-zinc-800/80 bg-[#0D0D12] px-4 py-2.5 sm:px-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                    Other Experiments &amp; CLI Tooling
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {OTHER_EXPERIMENTS.length} builds
                  </span>
                </div>

                <ul className="divide-y divide-zinc-800/75">
                  {OTHER_EXPERIMENTS.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-zinc-900/40 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4"
                    >
                      <div className="flex min-w-0 flex-1 flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-3">
                        <span className="shrink-0 text-sm font-semibold text-zinc-100">
                          {item.title}
                        </span>
                        <span className="truncate text-xs text-zinc-400">
                          {item.description}
                        </span>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 lg:justify-end">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 font-mono text-[10.5px] text-zinc-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${item.title} on GitHub`}
                          title={`Open ${item.title} on GitHub`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-400 transition-colors hover:border-blue-500/45 hover:text-white"
                        >
                          <GithubLogo size={14} weight="regular" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
