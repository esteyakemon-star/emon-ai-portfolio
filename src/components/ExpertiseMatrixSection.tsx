import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Workflow,
  Brain,
  PlugZap,
  BarChart3,
  Server,
  Layers,
} from 'lucide-react';
import { EXPERTISE_CATEGORIES } from '../data/portfolioData';
import { GlassCard } from './ui/GlassCard';
import { SectionHeading } from './ui/SectionHeading';

const CATEGORY_ICONS: Record<string, typeof Workflow> = {
  orchestration: Workflow,
  multimodel: Brain,
  apis: PlugZap,
  datascience: BarChart3,
  devops: Server,
};

export function ExpertiseMatrixSection() {
  const [activeTabId, setActiveTabId] = useState<string>(EXPERTISE_CATEGORIES[0].id);
  const activeCategory =
    EXPERTISE_CATEGORIES.find((cat) => cat.id === activeTabId) ??
    EXPERTISE_CATEGORIES[0];

  const ActiveIcon = CATEGORY_ICONS[activeCategory.id] ?? Layers;

  return (
    <section id="expertise" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities Matrix"
          title="Core Expertise & API Integration Stack"
          subtitle="Five production-tested domains spanning modular n8n orchestration, multi-model LLMs, deep API integrations, Data Science & MIS analytics, and self-hosted Linux DevOps."
          accent="violet"
        />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Expertise categories"
          className="flex flex-wrap gap-2.5 mb-8"
        >
          {EXPERTISE_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Layers;
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveTabId(category.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'border-neural/60 bg-neural/15 text-neural shadow-neural-glow'
                    : 'border-slate-400/15 bg-surface/65 text-slate-300 hover:border-slate-400/35 hover:text-slate-100'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{category.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Bento Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left Summary Card */}
            <GlassCard
              accent={activeCategory.accent}
              className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-neural/35 bg-neural/10 text-neural mb-5">
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <p className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  {activeCategory.label}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-50 leading-snug">
                  {activeCategory.headline}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeCategory.description}
                </p>
              </div>

              <div className="mt-8 border-t border-slate-400/15 pt-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Verified Tools &amp; Protocols
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeCategory.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-lg border border-slate-400/20 bg-obsidian/75 px-2.5 py-1 text-xs font-mono text-slate-200"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* Right 2x2 Bento Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeCategory.items.map((item, idx) => (
                <GlassCard
                  key={item.name}
                  accent={idx % 2 === 0 ? 'neural' : 'violet'}
                  className="p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono text-slate-500">
                        0{idx + 1}
                      </span>
                      <span className="rounded-full border border-neural/30 bg-neural/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-neural">
                        {item.level}
                      </span>
                    </div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-slate-100 leading-snug">
                      {item.name}
                    </h4>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
