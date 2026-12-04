import { ArrowLeft, TerminalWindow } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';

interface NotFoundProps {
  onReturnHome: () => void;
}

export function NotFound({ onReturnHome }: NotFoundProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#060608] px-4 text-[#FAFAFA]">
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="hero-cobalt-spotlight pointer-events-none absolute inset-0"
      />

      <main
        data-testid="not-found-view"
        className="glass-surface relative z-10 w-full max-w-md rounded-2xl p-7 text-center sm:p-9"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 font-mono text-sm font-bold text-blue-400">
          {PROFILE.monogram}
        </div>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#0C0C10] px-3 py-1 font-mono text-xs font-medium tracking-wider text-blue-400">
          <TerminalWindow size={14} weight="duotone" className="text-blue-400" />
          <span>404 // ROUTE NOT FOUND</span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-zinc-50">
          Page outside portfolio scope
        </h1>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          This path does not exist on {PROFILE.name}&rsquo;s portfolio. Return to the main showcase to explore systems, architecture diagrams, and notes.
        </p>

        <button
          type="button"
          onClick={onReturnHome}
          data-testid="back-to-portfolio-btn"
          className="btn-cobalt mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} weight="regular" />
          <span>Back to Portfolio</span>
        </button>
      </main>
    </div>
  );
}
