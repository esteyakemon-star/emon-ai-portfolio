import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Webhook,
  BrainCircuit,
  GitBranch,
  DatabaseZap,
  Play,
  Pause,
  CheckCircle2,
  Activity,
  TerminalSquare,
} from 'lucide-react';
import { PIPELINE_NODES, type PipelineNode } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

const NODE_ICONS: Record<string, typeof Webhook> = {
  trigger: Webhook,
  'ai-brain': BrainCircuit,
  router: GitBranch,
  outputs: DatabaseZap,
};

const ACCENT_CLASSES: Record<
  PipelineNode['accent'],
  {
    ring: string;
    badge: string;
    iconBg: string;
    glow: string;
    stroke: string;
  }
> = {
  coral: {
    ring: 'border-coral/70 shadow-coral-glow',
    badge: 'text-coral bg-coral/15 border-coral/35',
    iconBg: 'bg-coral/15 text-coral border-coral/35',
    glow: 'from-coral/25 via-coral/5 to-transparent',
    stroke: '#FF6D5A',
  },
  neural: {
    ring: 'border-neural/70 shadow-neural-glow',
    badge: 'text-neural bg-neural/15 border-neural/35',
    iconBg: 'bg-neural/15 text-neural border-neural/35',
    glow: 'from-neural/25 via-neural/5 to-transparent',
    stroke: '#00F5D4',
  },
  violet: {
    ring: 'border-violet/70 shadow-violet-glow',
    badge: 'text-violet-300 bg-violet/20 border-violet/45',
    iconBg: 'bg-violet/20 text-violet-300 border-violet/45',
    glow: 'from-violet/25 via-violet/5 to-transparent',
    stroke: '#7C3AED',
  },
  emerald: {
    ring: 'border-emerald-400/70 shadow-neural-glow',
    badge: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/35',
    iconBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    glow: 'from-emerald-400/25 via-emerald-400/5 to-transparent',
    stroke: '#34D399',
  },
};

function SvgConnector({
  active,
  fromColor,
  toColor,
  index,
}: {
  active: boolean;
  fromColor: string;
  toColor: string;
  index: number;
}) {
  const gradId = `pipe-grad-${index}`;
  return (
    <div className="hidden lg:flex items-center justify-center w-14 shrink-0 relative">
      <svg
        viewBox="0 0 80 40"
        className="w-full h-10 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={fromColor} stopOpacity={active ? 0.95 : 0.45} />
            <stop offset="100%" stopColor={toColor} stopOpacity={active ? 0.95 : 0.45} />
          </linearGradient>
        </defs>
        {/* Base bezier path */}
        <path
          d="M 2 20 C 26 20, 54 20, 78 20"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={active ? 2.8 : 1.8}
          strokeDasharray={active ? 'none' : '4 4'}
        />
        {/* Animated glowing data pulse */}
        <circle r={active ? 4.2 : 3} fill={toColor}>
          <animateMotion
            dur={active ? '1.35s' : '2.4s'}
            repeatCount="indefinite"
            path="M 2 20 C 26 20, 54 20, 78 20"
          />
        </circle>
      </svg>
    </div>
  );
}

