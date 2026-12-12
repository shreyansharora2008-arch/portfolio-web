import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../utils/useReducedMotion';
import { cn } from '../../utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface ThreeDRevealProps {
  children: ReactNode;
  variant?: 'mask-up' | 'depth-tilt' | 'unfold';
  delay?: number;
  className?: string;
}

/**
 * Deterministic scroll-scrubbed 3D & masked editorial reveal (reversible & jump-safe).
 */
export function ThreeDReveal({
  children,
  variant = 'depth-tilt',
  className,
}: ThreeDRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      if (variant === 'mask-up') {
        gsap.fromTo(
          ref.current,
          { y: 20, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 95%',
              end: 'top 66%',
              scrub: 0.65,
            },
          }
        );
      } else if (variant === 'unfold') {
        gsap.fromTo(
          ref.current,
          { rotateX: -16, y: 24, scale: 0.95, opacity: 0.25, transformOrigin: 'top center' },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 95%',
              end: 'top 64%',
              scrub: 0.7,
            },
          }
        );
      } else {
        gsap.fromTo(
          ref.current,
          { y: 26, z: -55, rotateX: 10, opacity: 0.25 },
          {
            y: 0,
            z: 0,
            rotateX: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 95%',
              end: 'top 64%',
              scrub: 0.7,
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [variant, reducedMotion]);

  return (
    <div ref={ref} className={cn('gpu-3d', className)}>
      {children}
    </div>
  );
}
