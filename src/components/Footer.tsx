import { Terminal } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-400/15 bg-obsidian/90 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-neural/35 bg-neural/10 text-neural">
            <Terminal className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-slate-100">
              {PROFILE_DATA.fullName}
            </p>
            <p className="text-[11px] font-mono text-slate-400">
              AI &amp; Workflow Automation Engineer &bull; Dhaka, Bangladesh
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
          <a href="#pipeline" className="hover:text-neural transition-colors">
            n8n Pipeline
          </a>
          <a href="#projects" className="hover:text-neural transition-colors">
            Systems
          </a>
          <a href="#services" className="hover:text-neural transition-colors">
            Services
          </a>
          <a href="#contact" className="hover:text-neural transition-colors">
            Contact
          </a>
        </div>

        <p className="text-xs font-mono text-slate-500">
          &copy; {year} {PROFILE_DATA.shortName}. Engineered with React, Three.js &amp; Tailwind.
        </p>
      </div>
    </footer>
  );
}
