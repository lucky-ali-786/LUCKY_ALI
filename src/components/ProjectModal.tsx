import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  Desktop,
  DeviceTablet,
  DeviceMobile,
  Globe,
  GitBranch,
  GithubLogo,
  Browser,
  ShieldCheck,
  Database,
  Queue,
  Sparkle,
  ChartLineUp,
  ArrowRight,
  ArrowDown,
  Info,
} from '@phosphor-icons/react';
import type { ArchitectureNode, ProjectItem } from '../data/portfolio';

type ModalTab = 'preview' | 'architecture';
type ViewportMode = 'desktop' | 'tablet' | 'mobile';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab: ModalTab;
  onClose: () => void;
  onTabChange?: (project: ProjectItem, tab: ModalTab) => void;
}

function LayerIcon({ layer }: { layer: ArchitectureNode['layer'] }) {
  switch (layer) {
    case 'Client':
      return <Browser size={18} weight="duotone" className="text-blue-400" />;
    case 'Security':
      return <ShieldCheck size={18} weight="duotone" className="text-emerald-400" />;
    case 'Storage':
      return <Database size={18} weight="duotone" className="text-blue-400" />;
    case 'Orchestration':
      return <Queue size={18} weight="duotone" className="text-blue-300" />;
    case 'AI Engine':
      return <Sparkle size={18} weight="duotone" className="text-blue-400" />;
    case 'Observability':
      return <ChartLineUp size={18} weight="duotone" className="text-emerald-400" />;
  }
}

