import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  BookOpenText,
  Code,
  Clock,
  Tag,
} from '@phosphor-icons/react';
import { ENGINEERING_NOTES, type EngineeringNote } from '../data/portfolio';

interface EngineeringNotesDrawerProps {
  isOpen: boolean;
  activeNoteId: string;
  onSelectNote: (noteId: string) => void;
  onClose: () => void;
}

export function EngineeringNotesDrawer({
  isOpen,
  activeNoteId,
  onSelectNote,
  onClose,
}: EngineeringNotesDrawerProps) {
  const activeNote: EngineeringNote =
    ENGINEERING_NOTES.find((note) => note.id === activeNoteId) ??
    ENGINEERING_NOTES[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Engineering Notes"
          data-testid="engineering-notes-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#040406]/80 backdrop-blur-md"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface flex h-full w-full max-w-2xl flex-col border-y-0 border-r-0 border-l border-zinc-800 bg-[#0B0B0F] shadow-[-24px_0_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header Toolbar */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-800 bg-[#0E0E13] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10">
                  <BookOpenText
                    size={18}
                    weight="duotone"
                    className="text-blue-400"
                  />
                </span>
                <div>
                  <h2 className="text-sm font-bold tracking-[-0.01em] text-zinc-50">
                    Engineering Notes
                  </h2>
                  <p className="font-mono text-[11px] text-zinc-400">
                    Concise system design write-ups ({ENGINEERING_NOTES.length})
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Engineering Notes"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/90 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <X size={17} weight="regular" />
              </button>
            </div>

            {/* Note Selector Tabs */}
            <div
              role="tablist"
              aria-label="Select engineering note"
              className="grid grid-cols-1 gap-2 border-b border-zinc-800/80 bg-[#0A0A0E] p-3 sm:grid-cols-2 sm:px-5"
            >
              {ENGINEERING_NOTES.map((note, idx) => {
                const isSelected = note.id === activeNote.id;
                return (
                  <button
                    key={note.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectNote(note.id)}
                    className={`flex flex-col rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-blue-500/45 bg-blue-600/15 text-zinc-50'
                        : 'border-zinc-800/90 bg-[#101015] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-blue-400">
                      0{idx + 1} · {note.projectRef}
                    </span>
                    <span className="mt-1 line-clamp-1 text-xs font-semibold">
                      {note.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Reader Content */}
            <article className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-blue-300">
                  <Tag size={13} weight="duotone" className="text-blue-400" />
                  <span>{activeNote.projectRef}</span>
                </span>
                <span aria-hidden="true" className="text-zinc-700">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} weight="regular" className="text-zinc-500" />
                  <span>{activeNote.readTime}</span>
                </span>
                <span aria-hidden="true" className="text-zinc-700">
                  •
                </span>
                <span>{activeNote.dateLabel}</span>
              </div>

              <h3 className="mt-3 text-balance text-2xl font-bold tracking-[-0.025em] text-zinc-50">
                {activeNote.title}
              </h3>

              <p className="mt-3 border-b border-zinc-800/80 pb-5 text-sm leading-relaxed text-zinc-400">
                {activeNote.summary}
              </p>

              <div className="mt-6 space-y-6">
                {activeNote.sections.map((section) => (
                  <section key={section.heading}>
                    <h4 className="text-sm font-semibold tracking-[-0.01em] text-zinc-100">
                      {section.heading}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.72] text-zinc-400">
                      {section.body}
                    </p>

                    {section.codeBlock && (
                      <div className="mt-3.5 overflow-hidden rounded-xl border border-zinc-800 bg-[#07070A]">
                        <div className="flex items-center gap-2 border-b border-zinc-800/80 bg-[#0D0D12] px-3.5 py-2 font-mono text-[11px] text-zinc-400">
                          <Code
                            size={13}
                            weight="duotone"
                            className="text-blue-400"
                          />
                          <span>{section.codeBlock.label}</span>
                        </div>
                        <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-blue-100/90">
                          <code>{section.codeBlock.code}</code>
                        </pre>
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </article>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-zinc-800 bg-[#0E0E13] px-5 py-3 font-mono text-[11px] text-zinc-500">
              <span>System Note · {activeNote.projectRef}</span>
              <span>ESC to close</span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
