import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Book3DRefs } from '../components/Book3D';

gsap.registerPlugin(ScrollTrigger);

interface UseBookScrollArgs {
  pinRef: RefObject<HTMLDivElement | null>;
  leftGroupRef: RefObject<HTMLDivElement | null>;
  rightGroupRef: RefObject<HTMLDivElement | null>;
  ambientGroupRef: RefObject<HTMLDivElement | null>;
  mobileCollageTopRef: RefObject<HTMLDivElement | null>;
  mobileCollageBottomRef: RefObject<HTMLDivElement | null>;
  scrollCueRef: RefObject<HTMLDivElement | null>;
  creamOverlayRef: RefObject<HTMLDivElement | null>;
  bookRefs: Book3DRefs;
  reducedMotion: boolean;
}

export function useBookScrollAnimation({
  pinRef,
  leftGroupRef,
  rightGroupRef,
  ambientGroupRef,
  mobileCollageTopRef,
  mobileCollageBottomRef,
  scrollCueRef,
  creamOverlayRef,
  bookRefs,
  reducedMotion,
}: UseBookScrollArgs) {
  useEffect(() => {
    if (reducedMotion || !pinRef.current || !bookRefs.assemblyRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    const buildTimeline = (config: {
      endDistance: string;
      initialScale: number;
      emergedScale: number;
      openShiftX: number;
      coverOpenDeg: number;
      isMobile: boolean;
    }) => {
      const {
        endDistance,
        initialScale,
        emergedScale,
        openShiftX,
        coverOpenDeg,
        isMobile,
      } = config;

      gsap.set(bookRefs.assemblyRef.current, {
        scale: initialScale,
        rotateX: isMobile ? 2 : 5,
        rotateZ: isMobile ? 0 : -1.5,
        x: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: endDistance,
          scrub: 1.05,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Stage 1 -> 2: Scroll cue disappears & surrounding collage separates
      tl.to(
        scrollCueRef.current,
        { opacity: 0, y: 18, duration: 0.12, ease: 'power1.out' },
        0
      );

      if (!isMobile) {
        tl.to(
          leftGroupRef.current,
          { x: -190, y: -32, rotation: -6, opacity: 0, duration: 0.34, ease: 'power2.inOut' },
          0.04
        ).to(
          rightGroupRef.current,
          { x: 190, y: 24, rotation: 6, opacity: 0, duration: 0.34, ease: 'power2.inOut' },
          0.04
        );
      } else {
        tl.to(
          mobileCollageTopRef.current,
          { y: -90, opacity: 0, duration: 0.28, ease: 'power2.inOut' },
          0.04
        ).to(
          mobileCollageBottomRef.current,
          { y: 90, opacity: 0, duration: 0.28, ease: 'power2.inOut' },
          0.04
        );
      }

      tl.to(
        ambientGroupRef.current,
        { scale: 1.1, opacity: 0, duration: 0.32, ease: 'power2.inOut' },
        0.05
      );

      // Stage 2: Book rises to foreground center
      tl.to(
        bookRefs.assemblyRef.current,
        {
          scale: emergedScale,
          rotateX: 0,
          rotateZ: 0,
          duration: 0.28,
          ease: 'power2.out',
        },
        0.12
      )
        .to(
          bookRefs.shadowRef.current,
          { scale: 1.18, opacity: 0.72, duration: 0.28, ease: 'power2.out' },
          0.12
        )
        .to(
          creamOverlayRef.current,
          { opacity: 0.92, duration: 0.32, ease: 'none' },
          0.16
        );

      // Stage 3: Ribbon unties & book opens physically in 3D
      tl.to(
        bookRefs.ribbonRef.current,
        {
          x: 68,
          y: 16,
          rotation: 26,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.in',
        },
        0.34
      )
        .to(
          bookRefs.assemblyRef.current,
          {
            x: openShiftX,
            duration: 0.36,
            ease: 'power2.inOut',
          },
          0.38
        )
        .to(
          bookRefs.coverRef.current,
          {
            rotateY: coverOpenDeg,
            duration: 0.36,
            ease: 'power2.inOut',
          },
          0.38
        );

      // Sequential natural page turns
      tl.to(
        bookRefs.leaf1Ref.current,
        { rotateY: -178, duration: 0.22, ease: 'power1.inOut' },
        0.48
      )
        .to(
          bookRefs.leaf2Ref.current,
          { rotateY: -177, duration: 0.22, ease: 'power1.inOut' },
          0.56
        )
        .to(
          bookRefs.leaf3Ref.current,
          { rotateY: -176, duration: 0.22, ease: 'power1.inOut' },
          0.64
        );

      // Stage 4: Hold open spread briefly, then transition seamlessly into Chapter 01
      tl.to(
        bookRefs.assemblyRef.current,
        {
          scale: emergedScale * 1.16,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.in',
        },
        0.88
      ).to(
        creamOverlayRef.current,
        { opacity: 1, duration: 0.14, ease: 'none' },
        0.88
      );
    };

    mm.add('(min-width: 1024px)', () => {
      buildTimeline({
        endDistance: '+=2400',
        initialScale: 0.94,
        emergedScale: 1.08,
        openShiftX: 180,
        coverOpenDeg: -174,
        isMobile: false,
      });
    });

    mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
      buildTimeline({
        endDistance: '+=1900',
        initialScale: 0.88,
        emergedScale: 0.96,
        openShiftX: 130,
        coverOpenDeg: -172,
        isMobile: false,
      });
    });

    mm.add('(max-width: 767px)', () => {
      buildTimeline({
        endDistance: '+=1250',
        initialScale: 0.86,
        emergedScale: 0.94,
        openShiftX: 52,
        coverOpenDeg: -162,
        isMobile: true,
      });
    });

    return () => {
      mm.revert();
    };
  }, [
    pinRef,
    leftGroupRef,
    rightGroupRef,
    ambientGroupRef,
    mobileCollageTopRef,
    mobileCollageBottomRef,
    scrollCueRef,
    creamOverlayRef,
    bookRefs,
    reducedMotion,
  ]);
}
