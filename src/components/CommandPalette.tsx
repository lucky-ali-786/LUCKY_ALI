import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlass,
  Compass,
  Globe,
  GitBranch,
  Copy,
  FileText,
  GithubLogo,
  Code,
  LinkedinLogo,
  Phone,
  ArrowElbowDownLeft,
  X,
  BookOpenText,
  Flask,
} from '@phosphor-icons/react';
import {
  ENGINEERING_NOTES,
  OTHER_EXPERIMENTS,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolio';
import {
  filterCommandItems,
  type CommandActionItem,
} from '../utils/portfolioUtils';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenProject: (project: ProjectItem, tab: 'preview' | 'architecture') => void;
  onOpenResume: () => void;
  onDownloadResume: () => void;
  onCopyText: (value: string, label: string) => void;
  onOpenEngineeringNote: (noteId: string) => void;
  onOpenOtherExperiments: () => void;
}

interface ExecutableCommand extends CommandActionItem {
  iconType:
    | 'nav'
    | 'preview'
    | 'arch'
    | 'copy'
    | 'phone'
    | 'resume'
    | 'github'
    | 'leetcode'
    | 'linkedin'
    | 'note'
    | 'experiments';
  run: () => void;
}

function CommandIcon({ type }: { type: ExecutableCommand['iconType'] }) {
  switch (type) {
    case 'nav':
      return <Compass size={16} weight="regular" className="text-zinc-400" />;
    case 'preview':
      return <Globe size={16} weight="regular" className="text-blue-400" />;
    case 'arch':
      return <GitBranch size={16} weight="regular" className="text-blue-400" />;
    case 'copy':
      return <Copy size={16} weight="regular" className="text-emerald-400" />;
    case 'phone':
      return <Phone size={16} weight="regular" className="text-emerald-400" />;
    case 'resume':
      return <FileText size={16} weight="regular" className="text-blue-400" />;
    case 'github':
      return <GithubLogo size={16} weight="regular" className="text-zinc-300" />;
    case 'leetcode':
      return <Code size={16} weight="regular" className="text-zinc-300" />;
    case 'linkedin':
      return <LinkedinLogo size={16} weight="regular" className="text-zinc-300" />;
    case 'note':
      return <BookOpenText size={16} weight="duotone" className="text-blue-400" />;
    case 'experiments':
      return <Flask size={16} weight="duotone" className="text-blue-400" />;
  }
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onOpenProject,
  onOpenResume,
  onDownloadResume,
  onCopyText,
  onOpenEngineeringNote,
  onOpenOtherExperiments,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allCommands = useMemo<ExecutableCommand[]>(() => {
    const navCommands: ExecutableCommand[] = [
      {
        id: 'nav-projects',
        label: 'Go to Projects',
        subtitle: 'CipherDrop, Nexus, Graph CV, Apex Builder',
        group: 'Navigation',
        keywords: ['work', 'systems', 'live', 'portfolio'],
        iconType: 'nav',
        run: () => onNavigate('projects'),
      },
      {
        id: 'nav-coding',
        label: 'Go to Coding & Achievements',
        subtitle: '1,600+ DSA, Flipkart GRiD 8.0, LeetCode Contest 181',
        group: 'Navigation',
        keywords: ['dsa', 'heatmap', 'leetcode', 'grid', 'jee'],
        iconType: 'nav',
        run: () => onNavigate('coding'),
      },
      {
        id: 'nav-skills',
        label: 'Go to Skills Matrix',
        subtitle: 'Languages, Full-Stack, Agentic AI, Databases & DevOps',
        group: 'Navigation',
        keywords: ['stack', 'tech', 'langgraph', 'redis', 'docker'],
        iconType: 'nav',
        run: () => onNavigate('skills'),
      },
      {
        id: 'nav-timeline',
        label: 'Go to Timeline',
        subtitle: 'Betiyan Nidhi Limited internship & BIT Mesra',
        group: 'Navigation',
        keywords: ['experience', 'education', 'bnl', 'cgpa'],
        iconType: 'nav',
        run: () => onNavigate('timeline'),
      },
      {
        id: 'nav-contact',
        label: 'Go to Contact',
        subtitle: 'Email, phone & availability for engineering roles',
        group: 'Navigation',
        keywords: ['hire', 'email', 'reach', 'ranchi'],
        iconType: 'nav',
        run: () => onNavigate('contact'),
      },
    ];

    const projectCommands: ExecutableCommand[] = PROJECTS.flatMap((project) => {
      const items: ExecutableCommand[] = [];
      if (project.hasPublicLiveDemo) {
        items.push({
          id: `proj-preview-${project.id}`,
          label: `${project.title} — Live Preview`,
          subtitle: project.subtitle,
          group: 'Projects',
          keywords: [...project.techStack, ...project.categories, 'demo', 'live'],
          iconType: 'preview',
          run: () => onOpenProject(project, 'preview'),
        });
      }
      items.push({
        id: `proj-arch-${project.id}`,
        label: `${project.title} — System Architecture`,
        subtitle: `Inspect pipeline & metrics for ${project.title}`,
        group: 'Projects',
        keywords: [...project.techStack, 'diagram', 'architecture', 'flow'],
        iconType: 'arch',
        run: () => onOpenProject(project, 'architecture'),
      });
      return items;
    });

    projectCommands.push({
      id: 'proj-other-experiments',
      label: 'Other Experiments — View more builds',
      subtitle: OTHER_EXPERIMENTS.map((item) => item.title).join(', '),
      group: 'Projects',
      keywords: [
        'experiments',
        'more',
        'builds',
        'spark cli',
        'rag',
        'voice',
        'leetcode',
        'drawer',
      ],
      iconType: 'experiments',
      run: () => onOpenOtherExperiments(),
    });

    const noteCommands: ExecutableCommand[] = ENGINEERING_NOTES.map((note) => ({
      id: `note-${note.id}`,
      label: `Engineering Note: ${note.title}`,
      subtitle: `${note.projectRef} · ${note.readTime}`,
      group: 'Quick Actions',
      keywords: [
        'notes',
        'engineering',
        'writeup',
        'article',
        'crypto',
        'langgraph',
        'bullmq',
        note.projectRef.toLowerCase(),
      ],
      iconType: 'note',
      run: () => onOpenEngineeringNote(note.id),
    }));

    const quickCommands: ExecutableCommand[] = [
      ...noteCommands,
      {
        id: 'action-resume',
        label: 'Open Resume Quick-View',
        subtitle: 'Inspect executive summary or original PDF',
        group: 'Quick Actions',
        keywords: ['cv', 'pdf', 'view'],
        iconType: 'resume',
        run: () => onOpenResume(),
      },
      {
        id: 'action-download-resume',
        label: 'Download Resume PDF',
        subtitle: 'Save Lucky_Ali_Resume.pdf directly',
        group: 'Quick Actions',
        keywords: ['cv', 'pdf', 'download', 'resume'],
        iconType: 'resume',
        run: () => onDownloadResume(),
      },
      {
        id: 'action-copy-email',
        label: 'Copy Email Address',
        subtitle: PROFILE.email,
        group: 'Quick Actions',
        keywords: ['mail', 'clipboard', 'contact'],
        iconType: 'copy',
        run: () => onCopyText(PROFILE.email, 'Email address'),
      },
      {
        id: 'action-copy-phone',
        label: 'Copy Phone Number',
        subtitle: PROFILE.phone,
        group: 'Quick Actions',
        keywords: ['call', 'mobile', 'clipboard'],
        iconType: 'phone',
        run: () => onCopyText(PROFILE.phone, 'Phone number'),
      },
      {
        id: 'action-github',
        label: 'Open GitHub Profile',
        subtitle: `github.com/${PROFILE.socials.github.handle}`,
        group: 'Quick Actions',
        keywords: ['code', 'repos', 'open source'],
        iconType: 'github',
        run: () => {
          const anchor = document.createElement('a');
          anchor.href = PROFILE.socials.github.url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.click();
        },
      },
      {
        id: 'action-leetcode',
        label: 'Open LeetCode Profile',
        subtitle: `leetcode.com/u/${PROFILE.socials.leetcode.handle}`,
        group: 'Quick Actions',
        keywords: ['dsa', 'contest', 'algorithms'],
        iconType: 'leetcode',
        run: () => {
          const anchor = document.createElement('a');
          anchor.href = PROFILE.socials.leetcode.url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.click();
        },
      },
      {
        id: 'action-linkedin',
        label: 'Open LinkedIn Profile',
        subtitle: 'Connect with Lucky Ali on LinkedIn',
        group: 'Quick Actions',
        keywords: ['social', 'network', 'recruiter'],
        iconType: 'linkedin',
        run: () => {
          const anchor = document.createElement('a');
          anchor.href = PROFILE.socials.linkedin.url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.click();
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...quickCommands];
  }, [
    onCopyText,
    onDownloadResume,
    onNavigate,
    onOpenEngineeringNote,
    onOpenOtherExperiments,
    onOpenProject,
    onOpenResume,
  ]);

  const filtered = useMemo(
    () => filterCommandItems(allCommands, query),
    [allCommands, query]
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const cmd = filtered[selectedIndex];
        onClose();
        cmd.run();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filtered, isOpen, onClose, selectedIndex]);

  const grouped = useMemo(() => {
    const groups: { name: CommandActionItem['group']; items: { cmd: ExecutableCommand; globalIndex: number }[] }[] = [];
    const order: CommandActionItem['group'][] = ['Navigation', 'Projects', 'Quick Actions'];

    for (const groupName of order) {
      const matches = filtered
        .map((cmd, globalIndex) => ({ cmd, globalIndex }))
        .filter((entry) => entry.cmd.group === groupName);
      if (matches.length > 0) {
        groups.push({ name: groupName, items: matches });
      }
    }
    return groups;
  }, [filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#040406]/80 px-4 pt-[10vh] backdrop-blur-md sm:pt-[14vh]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface w-full max-w-xl overflow-hidden rounded-2xl border-zinc-700/80 bg-[#0D0D12] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3.5">
              <MagnifyingGlass
                size={18}
                weight="regular"
                className="shrink-0 text-blue-400"
              />
              <label htmlFor="command-palette-input" className="sr-only">
                Search sections, projects, or actions
              </label>
              <input
                ref={inputRef}
                id="command-palette-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or section…"
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Command Palette"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-100"
              >
                <X size={14} weight="regular" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[56vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="py-12 text-center text-sm text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      {group.name}
                    </div>
                    <div className="space-y-0.5">
                      {group.items.map(({ cmd, globalIndex }) => {
                        const active = globalIndex === selectedIndex;
                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                            onClick={() => {
                              onClose();
                              cmd.run();
                            }}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              active
                                ? 'border border-blue-500/35 bg-blue-600/15 text-zinc-50'
                                : 'border border-transparent text-zinc-300 hover:bg-zinc-900/80'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#0A0A0E]">
                                <CommandIcon type={cmd.iconType} />
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium">
                                  {cmd.label}
                                </div>
                                <div className="truncate text-xs text-zinc-500">
                                  {cmd.subtitle}
                                </div>
                              </div>
                            </div>

                            {active && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded border border-blue-500/30 bg-blue-500/10 px-1.5 py-0.5 font-mono text-[10px] text-blue-300">
                                <ArrowElbowDownLeft size={11} weight="regular" />
                                <span>Run</span>
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Keyboard Hints Footer */}
            <div className="flex items-center justify-between border-t border-zinc-800 bg-[#0A0A0E] px-4 py-2.5 font-mono text-[11px] text-zinc-500">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
