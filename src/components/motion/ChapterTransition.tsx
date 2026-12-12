import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../utils/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ChapterTransitionProps {
  label?: string;
}

/**
 * Subtle scroll-scrubbed 3D gold thread & torn-paper bridge between storybook chapters.
 */
export function ChapterTransition({ label }: ChapterTransitionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0.25, opacity: 0.35 },
        {
          scaleX: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 92%',
            end: 'bottom 35%',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        crestRef.current,
        { rotateY: -45, scale: 0.8 },
        {
          rotateY: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 90%',
            end: 'bottom 40%',
            scrub: 0.8,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="scene-3d pointer-events-none relative z-30 -my-3.5 flex items-center justify-center"
    >
      <div className="flex w-full max-w-4xl items-center gap-4 px-6">
        <div
          ref={lineRef}
          className="h-px flex-1 origin-center bg-gradient-to-r from-transparent via-[#C49A58]/70 to-transparent"
        />
        <div
          ref={crestRef}
          className="gpu-3d flex items-center gap-2 rounded-full border border-[#C49A58]/40 bg-[#FAF3EA] px-3 py-1 shadow-sm"
        >
          <span className="text-[10px] text-[#C49A58]">✦</span>
          {label && (
            <span className="font-sans-clean text-[9px] font-medium tracking-[0.22em] text-[#6C4D45] uppercase">
              {label}
            </span>
          )}
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C49A58]/70 to-transparent" />
      </div>
    </div>
  );
}
