import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileDown, MessageSquare, Cpu, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import type { AdaptivePerformanceProfile } from '../hooks/useAdaptivePerformance';
import { Hero3DCanvas } from './Hero3DCanvas';
import { MagneticButton } from './ui/MagneticButton';

interface HeroSectionProps {
  performance: AdaptivePerformanceProfile;
  onOpenResume: () => void;
}

export function HeroSection({ performance, onOpenResume }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE_DATA.roles[roleIndex];
    const typingSpeed = isDeleting ? 32 : 58;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, typedText.length + 1);
        setTypedText(next);
        if (next === currentRole) {
          window.setTimeout(() => setIsDeleting(true), 1700);
        }
      } else {
        const next = currentRole.slice(0, Math.max(0, typedText.length - 1));
        setTypedText(next);
        if (next.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE_DATA.roles.length);
        }
      }
    }, typingSpeed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-10%] h-[520px] w-[520px] rounded-full bg-violet/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[-8%] h-[480px] w-[480px] rounded-full bg-neural/10 blur-[140px]"
      />

      {/* Real-time 3D WebGL Neural Network & API Data Pipeline */}
      <Hero3DCanvas performance={performance} />

      {/* Readability Gradient Overlay on Left Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/35 lg:via-obsidian/70 lg:to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-mono font-medium text-emerald-300">
              {PROFILE_DATA.statusBadge}
            </span>
          </motion.div>

          {/* Name & Dynamic Typewriter Role */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-6"
          >
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-slate-400 mb-3">
              Production AI Systems &bull; Dhaka &rarr; Global
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50 leading-[1.08]">
              {PROFILE_DATA.fullName}
            </h1>

            <div className="mt-4 flex items-center gap-2.5 min-h-[2.25rem]">
              <Cpu className="h-5 w-5 text-neural shrink-0" />
              <span className="font-display text-xl sm:text-2xl lg:text-[26px] font-semibold text-gradient-neural">
                {typedText}
              </span>
              <span className="inline-block h-6 w-0.5 animate-pulse bg-neural" />
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
          >
            {PROFILE_DATA.tagline}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#projects" variant="primary">
              Explore My Systems
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton href="#contact" variant="secondary">
              <MessageSquare className="h-4 w-4" />
              Book a Consultation / Contact
            </MagneticButton>

            <MagneticButton onClick={onOpenResume} variant="outline">
              <FileDown className="h-4 w-4" />
              Download Resume
            </MagneticButton>
          </motion.div>

          {/* Quick Impact Metrics Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3.5"
          >
            {PROFILE_DATA.impactMetrics.map((metric) => {
              const borderAccent =
                metric.accent === 'neural'
                  ? 'border-neural/25'
                  : metric.accent === 'violet'
                  ? 'border-violet/30'
                  : 'border-coral/25';
              const valueColor =
                metric.accent === 'neural'
                  ? 'text-neural'
                  : metric.accent === 'violet'
                  ? 'text-violet-300'
                  : 'text-coral';

              return (
                <div
                  key={metric.label}
                  className={`rounded-2xl glass-panel border ${borderAccent} px-4 py-3.5`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-display text-xl font-bold ${valueColor}`}>
                      {metric.value}
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-slate-500" />
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-300 leading-snug">
                    {metric.label}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
