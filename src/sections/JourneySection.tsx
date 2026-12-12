import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData, TimelineMilestone } from '../data/portfolioData';
import { ChapterHeading } from '../components/ChapterHeading';
import { ScrollScene } from '../components/motion/ScrollScene';
import { FloatingPhoto } from '../components/motion/FloatingPhoto';
import { DepthCard } from '../components/motion/DepthCard';
import { useReducedMotion } from '../utils/useReducedMotion';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<'All' | TimelineMilestone['category']> = [
  'All',
  'Education',
  'Internship',
  'Certification',
  'Milestone',
  'Achievement',
];

export function JourneySection() {
  const [filter, setFilter] = useState<'All' | TimelineMilestone['category']>('All');
  const reducedMotion = useReducedMotion();
  const { journey } = portfolioData;

  const timelineRef = useRef<HTMLDivElement>(null);
  const goldLineRef = useRef<HTMLDivElement>(null);

  const visibleMilestones =
    filter === 'All'
      ? journey.milestones
      : journey.milestones.filter((m) => m.category === filter);

  useEffect(() => {
    if (reducedMotion || !timelineRef.current) return;

    const mm = gsap.matchMedia();

    const setupTimeline = (isDesktop: boolean) => {
      // Golden timeline spine gradually draws itself on scroll
      if (goldLineRef.current) {
        gsap.fromTo(
          goldLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: 0.8,
            },
          }
        );
      }

      // Each alternating milestone emerges from depth and rotates into position
      const cards = gsap.utils.toArray<HTMLElement>('[data-journey-card]', timelineRef.current);
      cards.forEach((card, idx) => {
        const isLeft = idx % 2 === 0;
        gsap.fromTo(
          card,
          {
            opacity: 0.2,
            scale: 0.88,
            y: 34,
            rotateY: isDesktop ? (isLeft ? -18 : 18) : 0,
            rotateX: isDesktop ? 10 : 6,
            z: isDesktop ? -100 : 0,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotateY: 0,
            rotateX: 0,
            z: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 50%',
              scrub: 0.9,
            },
          }
        );
      });

      // Dates masked reveal (deterministic scrub so anchor jumps stay visible)
      const dates = gsap.utils.toArray<HTMLElement>('[data-journey-date]', timelineRef.current);
      dates.forEach((dateEl) => {
        gsap.fromTo(
          dateEl,
          { x: -10, opacity: 0.3 },
          {
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: dateEl,
              start: 'top 94%',
              end: 'top 66%',
              scrub: 0.6,
            },
          }
        );
      });

      // Photographs expand from miniature Polaroid frames
      const photos = gsap.utils.toArray<HTMLElement>('[data-journey-photo]', timelineRef.current);
      photos.forEach((photoEl, idx) => {
        const tilt = idx % 2 === 0 ? 12 : -12;
        gsap.fromTo(
          photoEl,
          { scale: 0.62, rotateZ: tilt, opacity: 0.25 },
          {
            scale: 1,
            rotateZ: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: photoEl,
              start: 'top 90%',
              end: 'top 48%',
              scrub: 0.95,
            },
          }
        );
      });
    };

    mm.add('(min-width: 768px)', () => setupTimeline(true));
    mm.add('(max-width: 767px)', () => setupTimeline(false));

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 60);

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
    };
  }, [filter, reducedMotion]);

  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-[#C49A58]/25 bg-[#F2E3D0] py-20 sm:py-28"
    >
      <ScrollScene className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ChapterHeading
            chapterNumber={journey.chapterNumber}
            heading={journey.heading}
            intro={journey.intro}
          />

          {/* Interactive Timeline Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter journey milestones"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={filter === cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 font-sans-clean text-[11px] font-medium tracking-wider transition',
                  filter === cat
                    ? 'border-[#4A1726] bg-[#4A1726] text-[#F5E9DA] shadow-sm'
                    : 'border-[#C49A58]/45 bg-[#FAF3EA]/80 text-[#38221E] hover:border-[#651F32]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical 3D Scrapbook Timeline */}
        <div ref={timelineRef} className="preserve-3d relative mt-14">
          {/* Subtle Static Guide Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-px bg-[#C49A58]/25 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-Drawn Antique Gold Spine Line */}
          <div
            ref={goldLineRef}
            aria-hidden="true"
            style={{ transformOrigin: 'top center' }}
            className="absolute bottom-0 left-4 top-0 w-[2px] bg-gradient-to-b from-[#C49A58] via-[#651F32] to-[#C49A58] shadow-[0_0_10px_rgba(196,154,88,0.45)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-14">
            {visibleMilestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={item.id}
                  className="preserve-3d relative grid items-center gap-6 pl-11 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Spine Node Wax Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FAF3EA] bg-[#651F32] shadow md:left-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C485]" />
                  </div>

                  {/* 3D Paper Milestone Card */}
                  <div
                    data-journey-card
                    className={cn(
                      'gpu-3d preserve-3d',
                      isLeft ? 'md:pr-6' : 'md:col-start-2 md:pl-6'
                    )}
                  >
                    <DepthCard maxTilt={4.5} liftZ={10}>
                      <div
                        className={cn(
                          'parchment-sheet relative rounded-sm border border-[#C49A58]/40 p-6 transition-shadow duration-300 hover:shadow-xl',
                          isLeft ? 'md:-rotate-[0.8deg]' : 'md:rotate-[0.8deg]'
                        )}
                      >
                        {/* Washi Tape Corner */}
                        <span
                          aria-hidden="true"
                          className="washi-tape pointer-events-none absolute -top-2.5 left-8 h-4 w-16 -rotate-2"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[#4A1726]/10 px-3 py-0.5 font-sans-clean text-[10px] font-semibold tracking-[0.2em] text-[#651F32] uppercase">
                            {item.category}
                          </span>
                          <span
                            data-journey-date
                            className="font-editorial text-sm font-semibold italic text-[#6C4D45]"
                          >
                            {item.period}
                          </span>
                        </div>

                        <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#4A1726]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 font-sans-clean text-xs font-medium text-[#651F32]">
                          {item.institution} ·{' '}
                          <span className="text-[#6C4D45]">{item.location}</span>
                        </p>

                        <p className="mt-3 font-sans-clean text-sm leading-relaxed text-[#38221E]/85">
                          {item.description}
                        </p>

                        <p className="mt-4 font-handwriting text-xl text-[#651F32]">
                          ✎ {item.handwrittenMargin}
                        </p>
                      </div>
                    </DepthCard>
                  </div>

                  {/* Companion Polaroid Snapshot expanding from miniature */}
                  {item.image && (
                    <div
                      data-journey-photo
                      className={cn(
                        'gpu-3d hidden md:flex',
                        isLeft
                          ? 'md:col-start-2 md:justify-start md:pl-6'
                          : 'md:col-start-1 md:row-start-1 md:justify-end md:pr-6'
                      )}
                    >
                      <FloatingPhoto
                        image={item.image}
                        alt={item.title}
                        caption={item.period}
                        rotation={isLeft ? 3.5 : -3.5}
                        maxTilt={6}
                        showTape
                        className="w-52"
                        imageClassName="aspect-[4/3]"
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </ScrollScene>
    </section>
  );
}
