import { ReactNode } from 'react';
import { cn } from '../utils/cn';

interface PolaroidFrameProps {
  image: string;
  alt: string;
  caption?: string;
  showHeart?: boolean;
  rotation?: number;
  className?: string;
  imageClassName?: string;
  showTape?: boolean;
  children?: ReactNode;
}

export function PolaroidFrame({
  image,
  alt,
  caption,
  showHeart = true,
  rotation = -3,
  className,
  imageClassName,
  showTape = false,
  children,
}: PolaroidFrameProps) {
  return (
    <figure
      style={{ '--polaroid-rot': `${rotation}deg` } as React.CSSProperties}
      className={cn(
        'group relative bg-[#FAF6F0] p-2.5 pb-6 shadow-[var(--shadow-polaroid)] transition-all duration-500 ease-out will-change-transform',
        'hover:z-30 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_24px_48px_-12px_rgba(42,22,18,0.42)]',
        '[transform:rotate(var(--polaroid-rot))]',
        className
      )}
    >
      {showTape && (
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[2px]"
        />
      )}

      <div className={cn('relative overflow-hidden bg-[#E8D5C1]', imageClassName)}>
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(56,34,30,0.12)]"
        />
      </div>

      {(caption || showHeart) && (
        <figcaption className="mt-2.5 flex items-center justify-between px-1">
          <span className="font-handwriting text-base leading-none text-[#38221E]/90">
            {caption ?? ''}
          </span>
          {showHeart && (
            <span className="font-handwriting text-base text-[#651F32]" aria-hidden="true">
              ♡
            </span>
          )}
        </figcaption>
      )}
      {children}
    </figure>
  );
}
