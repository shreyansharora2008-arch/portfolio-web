import { useEffect, useRef, useState } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../utils/useReducedMotion';

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    if (isTouch || reducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [role="button"], [data-cursor]');
      if (interactiveEl) {
        setHovered(true);
        const label = interactiveEl.getAttribute('data-cursor-label');
        setCursorLabel(label);
      } else {
        setHovered(false);
        setCursorLabel(null);
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isTouch, reducedMotion]);

  if (isTouch || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] hidden transition-opacity duration-300 md:block ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          hovered
            ? ' -left-7 -top-7 h-14 w-14 border-[#C49A58] bg-[#4A1726]/10 backdrop-blur-[1px]'
            : 'border-[#C49A58]/75 bg-transparent'
        }`}
      >
        {cursorLabel ? (
          <span className="font-sans-clean text-[9px] font-semibold tracking-[0.14em] uppercase text-[#4A1726]">
            {cursorLabel}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className={`fixed -left-1 -top-1 flex h-2 w-2 items-center justify-center text-[10px] text-[#651F32] transition-transform duration-150 ${
          hovered ? 'scale-75' : 'scale-100'
        }`}
      >
        ✦
      </div>
    </div>
  );
}
