import { type ReactNode, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'neural' | 'violet' | 'coral';
  enableTilt?: boolean;
  onClick?: () => void;
}

const ACCENT_GLOW = {
  neural: 'rgba(0, 245, 212, 0.16)',
  violet: 'rgba(124, 58, 237, 0.2)',
  coral: 'rgba(255, 109, 90, 0.18)',
};

const ACCENT_BORDER = {
  neural: 'hover:border-neural/45',
  violet: 'hover:border-violet/50',
  coral: 'hover:border-coral/45',
};

export function GlassCard({
  children,
  className = '',
  accent = 'neural',
  enableTilt = true,
  onClick,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpotlight({ x: px * 100, y: py * 100, active: true });

    if (enableTilt) {
      const rotateX = (0.5 - py) * 7;
      const rotateY = (px - 0.5) * 7;
      setTilt({ rotateX, rotateY });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className={`relative overflow-hidden rounded-2xl glass-panel border border-slate-400/15 transition-colors duration-300 ${ACCENT_BORDER[accent]} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${ACCENT_GLOW[accent]}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
