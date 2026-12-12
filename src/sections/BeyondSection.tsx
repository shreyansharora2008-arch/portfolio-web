import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import { ChapterHeading } from '../components/ChapterHeading';
import { TornPaperNote } from '../components/TornPaperNote';
import {
  BotanicalCornerRight,
  FilmStripProp,
  VintagePostageStamp,
} from '../components/ScrapbookElements';
import { ScrollScene } from '../components/motion/ScrollScene';
import { FloatingPhoto } from '../components/motion/FloatingPhoto';
import { ParallaxLayer } from '../components/motion/ParallaxLayer';
import { useReducedMotion } from '../utils/useReducedMotion';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

export function BeyondSection() {
  const { beyond } = portfolioData;
  const [activeInterest, setActiveInterest] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const wallRef = useRef<HTMLDivElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !wallRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      // Polaroids float independently at distinct depths, tilts, and focal scales
      const cards = gsap.utils.toArray<HTMLElement>('[data-memory-card]', wallRef.current);
      const presets = [
        { yFrom: 55, yTo: -35, scaleFrom: 0.86, scaleTo: 1, rotY: -14, rotZ: -7 },
        { yFrom: 95, yTo: -55, scaleFrom: 0.9, scaleTo: 1.06, rotY: 8, rotZ: 4 },
        { yFrom: 35, yTo: -25, scaleFrom: 0.9, scaleTo: 1.06, rotY: -8, rotZ: -3 },
        { yFrom: 80, yTo: -45, scaleFrom: 0.86, scaleTo: 1, rotY: 14, rotZ: 7 },
      ];

      cards.forEach((card, idx) => {
        const p = presets[idx % presets.length];
        gsap.fromTo(
          card,
          {
            y: p.yFrom,
            scale: p.scaleFrom,
            rotateY: p.rotY,
            rotateZ: p.rotZ,
            opacity: 0.35,
          },
          {
            y: p.yTo,
            scale: p.scaleTo,
            rotateY: 0,
            rotateZ: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wallRef.current,
              start: 'top 92%',
              end: 'bottom 20%',
              scrub: 1.05,
            },
          }
        );

        const caption = card.querySelector<HTMLElement>('figcaption');
        if (caption) {
          gsap.fromTo(
            caption,
            { opacity: 0.35, y: 8 },
            {
              opacity: 1,
              y: 0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 62%',
                scrub: 0.6,
              },
            }
          );
        }
      });

      // Vertical 35mm film strip glides along the wall
      if (filmRef.current) {
        gsap.fromTo(
          filmRef.current,
          { y: 75, rotateZ: 14 },
          {
            y: -75,
            rotateZ: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: wallRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
    });

    mm.add('(max-width: 767px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-memory-card]', wallRef.current);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 24, scale: 0.94, opacity: 0.4 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 45%',
              scrub: 0.8,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="beyond"
      className="relative overflow-hidden border-t border-[#C49A58]/25 bg-[#F2E3D0] py-20 sm:py-28"
    >
      {/* Decorative Flowers & Postage Stamp Floating in Parallax */}
      <ParallaxLayer
        depth="decorative"
        yOffset={42}
        className="pointer-events-none absolute -right-10 top-6 hidden opacity-85 lg:block"
      >
        <BotanicalCornerRight />
      </ParallaxLayer>

      <ParallaxLayer
        depth="foreground"
        yOffset={-32}
        className="pointer-events-none absolute bottom-10 left-8 hidden lg:block"
      >
        <VintagePostageStamp />
      </ParallaxLayer>

      <ScrollScene className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ChapterHeading
            chapterNumber={beyond.chapterNumber}
            heading={beyond.heading}
            intro={beyond.intro}
          />

          {/* Interactive Personal Interests Notes */}
          <div className="flex max-w-md flex-wrap gap-2">
            {beyond.interests.map((interest) => {
              const selected = activeInterest === interest;
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => setActiveInterest(selected ? null : interest)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 font-handwriting text-lg leading-none transition',
                    selected
                      ? ' -translate-y-0.5 border-[#4A1726] bg-[#4A1726] text-[#F5E9DA] shadow-md'
                      : 'border-[#C49A58]/50 bg-[#FAF3EA] text-[#4A1726] hover:border-[#651F32]'
                  )}
                >
                  {interest} ♡
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Floating Memory Wall + Vertical Film Strip */}
        <div ref={wallRef} className="preserve-3d relative mt-14">
          {/* Vertical Animated 35mm Film Strip Accent */}
          <div
            ref={filmRef}
            aria-hidden="true"
            className="gpu-3d pointer-events-none absolute -right-6 top-6 z-0 hidden opacity-90 xl:block"
          >
            <FilmStripProp />
          </div>

          <div className="preserve-3d relative z-10 grid items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {beyond.memories.map((memory) => (
              <div
                key={memory.id}
                data-memory-card
                className="gpu-3d preserve-3d flex flex-col items-center"
              >
                <FloatingPhoto
                  image={memory.image}
                  alt={memory.title}
                  caption={memory.caption}
                  rotation={memory.rotation}
                  maxTilt={7}
                  showTape
                  className="max-w-[270px]"
                  imageClassName="aspect-square"
                >
                  <div className="mt-1.5 flex items-center justify-between px-1 text-[10px]">
                    <span className="font-sans-clean font-semibold tracking-[0.16em] text-[#651F32] uppercase">
                      {memory.category}
                    </span>
                    <span className="font-editorial italic text-[#6C4D45]">
                      {memory.dateNote}
                    </span>
                  </div>
                </FloatingPhoto>
              </div>
            ))}
          </div>
        </div>

        {/* Handwritten Scrapbook Footer Note */}
        <ParallaxLayer depth="content" yOffset={16} className="mt-14 flex justify-center">
          <TornPaperNote variant="pink" rotation={-1.5} className="max-w-lg text-center shadow-lg">
            <p className="font-handwriting text-2xl text-[#4A1726]">
              {activeInterest
                ? `Currently inspired by: ${activeInterest} — little rituals that keep creativity honest.`
                : 'Every photograph, pressed petal, and coffee-stained margin finds its way back into my work.'}{' '}
              ♡
            </p>
          </TornPaperNote>
        </ParallaxLayer>
      </ScrollScene>
    </section>
  );
}
