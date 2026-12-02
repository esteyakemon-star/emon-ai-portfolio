import { type ReactNode, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  variant = 'primary',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold tracking-tight transition-all duration-200 cursor-pointer select-none';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-neural via-emerald-300 to-neural text-obsidian shadow-neural-glow hover:brightness-110',
    secondary:
      'bg-violet/20 text-slate-100 border border-violet/45 hover:bg-violet/30 hover:border-violet/70 shadow-violet-glow',
    outline:
      'bg-surface/70 text-slate-200 border border-slate-400/20 hover:border-neural/50 hover:text-neural backdrop-blur-md',
  };

  const content = href ? (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </a>
  ) : (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.4 }}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
}
