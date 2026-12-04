import {
  LockKey,
  ShieldCheck,
  FileCode,
  Sparkle,
  CheckCircle,
  Cpu,
  Terminal,
  Database,
} from '@phosphor-icons/react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectMockupProps {
  slug: ProjectItem['slug'];
}

export function ProjectMockup({ slug }: ProjectMockupProps) {
  if (slug === 'cipherdrop') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#090A0F] p-3.5 text-[10px] text-zinc-300 select-none sm:p-4">
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
          <div className="flex items-center gap-1.5 font-mono text-zinc-200">
            <LockKey size={13} weight="duotone" className="text-blue-400" />
            <span>AES-256-GCM Vault</span>
          </div>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-400">
            ZERO-KNOWLEDGE
          </span>
        </div>

        <div className="my-2 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 space-y-1.5 rounded-lg border border-zinc-800 bg-[#101219] p-2.5">
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
              <span>ENCRYPTED BLOB</span>
              <span className="text-blue-400">B2 Vault</span>
            </div>
            <div className="truncate rounded bg-zinc-950 px-2 py-1 font-mono text-[9px] text-zinc-300">
              #k=9fA2c7eB41d0...8eQ9
            </div>
            <div className="flex items-center gap-1.5 pt-1 text-[9px] text-zinc-400">
              <ShieldCheck size={12} weight="duotone" className="text-emerald-400" />
              <span>ClamAV BullMQ Worker: Clean</span>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-zinc-800 bg-[#101219] p-2.5">
            <span className="font-mono text-[9px] text-zinc-400">HMAC INDEX</span>
            <div className="space-y-1 font-mono text-[8.5px]">
              <div className="flex justify-between text-zinc-300">
                <span>Key Host</span>
                <span className="text-blue-400">Client Only</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>Scan Queue</span>
                <span className="text-emerald-400">0.14s</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>Grafana</span>
                <span className="text-zinc-200">99.98%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-md border border-zinc-800/80 bg-[#0D0F16] px-2.5 py-1.5 font-mono text-[9px] text-zinc-400">
          <span>Web Crypto API · SHA-256 Digest Verified</span>
          <span className="text-blue-400">256-bit</span>
        </div>
      </div>
    );
  }

  if (slug === 'nexus') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#090A0F] p-3.5 text-[10px] text-zinc-300 select-none sm:p-4">
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
          <div className="flex items-center gap-1.5 font-mono text-zinc-200">
            <Database size={13} weight="duotone" className="text-blue-400" />
            <span>Nexus CMS · RBAC Console</span>
          </div>
          <span className="font-mono text-[9px] text-zinc-400">30+ Swagger APIs</span>
        </div>

        <div className="my-2 grid grid-cols-12 gap-2.5">
          <div className="col-span-4 space-y-1 rounded-lg border border-zinc-800 bg-[#101219] p-2 font-mono text-[9px]">
            <div className="rounded bg-blue-500/15 px-1.5 py-1 text-blue-300">
              Collections
            </div>
            <div className="px-1.5 py-0.5 text-zinc-400">RBAC Policies</div>
            <div className="px-1.5 py-0.5 text-zinc-400">BullMQ Jobs</div>
            <div className="px-1.5 py-0.5 text-zinc-400">Cloudinary CDN</div>
          </div>

          <div className="col-span-8 flex flex-col justify-between rounded-lg border border-zinc-800 bg-[#101219] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-400">PERFORMANCE TELEMETRY</span>
              <span className="font-mono text-[9px] text-emerald-400">Dockerized</span>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <div className="rounded border border-zinc-800/90 bg-zinc-950/90 p-1.5">
                <div className="font-mono text-xs font-semibold text-zinc-100">-40%</div>
                <div className="text-[8.5px] text-zinc-400">Asset Load Time</div>
              </div>
              <div className="rounded border border-zinc-800/90 bg-zinc-950/90 p-1.5">
                <div className="font-mono text-xs font-semibold text-blue-400">-50%</div>
                <div className="text-[8.5px] text-zinc-400">MongoDB Latency</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-md border border-zinc-800/80 bg-[#0D0F16] px-2.5 py-1.5 font-mono text-[9px] text-zinc-400">
          <span>JWT + OAuth + Redis OTP · DOMPurify Active</span>
          <span className="text-emerald-400">99.9% Queue</span>
        </div>
      </div>
    );
  }

  if (slug === 'graph-cv') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#090A0F] p-3.5 text-[10px] text-zinc-300 select-none sm:p-4">
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
          <div className="flex items-center gap-1.5 font-mono text-zinc-200">
            <FileCode size={13} weight="duotone" className="text-blue-400" />
            <span>Graph CV · Monaco LaTeX + ATS</span>
          </div>
          <span className="font-mono text-[9px] text-blue-300">LangGraph Agent</span>
        </div>

        <div className="my-2 grid grid-cols-12 gap-2.5">
          {/* Left miniature Monaco editor */}
          <div className="col-span-7 space-y-1 rounded-lg border border-zinc-800 bg-[#0D0F14] p-2.5 font-mono text-[8.5px] leading-relaxed">
            <div className="text-blue-400">\section&#123;EXPERIENCE&#125;</div>
            <div className="text-zinc-300">\resumeItem&#123;Orchestrated BullMQ</div>
            <div className="text-zinc-400">  workers for 99.9\% reliability&#125;</div>
            <div className="text-emerald-400">% +14% ATS keyword match</div>
          </div>

          {/* Right ATS score panel */}
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-zinc-800 bg-[#101219] p-2.5">
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
              <span>ATS SCORE</span>
              <Sparkle size={11} weight="duotone" className="text-blue-400" />
            </div>
            <div className="my-1 font-mono text-xl font-bold tracking-tight text-zinc-50 tabular-nums">
              96<span className="text-xs font-normal text-zinc-500">/100</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-blue-600 to-blue-400" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-md border border-zinc-800/80 bg-[#0D0F16] px-2.5 py-1.5 font-mono text-[9px] text-zinc-400">
          <span>100% Layout Retention · Zero Server TeX</span>
          <span className="text-blue-400">Free / Pro</span>
        </div>
      </div>
    );
  }

  // apex-builder
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#090A0F] p-3.5 text-[10px] text-zinc-300 select-none sm:p-4">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
        <div className="flex items-center gap-1.5 font-mono text-zinc-200">
          <Cpu size={13} weight="duotone" className="text-blue-400" />
          <span>Apex Builder · E2B Sandbox</span>
        </div>
        <span className="font-mono text-[9px] text-emerald-400">99 Lighthouse</span>
      </div>

      <div className="my-2 grid grid-cols-12 gap-2.5">
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-zinc-800 bg-[#101219] p-2.5">
          <div className="flex items-center gap-1 font-mono text-[9px] text-zinc-400">
            <Terminal size={11} weight="regular" className="text-blue-400" />
            <span>INNGEST FLOW</span>
          </div>
          <div className="space-y-1.5 pt-1 text-[8.5px]">
            <div className="flex items-center gap-1.5 text-zinc-200">
              <CheckCircle size={11} weight="duotone" className="text-emerald-400" />
              <span>Context Diff (-70%)</span>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-200">
              <CheckCircle size={11} weight="duotone" className="text-emerald-400" />
              <span>Rate Check &lt;15ms</span>
            </div>
            <div className="flex items-center gap-1.5 text-blue-300">
              <CheckCircle size={11} weight="duotone" className="text-blue-400" />
              <span>E2B Hot Mount</span>
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-zinc-800 bg-[#0D0F14] p-2.5">
          <div className="flex items-center justify-between font-mono text-[8.5px] text-zinc-400">
            <span>SANDBOX PREVIEW</span>
            <span className="text-blue-400">sub-2s</span>
          </div>
          <div className="my-1.5 space-y-1.5">
            <div className="h-2.5 w-2/3 rounded bg-zinc-800" />
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-7 rounded border border-blue-500/30 bg-blue-500/10" />
              <div className="h-7 rounded border border-zinc-800 bg-zinc-900" />
              <div className="h-7 rounded border border-zinc-800 bg-zinc-900" />
            </div>
          </div>
          <div className="font-mono text-[8.5px] text-zinc-400">
            Next.js · Clerk · PostgreSQL
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-md border border-zinc-800/80 bg-[#0D0F16] px-2.5 py-1.5 font-mono text-[9px] text-zinc-400">
        <span>State-Aware Gemini Context · 10k+ Checks</span>
        <span className="text-blue-400">99.99% SLA</span>
      </div>
    </div>
  );
}