export function ProjectModal({
  project,
  initialTab,
  onClose,
  onTabChange,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>(initialTab);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [coldStartSlow, setColdStartSlow] = useState(false);

  const hasLiveDemo = Boolean(project?.hasPublicLiveDemo && project?.liveUrl);
  const effectiveTab: ModalTab = hasLiveDemo ? activeTab : 'architecture';

  useEffect(() => {
    setActiveTab(hasLiveDemo ? initialTab : 'architecture');
    setViewport('desktop');
    setIframeLoaded(false);
    setColdStartSlow(false);
  }, [project, initialTab, hasLiveDemo]);

  useEffect(() => {
    if (!project || effectiveTab !== 'preview' || iframeLoaded || !project.liveUrl) {
      setColdStartSlow(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setColdStartSlow(true);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [project, effectiveTab, iframeLoaded]);

  const handleTabSwitch = (nextTab: ModalTab) => {
    setActiveTab(nextTab);
    if (nextTab === 'preview') {
      setIframeLoaded(false);
      setColdStartSlow(false);
    }
    if (project) {
      onTabChange?.(project, nextTab);
    }
  };

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const viewportWidthClass =
    viewport === 'desktop'
      ? 'w-full'
      : viewport === 'tablet'
        ? 'w-full max-w-[768px]'
        : 'w-full max-w-[390px]';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — ${effectiveTab === 'preview' ? 'Live Preview' : 'System Architecture'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border-zinc-700/80 bg-[#0B0B0F] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-[#0E0E13] px-4 py-3 sm:px-5">
              {/* Left: Title & Display URL */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold tracking-[-0.02em] text-zinc-50">
                    {project.title}
                  </h3>
                  <p className="truncate font-mono text-[11px] text-zinc-400">
                    {project.displayUrl}
                  </p>
                </div>
              </div>

              {/* Center: Segmented Tab Switcher (only when Live Preview exists) */}
              {hasLiveDemo ? (
                <div
                  role="tablist"
                  aria-label="Project inspection mode"
                  className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-[#08080B] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={effectiveTab === 'preview'}
                    onClick={() => handleTabSwitch('preview')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      effectiveTab === 'preview'
                        ? 'border border-blue-500/40 bg-blue-600/20 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Globe size={14} weight="regular" />
                    <span>Live Preview</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={effectiveTab === 'architecture'}
                    onClick={() => handleTabSwitch('architecture')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      effectiveTab === 'architecture'
                        ? 'border border-blue-500/40 bg-blue-600/20 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <GitBranch size={14} weight="regular" />
                    <span>System Architecture</span>
                  </button>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/35 bg-blue-600/15 px-3.5 py-1.5 text-xs font-semibold text-blue-200">
                  <GitBranch size={14} weight="regular" />
                  <span>System Architecture</span>
                </div>
              )}

              {/* Right: External Actions + Close */}
              <div className="flex items-center gap-2">
                {hasLiveDemo && project.liveUrl ? (
                  <>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white sm:inline-flex"
                    >
                      <GithubLogo size={15} weight="regular" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="modal-open-new-tab"
                      className={`btn-cobalt inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-semibold text-white transition-all ${
                        coldStartSlow
                          ? 'ring-2 ring-blue-300/90 ring-offset-2 ring-offset-[#0E0E13] shadow-[0_0_24px_rgba(59,130,246,0.75)]'
                          : ''
                      }`}
                    >
                      <span>Open in New Tab</span>
                      <ArrowUpRight size={14} weight="regular" />
                    </a>
                  </>
                ) : (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cobalt inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold text-white"
                  >
                    <GithubLogo size={15} weight="regular" />
                    <span>View on GitHub</span>
                    <ArrowUpRight size={14} weight="regular" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <X size={17} weight="regular" />
                </button>
              </div>
            </div>

            {/* Modal Content Area */}
            {effectiveTab === 'preview' && project.liveUrl ? (
              <div className="flex flex-1 flex-col overflow-hidden">
                {/* Viewport Switcher Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 bg-[#0A0A0E] px-4 py-2.5 sm:px-5">
                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        { id: 'desktop', label: 'Desktop (100%)', icon: Desktop },
                        { id: 'tablet', label: 'Tablet (768px)', icon: DeviceTablet },
                        { id: 'mobile', label: 'Mobile (390px)', icon: DeviceMobile },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon;
                      const isCurrent = viewport === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setViewport(item.id)}
                          aria-label={item.label}
                          aria-pressed={isCurrent}
                          className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                            isCurrent
                              ? 'border-blue-500/40 bg-blue-500/15 text-blue-200'
                              : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          <Icon size={14} weight="regular" />
                          <span className="hidden sm:inline">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="font-mono text-[11px] text-zinc-400">
                    {iframeLoaded
                      ? 'Frame loaded'
                      : coldStartSlow
                        ? 'Still waking up — Open in New Tab works immediately'
                        : 'Connecting to deployment…'}
                  </span>
                </div>

                {/* Lazily Mounted Iframe Container */}
                <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#060608] p-3 sm:p-5">
                  <div
                    className={`relative h-[62vh] overflow-hidden rounded-xl border border-zinc-800 bg-[#0E0E13] transition-all duration-300 ${viewportWidthClass}`}
                  >
                    {/* Loading Skeleton Overlay */}
                    {!iframeLoaded && (
                      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between bg-[#0B0B10] p-6">
                        <div className="flex items-center justify-between">
                          <div className="h-5 w-40 animate-pulse rounded bg-zinc-800" />
                          <div className="h-5 w-24 animate-pulse rounded bg-zinc-800" />
                        </div>
                        <div className="my-auto flex flex-col items-center gap-2.5 px-4 text-center">
                          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-blue-500" />
                          <p className="font-mono text-xs text-zinc-300">
                            Loading {project.liveUrl}
                          </p>
                          <p
                            data-testid="cold-start-notice"
                            className="max-w-sm text-xs leading-relaxed text-zinc-400"
                          >
                            Backend instance waking up — initial cold start may take 15–40s.
                          </p>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="h-14 animate-pulse rounded-lg bg-zinc-900" />
                          <div className="h-14 animate-pulse rounded-lg bg-zinc-900" />
                          <div className="h-14 animate-pulse rounded-lg bg-zinc-900" />
                        </div>
                      </div>
                    )}

                    <iframe
                      key={`${project.id}-${project.liveUrl}`}
                      src={project.liveUrl}
                      title={`${project.title} Live Preview`}
                      onLoad={() => setIframeLoaded(true)}
                      className="h-full w-full bg-white"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                  </div>
                </div>

                {/* Bottom Helper Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-[#0E0E13] px-4 py-2.5 text-xs text-zinc-400 sm:px-5">
                  <div className="flex items-center gap-2">
                    <Info size={15} weight="duotone" className="shrink-0 text-blue-400" />
                    <span>
                      If a deployment blocks embedded frames via X-Frame-Options, click
                      &lsquo;Open in New Tab&rsquo; to launch it directly.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTabSwitch('architecture')}
                    className="whitespace-nowrap font-medium text-blue-400 hover:text-blue-300"
                  >
                    Inspect System Architecture →
                  </button>
                </div>
              </div>
            ) : (
              /* Tab 2 — System Architecture Diagram */
              <div className="flex-1 overflow-y-auto bg-[#08080B] p-5 sm:p-7">
                <div className="flex flex-col gap-6">
                  {/* Top Architecture Overview */}
                  <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-5 md:flex-row md:items-end">
                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-wider text-blue-400">
                        SYSTEM PIPELINE &amp; DATA FLOW
                      </p>
                      <h4 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-zinc-50">
                        {project.title} — {project.subtitle}
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {project.architectureMetrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-zinc-800 bg-[#111115] px-3 py-2"
                        >
                          <div className="font-mono text-xs font-semibold text-zinc-100 tabular-nums">
                            {metric.value}
                          </div>
                          <div className="mt-0.5 text-[11px] text-zinc-400">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Architectural Flow Diagram */}
                  <div
                    data-testid="architecture-diagram"
                    className="rounded-2xl border border-zinc-800/90 bg-[#0C0C10] p-4 sm:p-6"
                  >
                    <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-stretch lg:gap-2">
                      {project.architectureNodes.map((node, idx) => (
                        <div
                          key={node.id}
                          className="flex flex-1 flex-col items-center lg:flex-row"
                        >
                          <div className="glass-surface flex h-full w-full flex-col rounded-xl p-4 transition-colors hover:border-blue-500/45">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#09090C]">
                                <LayerIcon layer={node.layer} />
                              </span>
                              <span className="whitespace-nowrap font-mono text-[9.5px] font-medium uppercase tracking-normal text-zinc-500">
                                0{idx + 1} · {node.layer}
                              </span>
                            </div>

                            <h5 className="mt-3 text-sm font-semibold text-zinc-100">
                              {node.title}
                            </h5>
                            <p className="mt-0.5 font-mono text-[11px] text-blue-400">
                              {node.subtitle}
                            </p>
                            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                              {node.detail}
                            </p>
                          </div>

                          {/* Connector Line */}
                          {idx < project.architectureNodes.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="flex shrink-0 items-center justify-center py-1.5 text-blue-500/70 lg:px-1.5 lg:py-0"
                            >
                              <ArrowDown
                                size={16}
                                weight="regular"
                                className="lg:hidden"
                              />
                              <ArrowRight
                                size={16}
                                weight="regular"
                                className="hidden lg:block"
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key Engineering Trade-offs */}
                  <div
                    data-testid="engineering-tradeoffs"
                    className="rounded-2xl border border-zinc-800/90 bg-[#0D0D12] p-5"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
                      <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                        Key Engineering Trade-offs
                      </h5>
                      <span className="font-mono text-[11px] text-zinc-500">
                        Design Rationale
                      </span>
                    </div>
                    <ul className="mt-4 space-y-3">
                      {project.engineeringTradeoffs.map((tradeoff, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-blue-500/35 bg-blue-500/10 font-mono text-[10px] font-semibold text-blue-300">
                            {idx + 1}
                          </span>
                          <span>{tradeoff}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Engineering Decisions */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {project.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-zinc-800/90 bg-[#101014] p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-xs font-semibold text-blue-400">
                            0{idx + 1}
                          </span>
                          <p className="text-sm leading-relaxed text-zinc-300">
                            {item}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
