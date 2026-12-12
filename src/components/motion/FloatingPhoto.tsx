import { ReactNode } from 'react';
import { PolaroidFrame } from '../PolaroidFrame';
import { DepthCard } from './DepthCard';
import { cn } from '../../utils/cn';

interface FloatingPhotoProps {
  image: string;
  alt: string;
  caption?: string;
  rotation?: number;
  maxTilt?: number;
  showTape?: boolean;
  showHeart?: boolean;
  className?: string;
  imageClassName?: string;
  children?: ReactNode;
}

/**
 * Combines a tactile Polaroid photograph with 3D mouse-reactive tilt and golden specular sheen.
 */
export function FloatingPhoto({
  image,
  alt,
  caption,
  rotation = -2.5,
  maxTilt = 6,
  showTape = true,
  showHeart = true,
  className,
  imageClassName,
  children,
}: FloatingPhotoProps) {
  return (
    <DepthCard maxTilt={maxTilt} liftZ={16} className={cn('w-full', className)}>
      <PolaroidFrame
        image={image}
        alt={alt}
        caption={caption}
        rotation={rotation}
        showTape={showTape}
        showHeart={showHeart}
        imageClassName={imageClassName}
      >
        {children}
      </PolaroidFrame>
    </DepthCard>
  );
}
