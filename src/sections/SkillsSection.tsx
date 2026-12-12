import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ChapterHeading } from '../components/ChapterHeading';
import { ScrollScene } from '../components/motion/ScrollScene';
import { DepthCard } from '../components/motion/DepthCard';
import { ParallaxLayer } from '../components/motion/ParallaxLayer';
import { useReducedMotion } from '../utils/useReducedMotion';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const { skills } = portfolioData;
  const [activeCatId, setActiveCatId] = useState(skills.categories[0].id);
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeCategory =
    skills.categories.find((c) => c.id === activeCatId) ?? skills.categories[0];

  const getTierDots = (tier: 'Core Craft' | 'Everyday Practice' | 'Exploring') => {
    if (tier === 'Core Craft') return 3;
    if (tier === 'Everyday Practice') return 2;
    return 1;
  };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tabs = gsap.utils.toArray<HTMLElement>('[data-skill-tab]', tabsRef.current);
      gsap.fromTo(
        tabs,
        { x: -24, z: -60, rotateY: -12, opacity: 0.35 },
        {
          x: 0,
          z: 0,
          rotateY: 0,
          opacity: 1,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: tabsRef.current,
            start: 'top 95%',
            end: 'top 58%',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        stageRef.current,
        { scale: 0.92, rotateX: 9, rotateY: 6, z: -90, opacity: 0.35 },
        {
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          z: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 90%',
            end: 'top 44%',
            scrub: 0.95,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden border-t border-[#C49A58]/25 bg-[#F2E3D0] py-20 sm:py-28"
    >
      {/* Background atmospheric depth accents */}
      <ParallaxLayer
        depth="background"
        className="pointer-events-none absolute -left-20 top-24"
      >
        <div
          aria-hidden="true"
          className="h-64 w-64 rounded-full bg-[#C49A58]/15 blur-3xl"
        />
      </ParallaxLayer>

      <ScrollScene className="mx-auto max-w-6xl px-5 sm:px-8">
        <ChapterHeading
          chapterNumber={skills.chapterNumber}
          heading={skills.heading}
          intro={skills.intro}
        />

        <div className="preserve-3d mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Index Tabs emerging from staggered depths */}
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Skill categories"
            className="preserve-3d flex flex-wrap gap-2.5 lg:col-span-4 lg:flex-col lg:gap-3"
          >
            {skills.categories.map((cat) => {
              const isSelected = cat.id === activeCatId;
              return (
                <button
                  key={cat.id}
                  data-skill-tab
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCatId(cat.id)}
                  className={cn(
                    'gpu-3d group relative flex items-center justify-between rounded-sm border px-4 py-3.5 text-left transition-all duration-300',
                    isSelected
                      ? 'translate-x-1 border-[#4A1726] bg-[#4A1726] text-[#F5E9DA] shadow-lg'
                      : 'border-[#C49A58]/40 bg-[#FAF3EA]/85 text-[#38221E] hover:border-[#651F32]'
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        'block font-sans-clean text-[9px] font-semibold tracking-[0.24em] uppercase',
                        isSelected ? 'text-[#D9A5A5]' : 'text-[#6C4D45]'
                      )}
                    >
                      {cat.accentLabel}
                    </span>
                    <span className="mt-0.5 block font-editorial text-xl font-semibold">
                      {cat.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'ml-3 text-sm transition-transform duration-300 group-hover:translate-x-1',
                      isSelected ? 'text-[#E3C485]' : 'text-[#C49A58]'
                    )}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 3D Floating Skill Constellation Stage */}
          <div ref={stageRef} className="gpu-3d preserve-3d lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                role="tabpanel"
                initial={reducedMotion ? undefined : { opacity: 0, rotateX: 8, y: 16 }}
                animate={reducedMotion ? undefined : { opacity: 1, rotateX: 0, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, rotateX: -6, y: -12 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="parchment-sheet preserve-3d relative overflow-hidden rounded-sm border border-[#C49A58]/45 p-6 shadow-xl sm:p-9"
              >
                <span
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-3 right-10 h-5 w-20 rotate-2"
                />

                {/* Animated Gold Connecting Lines weaving behind floating skill chips */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 320"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                >
                  <motion.path
                    d="M65,95 C195,55 360,175 515,115 M90,235 C225,180 390,260 530,210 M160,85 C235,165 340,145 435,235"
                    fill="none"
                    stroke="#C49A58"
                    strokeWidth="1.2"
                    strokeDasharray="5 5"
                    initial={reducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
                    animate={reducedMotion ? undefined : { pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, ease: 'easeInOut' }}
                  />
                </svg>

                {/* Category Depth Header */}
                <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#C49A58]/35 pb-4">
                  <div>
                    <p className="font-sans-clean text-[10px] font-semibold tracking-[0.26em] text-[#651F32] uppercase">
                      {activeCategory.accentLabel}
                    </p>
                    <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#4A1726]">
                      {activeCategory.title}
                    </h3>
                  </div>
                  <p className="font-editorial text-base italic text-[#6C4D45]">
                    {activeCategory.subtitle}
                  </p>
                </div>

                {/* Floating Frosted Paper-Glass Skill Elements */}
                <div className="preserve-3d relative z-10 mt-7 grid gap-4 sm:grid-cols-2">
                  {activeCategory.skills.map((skill, idx) => {
                    const dots = getTierDots(skill.tier);
                    const slightTilt = idx % 2 === 0 ? -1.1 : 1.1;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={
                          reducedMotion
                            ? undefined
                            : { opacity: 0, y: 20, scale: 0.92, rotateZ: slightTilt * 2 }
                        }
                        animate={
                          reducedMotion
                            ? undefined
                            : { opacity: 1, y: 0, scale: 1, rotateZ: slightTilt }
                        }
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                      >
                        <DepthCard maxTilt={8} liftZ={18} className="h-full rounded-md">
                          <div className="glass-skill-chip flex h-full flex-col justify-between rounded-md border border-[#C49A58]/45 p-5 transition-colors hover:border-[#651F32]/60">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-editorial text-xl font-semibold leading-snug text-[#4A1726]">
                                  {skill.name}
                                </h4>
                                <span
                                  aria-hidden="true"
                                  className="mt-1 text-[10px] text-[#C49A58]"
                                >
                                  ✦
                                </span>
                              </div>
                              <p className="mt-1.5 font-sans-clean text-xs leading-relaxed text-[#6C4D45]">
                                {skill.context}
                              </p>
                            </div>

                            <div className="mt-4 flex items-center justify-between border-t border-[#C49A58]/25 pt-3">
                              <span className="font-handwriting text-lg text-[#651F32]">
                                {skill.tier}
                              </span>
                              <div
                                className="flex items-center gap-1.5"
                                aria-label={`Practice focus: ${skill.tier}`}
                              >
                                {[1, 2, 3].map((level) => (
                                  <span
                                    key={level}
                                    className={cn(
                                      'h-2.5 w-2.5 rounded-full border transition-colors',
                                      level <= dots
                                        ? 'border-[#651F32] bg-[#651F32]'
                                        : 'border-[#C49A58]/55 bg-transparent'
                                    )}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </DepthCard>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </ScrollScene>
    </section>
  );
}