export function N8nPipelineSection() {
  const [selectedId, setSelectedId] = useState<string>(PIPELINE_NODES[1].id);
  const [autoSimulate, setAutoSimulate] = useState(true);

  useEffect(() => {
    if (!autoSimulate) return;
    const interval = window.setInterval(() => {
      setSelectedId((current) => {
        const idx = PIPELINE_NODES.findIndex((n) => n.id === current);
        return PIPELINE_NODES[(idx + 1) % PIPELINE_NODES.length].id;
      });
    }, 3800);
    return () => window.clearInterval(interval);
  }, [autoSimulate]);

  const activeIndex = PIPELINE_NODES.findIndex((n) => n.id === selectedId);
  const selectedNode = PIPELINE_NODES[activeIndex] ?? PIPELINE_NODES[0];
  const selectedStyles = ACCENT_CLASSES[selectedNode.accent];

  const handleSelectNode = (id: string) => {
    setAutoSimulate(false);
    setSelectedId(id);
  };

  return (
    <section id="pipeline" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Interactive Architecture"
            title="Live n8n Automation Pipeline"
            subtitle="Click any workflow node to inspect how webhooks, multi-model AI brains, logic routers, and enterprise APIs execute together in production."
            accent="coral"
          />

          <button
            type="button"
            onClick={() => setAutoSimulate((prev) => !prev)}
            className="self-start md:self-auto mb-4 inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-surface/80 px-4 py-2.5 text-xs font-mono text-slate-200 transition hover:border-neural/50 hover:text-neural"
          >
            {autoSimulate ? (
              <>
                <Pause className="h-3.5 w-3.5 text-coral" />
                Auto-Trace: ON
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-neural" />
                Resume Auto-Trace
              </>
            )}
          </button>
        </div>

        {/* Interactive Futuristic n8n Canvas */}
        <div className="relative rounded-3xl glass-panel border border-slate-400/15 bg-neural-grid p-5 sm:p-8 shadow-glass overflow-hidden">
          {/* Top Canvas Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 pb-4 mb-8">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 text-xs font-mono text-slate-400">
                workflow://production/autonomous-ai-orchestrator.json
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-[11px] font-mono text-emerald-300">
                Execution Engine Ready &bull; Node {activeIndex + 1}/4 Active
              </span>
            </div>
          </div>

          {/* Workflow Nodes & SVG Connectors */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 lg:gap-0">
            {PIPELINE_NODES.map((node, idx) => {
              const Icon = NODE_ICONS[node.id] ?? Webhook;
              const isSelected = node.id === selectedNode.id;
              const style = ACCENT_CLASSES[node.accent];
              const nextNode = PIPELINE_NODES[idx + 1];

              return (
                <div
                  key={node.id}
                  className="flex flex-col lg:flex-row items-center flex-1 min-w-0"
                >
                  <motion.button
                    type="button"
                    onClick={() => handleSelectNode(node.id)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 bg-obsidian/85 backdrop-blur-xl ${
                      isSelected
                        ? `${style.ring} scale-[1.01]`
                        : 'border-slate-400/15 hover:border-slate-400/35'
                    }`}
                  >
                    {/* n8n Port Handles */}
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-obsidian bg-slate-300"
                      />
                    )}
                    {idx < PIPELINE_NODES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-obsidian bg-neural"
                      />
                    )}

                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${style.badge}`}
                      >
                        {node.stage}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {node.latency}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.iconBg}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-base font-bold text-slate-100 leading-snug">
                          {node.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-400 truncate">
                          {node.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-400/10 pt-2.5 text-[11px] font-mono text-slate-400">
                      <span>{node.throughput}</span>
                      <span className={isSelected ? 'text-neural' : 'text-slate-500'}>
                        {isSelected ? '● Inspecting' : 'Inspect →'}
                      </span>
                    </div>
                  </motion.button>

                  {/* Mobile Vertical Connector */}
                  {nextNode && (
                    <div className="lg:hidden flex flex-col items-center py-1.5">
                      <div className="h-6 w-0.5 bg-gradient-to-b from-neural/70 to-violet/70" />
                    </div>
                  )}

                  {/* Desktop Horizontal SVG Bezier Connector */}
                  {nextNode && (
                    <SvgConnector
                      index={idx}
                      active={activeIndex === idx || activeIndex === idx + 1}
                      fromColor={ACCENT_CLASSES[node.accent].stroke}
                      toColor={ACCENT_CLASSES[nextNode.accent].stroke}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Node Inspector Drawer */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-2xl border border-slate-400/15 bg-obsidian/80 p-5 sm:p-6"
            >
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span
                      className={`rounded-md border px-2.5 py-0.5 text-[11px] font-mono uppercase ${selectedStyles.badge}`}
                    >
                      {selectedNode.stage}
                    </span>
                    <h4 className="font-display text-xl font-bold text-slate-50">
                      {selectedNode.title}
                    </h4>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {selectedNode.roleDescription}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    Real APIs &amp; Modules Integrated in This Stage
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.apisIntegrated.map((api) => (
                      <span
                        key={api}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-surface/90 px-3 py-1.5 text-xs font-mono text-slate-200"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-neural" />
                        {api}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-400/15 bg-[#030612] p-4 flex flex-col">
                <div className="flex items-center justify-between border-b border-slate-400/15 pb-2.5 mb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <TerminalSquare className="h-4 w-4 text-neural" />
                    Sample Payload Output
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400">200 OK</span>
                </div>
                <pre className="text-xs font-mono text-neural/90 overflow-x-auto leading-relaxed">
                  {selectedNode.payloadPreview}
                </pre>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
