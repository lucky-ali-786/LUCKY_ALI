import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  DownloadSimple,
  Check,
  ArrowUpRight,
  FileText,
  FilePdf,
  Briefcase,
  GraduationCap,
  Trophy,
} from '@phosphor-icons/react';
import {
  ACHIEVEMENTS,
  PROFILE,
  PROJECTS,
  RESUME_FILENAME,
  RESUME_UPDATED_LABEL,
  RESUME_URL,
  SKILL_GROUPS,
  TIMELINE_ENTRIES,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadResume: () => Promise<void>;
}

export function ResumeModal({
  isOpen,
  onClose,
  onDownloadResume,
}: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('summary');
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  useEffect(() => {
    if (!isOpen) {
      setDownloadState('idle');
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadClick = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    await onDownloadResume();
    setDownloadState('done');
    window.setTimeout(() => {
      setDownloadState('idle');
    }, 2400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Lucky Ali Resume Quick-View"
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
            className="glass-surface flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-zinc-700/80 bg-[#0B0B0F] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-[#0E0E13] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/35 bg-blue-500/10">
                  <FileText size={17} weight="duotone" className="text-blue-400" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-zinc-50">
                      {PROFILE.name} — Resume
                    </h3>
                    <span
                      data-testid="resume-updated-badge"
                      className="rounded-md border border-zinc-800 bg-[#0A0A0E] px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-400"
                    >
                      {RESUME_UPDATED_LABEL}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-zinc-400">
                    B.Tech CSE · BIT Mesra · 9.06 CGPA
                  </p>
                </div>
              </div>

              {/* View Switcher */}
              <div
                role="tablist"
                aria-label="Resume view mode"
                className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-[#08080B] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'summary'}
                  onClick={() => setViewMode('summary')}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    viewMode === 'summary'
                      ? 'border border-blue-500/40 bg-blue-600/20 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <FileText size={14} weight="regular" />
                  <span>Executive Summary</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'pdf'}
                  onClick={() => setViewMode('pdf')}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    viewMode === 'pdf'
                      ? 'border border-blue-500/40 bg-blue-600/20 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <FilePdf size={14} weight="regular" />
                  <span>Original PDF</span>
                </button>
              </div>

              {/* Download & Close */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  disabled={downloadState === 'downloading'}
                  className="btn-cobalt inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold text-white disabled:opacity-75"
                >
                  {downloadState === 'done' ? (
                    <>
                      <Check size={15} weight="regular" />
                      <span>Downloaded</span>
                    </>
                  ) : (
                    <>
                      <DownloadSimple size={15} weight="regular" />
                      <span>
                        {downloadState === 'downloading'
                          ? 'Downloading…'
                          : 'Download PDF'}
                      </span>
                    </>
                  )}
                </button>
                <a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open or save Lucky_Ali_Resume.pdf in new tab"
                  className="hidden h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white sm:inline-flex"
                >
                  <ArrowUpRight size={15} weight="regular" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <X size={17} weight="regular" />
                </button>
              </div>
            </div>

            {/* Body */}
            {viewMode === 'pdf' ? (
              <div className="flex flex-1 flex-col bg-[#08080B]">
                <iframe
                  src={`${RESUME_URL}#view=FitH`}
                  title="Lucky Ali Resume PDF"
                  className="h-[72vh] w-full border-0 bg-zinc-900"
                />
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-5 sm:p-7">
                <div className="space-y-6">
                  {/* Top Identity Banner */}
                  <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-5 sm:flex-row sm:items-end">
                    <div>
                      <h4 className="text-2xl font-extrabold tracking-[-0.03em] text-zinc-50">
                        {PROFILE.name}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-blue-400">
                        {PROFILE.roles.join(' · ')}
                      </p>
                    </div>
                    <div className="space-y-1 font-mono text-xs text-zinc-400 sm:text-right">
                      <div>{PROFILE.email}</div>
                      <div>
                        {PROFILE.phone} · {PROFILE.location}
                      </div>
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                      <Briefcase size={15} weight="duotone" />
                      <span>Experience</span>
                    </div>
                    {TIMELINE_ENTRIES.filter((t) => t.type === 'work').map(
                      (job) => (
                        <div
                          key={job.id}
                          className="mt-3 rounded-xl border border-zinc-800 bg-[#101015] p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div className="font-semibold text-zinc-100">
                              {job.roleOrDegree} — {job.organization}
                            </div>
                            <div className="font-mono text-xs text-zinc-400">
                              {job.period} · {job.location}
                            </div>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-400">
                            {job.highlights?.map((h, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="text-blue-400">•</span>
                                <span>{h.text}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    )}
                  </div>

                  {/* Education */}
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                      <GraduationCap size={15} weight="duotone" />
                      <span>Education</span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {TIMELINE_ENTRIES.filter((t) => t.type === 'education').map(
                        (edu) => (
                          <div
                            key={edu.id}
                            className="rounded-xl border border-zinc-800 bg-[#101015] p-4"
                          >
                            <div className="font-semibold text-zinc-100">
                              {edu.organization}
                            </div>
                            <div className="mt-0.5 text-xs text-zinc-400">
                              {edu.roleOrDegree}
                            </div>
                            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-blue-400">
                              <span>{edu.badge}</span>
                              <span className="text-zinc-500">{edu.period}</span>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Selected Projects */}
                  <div>
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                      Flagship Projects
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {PROJECTS.map((project) => (
                        <div
                          key={project.id}
                          className="rounded-xl border border-zinc-800 bg-[#101015] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-zinc-100">
                              {project.title}
                            </span>
                            <span className="font-mono text-[10px] text-blue-400">
                              {project.subtitle}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                            {project.metricHighlight}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements & Core Skills */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-zinc-800 bg-[#101015] p-4">
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                        <Trophy size={15} weight="duotone" />
                        <span>Highlights</span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-300">
                        <li>• Solved 1,600+ DSA problems (LeetCode, CF, GFG)</li>
                        {ACHIEVEMENTS.map((a) => (
                          <li key={a.id}>
                            • {a.title}: {a.metric} ({a.subtitle})
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-[#101015] p-4">
                      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                        Core Stack
                      </div>
                      <div className="mt-2.5 space-y-1.5 text-xs text-zinc-400">
                        {SKILL_GROUPS.map((group) => (
                          <div key={group.id}>
                            <span className="font-medium text-zinc-200">
                              {group.title}:{' '}
                            </span>
                            <span>{group.items.slice(0, 7).join(', ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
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
