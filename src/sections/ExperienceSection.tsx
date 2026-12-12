import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase } from 'lucide-react';
import { ExperienceEntry, portfolioData } from '../data/portfolioData';
import { ChapterHeading } from '../components/ChapterHeading';
import { ScrollScene } from '../components/motion/ScrollScene';
import { DepthCard } from '../components/motion/DepthCard';
import { ParallaxLayer } from '../components/motion/ParallaxLayer';
import { useReducedMotion } from '../utils/useReducedMotion';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE_TABS: Array<'All' | 'Roles' | 'Honors'> = ['All', 'Roles', 'Honors'];

export function ExperienceSection() {
  const [tab, setTab] = useState<'All' | 'Roles' | 'Honors'>('All');
  const reducedMotion = useReducedMotion();
  const { experience } = portfolioData;
  const containerRef = useRef<HTMLDivElement>(null);

  const isHonor = (type: ExperienceEntry['type']) =>
    type === 'Award' || type === 'Certification' || type === 'Competition';

  const roleEntries = experience.entries.filter((e) => !isHonor(e.type));
  const honorEntries = experience.entries.filter((e) => isHonor(e.type));

  const showRoles = tab === 'All' || tab === 'Roles';
  const showHonors = tab === 'All' || tab === 'Honors';

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const mm = gsap.matchMedia();

    const setup = (isDesktop: boolean) => {
      // Ledger role cards emerge from behind paper layers & unfold
      const roles = gsap.utils.toArray<HTMLElement>('[data-exp-role]', containerRef.current);
      roles.forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateX: isDesktop ? -14 : -6,
            y: 32,
            scale: 0.94,
            opacity: 0.25,
            transformOrigin: 'top center',
          },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 52%',
              scrub: 0.9,
            },
          }
        );
      });

      // Certificate cards unfold in 3D, draw gold border SVG, then reveal text
      const certs = gsap.utils.toArray<HTMLElement>('[data-exp-cert]', containerRef.current);
      certs.forEach((cert, idx) => {
        const frameRect = cert.querySelector<SVGRectElement>('[data-cert-border]');
        const bodyText = cert.querySelector<HTMLElement>('[data-cert-body]');
        const seal = cert.querySelector<HTMLElement>('[data-cert-seal]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cert,
            start: 'top 88%',
            end: 'top 42%',
            scrub: 0.95,
          },
        });

        tl.fromTo(
          cert,
          {
            rotateY: isDesktop ? (idx % 2 === 0 ? -18 : 18) : 0,
            rotateX: 10,
            scale: 0.88,
            z: isDesktop ? -90 : 0,
            opacity: 0.2,
          },
          {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            z: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
          },
          0
        );

        if (frameRect) {
          const perim = 1120;
          gsap.set(frameRect, { strokeDasharray: perim, strokeDashoffset: perim });
          tl.to(frameRect, { strokeDashoffset: 0, duration: 0.65, ease: 'none' }, 0.15);
        }

        if (bodyText) {
          tl.fromTo(
            bodyText,
            { opacity: 0.2, y: 12 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
            0.35
          );
        }

        if (seal) {
          tl.fromTo(
            seal,
            { scale: 1.5, rotate: -30, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' },
            0.6
          );
        }
      });
    };

    mm.add('(min-width: 768px)', () => setup(true));
    mm.add('(max-width: 767px)', () => setup(false));

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 60);

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
    };
  }, [tab, reducedMotion]);

  return (
    <section
      id="experience"
      className="paper-texture-bg relative overflow-hidden border-t border-[#C49A58]/25 py-20 sm:py-28"
    >
      {/* Subtle Background Ephemera Layer */}
      <ParallaxLayer
        depth="background"
        className="pointer-events-none absolute -right-12 top-28 hidden lg:block"
      >
        <div
          aria-hidden="true"
          className="parchment-sheet torn-edge-note h-48 w-40 rotate-12 opacity-40"
        />
      </ParallaxLayer>

      <ScrollScene className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ChapterHeading
            chapterNumber={experience.chapterNumber}
            heading={experience.heading}
            intro={experience.intro}
          />

          <div
            role="tablist"
            aria-label="Filter experience and achievements"
            className="flex flex-wrap gap-2"
          >
            {EXPERIENCE_TABS.map((item) => (
              <button
                key={item}
                role="tab"
                aria-selected={tab === item}
                type="button"
                onClick={() => setTab(item)}
                className={cn(
                  'rounded-full border px-4 py-1.5 font-sans-clean text-[11px] font-medium tracking-wider transition',
                  tab === item
                    ? 'border-[#4A1726] bg-[#4A1726] text-[#F5E9DA]'
                    : 'border-[#C49A58]/45 bg-[#FAF3EA] text-[#38221E] hover:border-[#651F32]'
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div ref={containerRef} className="preserve-3d">
          {/* Work Experience, Internships & Leadership Ledger */}
          {showRoles && (
            <div className="mt-14">
              <div className="mb-6 flex items-center gap-2.5 text-[#651F32]">
                <Briefcase className="h-4 w-4" />
                <h3 className="font-sans-clean text-xs font-semibold tracking-[0.24em] uppercase">
                  Roles, Internships &amp; Leadership
                </h3>
              </div>

              <div className="preserve-3d space-y-6">
                {roleEntries.map((entry) => (
                  <article
                    key={entry.id}
                    data-exp-role
                    className="gpu-3d preserve-3d relative"
                  >
                    {/* Layered Paper Backing Sheet behind ledger */}
                    <div
                      aria-hidden="true"
                      className="parchment-sheet torn-edge-note pointer-events-none absolute -inset-x-2 -inset-y-1.5 -rotate-[0.8deg] opacity-55"
                    />
                    <DepthCard maxTilt={3.5} liftZ={10}>
                      <div className="parchment-sheet relative rounded-sm border border-[#C49A58]/40 p-6 transition-shadow duration-300 hover:shadow-xl sm:p-8">
                        <div className="flex flex-col justify-between gap-2 border-b border-[#C49A58]/30 pb-4 sm:flex-row sm:items-baseline">
                          <div>
                            <span className="font-sans-clean text-[10px] font-semibold tracking-[0.22em] text-[#651F32] uppercase">
                              {entry.type}
                            </span>
                            <h4 className="mt-1 font-editorial text-2xl font-semibold text-[#4A1726] sm:text-3xl">
                              {entry.title}
                            </h4>
                            <p className="font-sans-clean text-xs font-medium text-[#6C4D45]">
                              {entry.organization}
                              {entry.location ? ` · ${entry.location}` : ''}
                            </p>
                          </div>
                          <span className="font-editorial text-base font-medium italic text-[#4A1726]">
                            {entry.period}
                          </span>
                        </div>

                        <p className="mt-4 font-sans-clean text-sm leading-relaxed text-[#38221E]/85">
                          {entry.summary}
                        </p>

                        <ul className="mt-4 space-y-1.5">
                          {entry.highlights.map((hl, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 font-sans-clean text-xs leading-relaxed text-[#38221E]/85 sm:text-sm"
                            >
                              <span className="mt-1 text-[10px] text-[#C49A58]">✦</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </DepthCard>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Unfolding Certificate Gallery for Awards, Certifications & Competitions */}
          {showHonors && (
            <div className="mt-14">
              <div className="mb-6 flex items-center gap-2.5 text-[#651F32]">
                <Award className="h-4 w-4" />
                <h3 className="font-sans-clean text-xs font-semibold tracking-[0.24em] uppercase">
                  Awards, Certifications &amp; Competitions
                </h3>
              </div>

              <div className="preserve-3d grid gap-6 md:grid-cols-3">
                {honorEntries.map((entry) => (
                  <article
                    key={entry.id}
                    data-exp-cert
                    className="gpu-3d preserve-3d"
                  >
                    <DepthCard maxTilt={6} liftZ={16} className="h-full">
                      <div className="parchment-sheet relative flex h-full flex-col justify-between border border-[#C49A58]/40 p-6 shadow-md transition-shadow duration-300 hover:shadow-xl">
                        {/* Self-Drawing Antique Gold SVG Inner Frame */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 300 260"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)]"
                        >
                          <rect
                            data-cert-border
                            x="1"
                            y="1"
                            width="298"
                            height="258"
                            fill="none"
                            stroke="#C49A58"
                            strokeOpacity="0.65"
                            strokeWidth="1.5"
                          />
                        </svg>

                        <div data-cert-body className="relative z-10">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-sans-clean font-semibold tracking-[0.22em] text-[#651F32] uppercase">
                              {entry.type}
                            </span>
                            <span className="font-editorial text-sm italic text-[#6C4D45]">
                              {entry.period}
                            </span>
                          </div>

                          <h4 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#4A1726]">
                            {entry.title}
                          </h4>
                          <p className="mt-1 font-sans-clean text-xs font-medium text-[#6C4D45]">
                            {entry.organization}
                          </p>
                          <p className="mt-3 font-sans-clean text-xs leading-relaxed text-[#38221E]/85">
                            {entry.summary}
                          </p>
                        </div>

                        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[#C49A58]/30 pt-3">
                          <span className="font-sans-clean text-[9px] tracking-[0.2em] text-[#6C4D45] uppercase">
                            {entry.credentialCode ?? 'VERIFIED ARCHIVE'}
                          </span>
                          {/* Gold Foil Wax Seal */}
                          <span
                            data-cert-seal
                            aria-hidden="true"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E3C485] bg-[#651F32] text-[10px] text-[#E3C485] shadow"
                          >
                            ✦
                          </span>
                        </div>
                      </div>
                    </DepthCard>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollScene>
    </section>
  );
}
