import { ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../../utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface ScrollSceneProps {
  children: ReactNode;
  className?: string;
}

/**
 * Provides a 3D perspective stage (`scene-3d` + `preserve-3d`) for scroll-choreographed chapters.
 */
export function ScrollScene({ children, className }: ScrollSceneProps) {
  return (
    <div className={cn('scene-3d preserve-3d relative', className)}>
      {children}
    </div>
  );
}
