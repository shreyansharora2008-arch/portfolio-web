import { ReactNode, useRef, useState } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../../utils/useReducedMotion';
import { cn } from '../../utils/cn';

interface DepthCardProps {
  children: ReactNode;
  maxTilt?: number;
  liftZ?: number;
  showSheen?: boolean;
  className?: string;
}

/**
 * Desktop cursor-reactive 3D tilt container with subtle champagne-gold light sheen.
 * Gracefully static on touch devices and when prefers-reduced-motion is enabled.
 */
export function DepthCard({
  children,
  maxTilt = 7,
  liftZ = 14,
  showSheen = true,
  className,
}: DepthCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, z: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = -(py - 0.5) * 2 * maxTilt;

    setTilt({
      rx,
      ry,
      z: liftZ,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, z: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        isTouch || reducedMotion
          ? undefined
          : {
              transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(${tilt.z}px)`,
            }
      }
      className={cn(
        'preserve-3d relative transition-transform duration-300 ease-out will-change-transform',
        className
      )}
    >
      {children}
      {showSheen && !isTouch && !reducedMotion && (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(227, 196, 133, 0.22), transparent 62%)`,
            opacity: tilt.active ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] transition-opacity duration-300"
        />
      )}
    </div>
  );
}
