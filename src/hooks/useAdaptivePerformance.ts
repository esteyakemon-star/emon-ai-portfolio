import { useEffect, useState } from 'react';

export interface AdaptivePerformanceProfile {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  dpr: [number, number];
  particleCount: number;
  enable3DScene: boolean;
  packetMultiplier: number;
}

export function useAdaptivePerformance(): AdaptivePerformanceProfile {
  const [profile, setProfile] = useState<AdaptivePerformanceProfile>({
    isMobile: false,
    prefersReducedMotion: false,
    dpr: [1, 1.75],
    particleCount: 160,
    enable3DScene: true,
    packetMultiplier: 1,
  });

  useEffect(() => {
    const evaluate = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isLowCore =
        typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      let webglAvailable = true;
      try {
        const canvas = document.createElement('canvas');
        const gl =
          canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl');
        webglAvailable = Boolean(gl);
      } catch {
        webglAvailable = false;
      }

      setProfile({
        isMobile,
        prefersReducedMotion,
        dpr: isMobile || isLowCore ? [1, 1.25] : [1, 1.85],
        particleCount: isMobile ? 55 : isLowCore ? 95 : 165,
        enable3DScene: webglAvailable && !prefersReducedMotion,
        packetMultiplier: isMobile ? 0.6 : 1,
      });
    };

    evaluate();
    window.addEventListener('resize', evaluate);
    return () => window.removeEventListener('resize', evaluate);
  }, []);

  return profile;
}
