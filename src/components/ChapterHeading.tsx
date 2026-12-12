import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../utils/useReducedMotion';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface ChapterHeadingProps {
  chapterNumber: string;
  heading: string;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function ChapterHeading({
  chapterNumber,
  heading,
  intro,
  align = 'left',
  className,
}: ChapterHeadingProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tagRef.current,
        { x: -16, opacity: 0.25 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 95%',
            end: 'top 68%',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        titleRef.current,
        { y: 22, rotateX: 12, opacity: 0.25 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 95%',
            end: 'top 64%',
            scrub: 0.65,
          },
        }
      );

      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { y: 16, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top 94%',
              end: 'top 62%',
              scrub: 0.7,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className={cn(
        'scene-3d',
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      <div
        ref={tagRef}
        className={cn(
          'inline-flex items-center gap-3',
          align === 'center' && 'justify-center'
        )}
      >
        <span className="h-px w-8 bg-[#C49A58]" />
        <span className="font-sans-clean text-[11px] font-semibold tracking-[0.28em] text-[#651F32] uppercase">
          {chapterNumber}
        </span>
        <span className="text-xs text-[#C49A58]" aria-hidden="true">
          ✦
        </span>
      </div>

      <h2
        ref={titleRef}
        className="gpu-3d mt-3 font-editorial text-4xl font-semibold leading-[1.1] text-[#4A1726] sm:text-5xl lg:text-[3.4rem]"
      >
        {heading}
      </h2>

      {intro && (
        <p
          ref={introRef}
          className="mt-4 font-sans-clean text-sm leading-relaxed text-[#38221E]/80 sm:text-base"
        >
          {intro}
        </p>
      )}
    </div>
  );
}
