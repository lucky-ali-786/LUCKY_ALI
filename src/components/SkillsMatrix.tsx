import { motion } from 'framer-motion';
import {
  CodeSimple,
  Brain,
  Database,
  CloudCheck,
} from '@phosphor-icons/react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio';

function SkillGroupIcon({ icon }: { icon: SkillGroup['icon'] }) {
  switch (icon) {
    case 'code':
      return <CodeSimple size={20} weight="duotone" className="text-blue-400" />;
    case 'brain':
      return <Brain size={20} weight="duotone" className="text-blue-400" />;
    case 'database':
      return <Database size={20} weight="duotone" className="text-blue-400" />;
    case 'cloud':
      return <CloudCheck size={20} weight="duotone" className="text-blue-400" />;
  }
}

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-20 border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-blue-400">
            03 // TECHNICAL ARCHITECTURE &amp; SKILLS
          </p>
          <h2 className="mt-2.5 text-balance text-3xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            Production Stack &amp; Core Foundations
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface glass-surface-hover flex flex-col rounded-2xl p-5"
            >
              <div className="flex items-center gap-3 border-b border-zinc-800/80 pb-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-[#0B0B0F] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                  <SkillGroupIcon icon={group.icon} />
                </span>
                <div>
                  <h3 className="text-sm font-bold tracking-[-0.01em] text-zinc-100">
                    {group.title}
                  </h3>
                  <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                    {group.items.length} technologies
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-800 bg-[#0C0C10] px-2.5 py-1.5 font-mono text-[11.5px] font-medium text-zinc-300 transition-colors hover:border-blue-500/40 hover:text-zinc-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
