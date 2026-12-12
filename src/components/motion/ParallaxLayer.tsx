import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../utils/useReducedMotion';
import { cn } from '../../utils/cn';

gsap.registerPlugin(ScrollTrigger);

export type DepthRole = 'background' | 'decorative' | 'content' | 'foreground';

interface ParallaxLayerProps {
  children: ReactNode;
  depth?: DepthRole;
  yOffset?: number;
  rotateZ?: number;
  rotateX?: number;
  scaleFrom?: number;
  scaleTo?: number;
  className?: string;
}

const DEPTH_DEFAULTS: Record<DepthRole, { y: number; rot: number }> = {
  background: { y: 38, rot: -1.5 },
  decorative: { y: 56, rot: 2.8 },
  content: { y: 24, rot: 0 },
  foreground: { y: -44, rot: -2 },
};

/**
 * Scroll-scrubbed multi-layer depth wrapper.
 * Automatically simplifies on tablet/mobile and disables under prefers-reduced-motion.
 */
export function ParallaxLayer({
  children,
  depth = 'decorative',
  yOffset,
  rotateZ,
  rotateX = 0,
  scaleFrom = 1,
  scaleTo = 1,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const defaults = DEPTH_DEFAULTS[depth];
    const targetY = yOffset ?? defaults.y;
    const targetRot = rotateZ ?? defaults.rot;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        ref.current,
        { y: targetY, rotateZ: -targetRot, rotateX, scale: scaleFrom },
        {
          y: -targetY,
          rotateZ: targetRot,
          rotateX: 0,
          scale: scaleTo,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    });

    mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
      gsap.fromTo(
        ref.current,
        { y: targetY * 0.55, scale: scaleFrom },
        {
          y: -targetY * 0.55,
          scale: scaleTo,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    });

    mm.add('(max-width: 767px)', () => {
      gsap.fromTo(
        ref.current,
        { y: targetY * 0.25 },
        {
          y: -targetY * 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    });

    return () => mm.revert();
  }, [depth, yOffset, rotateZ, rotateX, scaleFrom, scaleTo, reducedMotion]);

  return (
    <div ref={ref} className={cn('gpu-3d', className)}>
      {children}
    </div>
  );
}
