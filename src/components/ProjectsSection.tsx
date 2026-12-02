import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { GlassCard } from './ui/GlassCard';
import { SectionHeading } from './ui/SectionHeading';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Flagship Deployments"
          title="Production AI Systems & Automation Architectures"
          subtitle="Real-world systems engineered for FountechBD, Ducon Construction Chemicals, and international consulting clients. Click any card to inspect the full system blueprint."
          accent="neural"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((project, idx) => {
            const categoryStyle =
              project.accent === 'coral'
                ? 'text-coral border-coral/30 bg-coral/10'
                : project.accent === 'violet'
                ? 'text-violet-300 border-violet/35 bg-violet/15'
                : 'text-neural border-neural/30 bg-neural/10';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <GlassCard
                  accent={project.accent}
                  className="h-full p-6 flex flex-col justify-between group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-mono uppercase tracking-wider ${categoryStyle}`}
                      >
                        <Sparkles className="h-3 w-3" />
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-50 leading-snug group-hover:text-neural transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Mini Pipeline Preview Pills */}
                    <div className="mt-4 rounded-xl border border-slate-400/10 bg-obsidian/65 p-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                        <Layers className="h-3 w-3 text-neural" />
                        Pipeline Flow ({project.architectureSteps.length} Stages)
                      </div>
                      <p className="text-xs font-mono text-slate-300 line-clamp-2 leading-relaxed">
                        {project.architectureSteps.map((s) => s.component).join(' → ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-400/15 bg-surface/80 px-2 py-0.5 text-[11px] font-mono text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 5 && (
                        <span className="rounded-md border border-slate-400/15 bg-surface/80 px-2 py-0.5 text-[11px] font-mono text-slate-400">
                          +{project.tags.length - 5}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="w-full inline-flex items-center justify-between rounded-xl border border-slate-400/20 bg-obsidian/70 px-4 py-2.5 text-xs font-mono font-medium text-slate-200 transition group-hover:border-neural/50 group-hover:text-neural"
                    >
                      <span>View System Architecture</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
