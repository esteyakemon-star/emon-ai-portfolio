import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  accent?: 'neural' | 'violet' | 'coral';
}

const EYEBROW_COLORS = {
  neural: 'text-neural border-neural/30 bg-neural/10',
  violet: 'text-violet border-violet/35 bg-violet/15',
  coral: 'text-coral border-coral/35 bg-coral/10',
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  accent = 'neural',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`flex flex-col max-w-3xl mb-12 ${alignment}`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-mono uppercase tracking-widest mb-4 ${EYEBROW_COLORS[accent]}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
