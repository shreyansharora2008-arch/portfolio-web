import { ReactNode } from 'react';
import { cn } from '../utils/cn';

interface TornPaperNoteProps {
  variant?: 'cream' | 'pink';
  rotation?: number;
  className?: string;
  children: ReactNode;
}

export function TornPaperNote({
  variant = 'cream',
  rotation = 0,
  className,
  children,
}: TornPaperNoteProps) {
  return (
    <div
      style={{ transform: `rotate(${rotation}deg)` }}
      className={cn(
        'torn-edge-note relative p-4 sm:p-5 transition-transform duration-500 hover:scale-[1.02]',
        variant === 'pink' ? 'pink-note-sheet' : 'parchment-sheet',
        className
      )}
    >
      {children}
    </div>
  );
}
